//! A pocket whose floor cuts a part's spline wall, the wall one end stretch of
//! a drop: a curve on a single cubic span that leaves a point and comes back to
//! it. Seen from that point the span's middle is the farthest point of the
//! curve, where the distance stands still, and the search for the face's corner
//! there stopped at it. The face then read as holding none of the floor's
//! section, which was dropped, and the cut fell back to a mesh.
#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use brepkit_math::mat::Mat4;
use brepkit_math::nurbs::curve::NurbsCurve;
use brepkit_math::nurbs::surface::NurbsSurface;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::boolean::{BooleanOp, BooleanOptions, boolean_with_options};
use brepkit_operations::measure::solid_volume;
use brepkit_operations::primitives::make_box;
use brepkit_operations::tessellate::{is_watertight, tessellate_solid};
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::edge::{Edge, EdgeCurve, EdgeId};
use brepkit_topology::explorer::solid_faces;
use brepkit_topology::face::{Face, FaceSurface};
use brepkit_topology::shell::Shell;
use brepkit_topology::solid::{Solid, SolidId};
use brepkit_topology::vertex::Vertex;
use brepkit_topology::wire::{OrientedEdge, Wire};

const HEIGHT: f64 = 5.0;

/// The share of the spline the part leaves out.
const CUT_AT: f64 = 0.6;

/// A drop, one cubic out from the origin and back to it:
/// `x = 90 t (1 - t)` and `y = 2/3 x (2 t - 1)`.
fn drop_outline(z: f64) -> NurbsCurve {
    let poles = [(0.0, 0.0), (30.0, -20.0), (30.0, 20.0), (0.0, 0.0)]
        .iter()
        .map(|&(x, y)| Point3::new(x, y, z))
        .collect();
    let knots = vec![0.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 1.0];
    NurbsCurve::new(3, knots, poles, vec![1.0; 4]).unwrap()
}

/// The prism between the spline's last stretch (or its first, the last one
/// over the x axis) and the chord under it.
fn part(topo: &mut Topology, last: bool) -> SolidId {
    let rims = [drop_outline(0.0), drop_outline(HEIGHT)];
    let net = rims[0]
        .control_points()
        .iter()
        .zip(rims[1].control_points());
    let wall = NurbsSurface::new(
        3,
        1,
        rims[0].knots().to_vec(),
        vec![0.0, 0.0, 1.0, 1.0],
        net.map(|(&a, &b)| vec![a, b]).collect(),
        vec![vec![1.0; 2]; 4],
    )
    .unwrap();
    let (from, to) = if last {
        (CUT_AT, 1.0)
    } else {
        (0.0, 1.0 - CUT_AT)
    };
    let corner = |k: usize, t: f64| rims[k].evaluate(t);
    let v = [(0, from), (0, to), (1, from), (1, to)]
        .map(|(k, t)| topo.add_vertex(Vertex::new(corner(k, t), 1e-7)));
    let mut edge = |a: usize, b: usize, curve| topo.add_edge(Edge::new(v[a], v[b], curve));
    let bottom = edge(0, 1, EdgeCurve::NurbsCurve(rims[0].clone()));
    let top = edge(2, 3, EdgeCurve::NurbsCurve(rims[1].clone()));
    let up = [edge(0, 2, EdgeCurve::Line), edge(1, 3, EdgeCurve::Line)];
    let chords = [edge(1, 0, EdgeCurve::Line), edge(3, 2, EdgeCurve::Line)];
    let mut face = |edges: &[(EdgeId, bool)], surface: FaceSurface| {
        let edges = edges
            .iter()
            .map(|&(e, forward)| OrientedEdge::new(e, forward))
            .collect();
        let wire = topo.add_wire(Wire::new(edges, true).unwrap());
        topo.add_face(Face::new(wire, vec![], surface))
    };
    let along = corner(0, from) - corner(0, to);
    let side = along.cross(Vec3::new(0.0, 0.0, 1.0)).normalize().unwrap();
    let plane = |normal: Vec3, d: f64| FaceSurface::Plane { normal, d };
    let faces = vec![
        face(
            &[(bottom, true), (up[1], true), (top, false), (up[0], false)],
            FaceSurface::Nurbs(wall),
        ),
        face(
            &[
                (chords[0], true),
                (up[0], true),
                (chords[1], false),
                (up[1], false),
            ],
            plane(side, 0.0),
        ),
        face(
            &[(chords[0], false), (bottom, false)],
            plane(Vec3::new(0.0, 0.0, -1.0), 0.0),
        ),
        face(
            &[(top, true), (chords[1], true)],
            plane(Vec3::new(0.0, 0.0, 1.0), HEIGHT),
        ),
    ];
    let shell = topo.add_shell(Shell::new(faces).unwrap());
    topo.add_solid(Solid::new(shell, vec![]))
}

/// The section's area from the closing point out to `x`, in closed form: the
/// stretch is `y = 2/3 x sqrt(1 - k x)` and the chord `y = 2/3 x s`.
fn area_to(x: f64) -> f64 {
    let k = 4.0 / 90.0;
    let s = 2.0 * CUT_AT - 1.0;
    let w = (1.0 - k * x).sqrt();
    let under = |w: f64| w.powi(3) / 3.0 - w.powi(5) / 5.0;
    2.0 / 3.0 * (2.0 / (k * k) * (under(1.0) - under(w)) - s * x * x / 2.0)
}

/// A box over `x` from `near` to `far`, standing `low` above the part's floor
/// and out past its top, put to the part by each operation.
fn check(near: f64, far: f64, low: f64) {
    let turned = Mat4::translation(31.0, -12.0, 7.0)
        * Mat4::rotation_x(0.7)
        * Mat4::rotation_y(-1.1)
        * Mat4::rotation_z(2.3);
    let exact = BooleanOptions {
        mesh_fallback: false,
        ..BooleanOptions::default()
    };
    let end = 90.0 * CUT_AT * (1.0 - CUT_AT);
    let whole = area_to(end) * HEIGHT;
    let shared = (area_to(far.min(end)) - area_to(near.max(0.0))) * (HEIGHT - low.max(0.0));
    let tall = HEIGHT + 1.0 - low;
    let tool = (far - near) * 40.0 * tall;
    for last in [true, false] {
        for (name, pose) in [
            ("as built", Mat4::identity()),
            ("turned", turned),
            ("mirrored", turned * Mat4::scale(-1.0, 1.0, 1.0)),
        ] {
            for (op, want) in [
                (BooleanOp::Cut, whole - shared),
                (BooleanOp::Intersect, shared),
                (BooleanOp::Fuse, whole + tool - shared),
            ] {
                let case = format!("{near} to {far} from {low}, last {last}, {name}, {op:?}");
                let mut topo = Topology::new();
                let solid = part(&mut topo, last);
                let block = make_box(&mut topo, far - near, 40.0, tall).unwrap();
                let place = Mat4::translation(near, -20.0, low);
                transform_solid(&mut topo, block, &place).unwrap();
                for s in [solid, block] {
                    transform_solid(&mut topo, s, &pose).unwrap();
                }
                let before = solid_volume(&topo, solid, 0.01).unwrap();
                assert!(
                    (before - whole).abs() < 1e-3,
                    "{case}: {before} for {whole}"
                );
                let result = boolean_with_options(&mut topo, op, solid, block, exact);
                let result = result.unwrap_or_else(|e| panic!("{case}: {e}"));
                let report = validate_solid(&topo, result).unwrap();
                assert!(report.is_valid(), "{case}: {:?}", report.issues);
                let mesh = tessellate_solid(&topo, result, 0.05).unwrap();
                assert!(is_watertight(&mesh), "{case}: open");
                let faces = solid_faces(&topo, result).unwrap().len();
                assert!(faces <= 14, "{case}: {faces} faces");
                let volume = solid_volume(&topo, result, 0.01).unwrap();
                assert!((volume - want).abs() < 1e-3, "{case}: {volume} for {want}");
            }
        }
    }
}

#[test]
fn a_pocket_from_the_top() {
    check(4.0, 9.0, 2.0);
}

#[test]
fn a_corner_pocket_over_the_closing_point() {
    check(-3.0, 5.0, 2.0);
}

#[test]
fn the_other_end() {
    check(8.0, 30.0, 2.0);
}
