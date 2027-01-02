//! Two halves of a plate whose side is one B-spline wall closed round its
//! outline, cut across at a height and put back together. Each half keeps the
//! whole wall's surface, and the rim the halves meet on is a fit of the
//! outline, a few millionths off the wall, as files store one.
#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use brepkit_math::mat::Mat4;
use brepkit_math::nurbs::curve::NurbsCurve;
use brepkit_math::nurbs::surface::NurbsSurface;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::boolean::{BooleanOp, BooleanOptions, boolean_with_options};
use brepkit_operations::measure::solid_volume;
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

const HEIGHT: f64 = 20.0;
const CUT: f64 = 8.0;

/// The plate's outline at the height `z`, anticlockwise from `(0, 25)`.
fn outline(z: f64) -> NurbsCurve {
    let half = [
        (0.0, 25.0),
        (-20.0, 25.0),
        (-45.0, 22.0),
        (-50.0, 0.0),
        (-40.0, -20.0),
        (-24.0, -25.0),
        (0.0, -25.0),
    ];
    let other = half[..6].iter().rev().map(|&(x, y)| (-x, y));
    let poles: Vec<Point3> = half
        .iter()
        .copied()
        .chain(other)
        .map(|(x, y)| Point3::new(x, y, z))
        .collect();
    let spans = poles.len() - 3;
    let mut knots = vec![0.0; 3];
    knots.extend((0..=spans).map(|k| k as f64));
    knots.extend([spans as f64; 3]);
    let weights = vec![1.0; poles.len()];
    NurbsCurve::new(3, knots, poles, weights).unwrap()
}

/// The area the outline holds, by Gauss's rule over each knot span.
fn outline_area() -> f64 {
    let curve = outline(0.0);
    let spans = curve.control_points().len() - 3;
    let nodes = [
        (0.0, 128.0 / 225.0),
        (0.538_469_310_105_683, 0.478_628_670_499_366_5),
        (0.906_179_845_938_664, 0.236_926_885_056_189_1),
    ];
    let mut area = 0.0;
    for middle in (0..spans).map(|k| k as f64 + 0.5) {
        for (x, w) in nodes {
            let sides: &[f64] = if x > 0.0 { &[-1.0, 1.0] } else { &[1.0] };
            for side in sides {
                let d = curve.derivatives(0.5f64.mul_add(side * x, middle), 1);
                area += 0.25 * w * d[0].x().mul_add(d[1].y(), -(d[0].y() * d[1].x()));
            }
        }
    }
    area
}

/// The outline at `z` as a file's fit of it: its inner poles moved `off`
/// outward, its ends kept, and run the other way round where `back`.
fn rim(z: f64, off: f64, back: bool) -> NurbsCurve {
    let curve = outline(z);
    let last = curve.control_points().len() - 1;
    let mut poles: Vec<Point3> = curve
        .control_points()
        .iter()
        .enumerate()
        .map(|(k, &p)| {
            let out = Vec3::new(p.x(), p.y(), 0.0);
            let off = if k == 0 || k == last { 0.0 } else { off };
            p + out * (off / out.length())
        })
        .collect();
    let (_, to) = curve.domain();
    let mut knots = curve.knots().to_vec();
    if back {
        poles.reverse();
        knots = knots.iter().rev().map(|k| to - k).collect();
    }
    let weights = vec![1.0; poles.len()];
    NurbsCurve::new(3, knots, poles, weights).unwrap()
}

/// The plate from height `low` to `high` on the whole plate's wall, each rim
/// at the cut stored `off` the wall, and run `back`.
fn half(topo: &mut Topology, (low, high): (f64, f64), off: f64, back: bool) -> SolidId {
    let (bottom, top) = (outline(0.0), outline(HEIGHT));
    let sheet = NurbsSurface::new(
        3,
        1,
        bottom.knots().to_vec(),
        vec![0.0, 0.0, 1.0, 1.0],
        bottom
            .control_points()
            .iter()
            .zip(top.control_points())
            .map(|(&a, &b)| vec![a, b])
            .collect(),
        vec![vec![1.0; 2]; bottom.control_points().len()],
    )
    .unwrap();
    let at_cut = |z: f64| (z - CUT).abs() < 1e-9;
    let mut round = |z: f64| {
        let v = topo.add_vertex(Vertex::new(outline(z).control_points()[0], 1e-7));
        let (curve, back) = if at_cut(z) {
            (rim(z, off, back), back)
        } else {
            (outline(z), false)
        };
        let edge = topo.add_edge(Edge::new(v, v, EdgeCurve::NurbsCurve(curve)));
        (v, edge, !back)
    };
    let (a, bottom, bottom_way) = round(low);
    let (b, top, top_way) = round(high);
    let seam = topo.add_edge(Edge::new(a, b, EdgeCurve::Line));
    let mut face = |edges: &[(EdgeId, bool)], surface: FaceSurface| {
        let edges = edges
            .iter()
            .map(|&(e, forward)| OrientedEdge::new(e, forward))
            .collect();
        let wire = topo.add_wire(Wire::new(edges, true).unwrap());
        topo.add_face(Face::new(wire, vec![], surface))
    };
    let faces = vec![
        face(
            &[
                (bottom, bottom_way),
                (seam, true),
                (top, !top_way),
                (seam, false),
            ],
            FaceSurface::Nurbs(sheet),
        ),
        face(
            &[(bottom, !bottom_way)],
            FaceSurface::Plane {
                normal: Vec3::new(0.0, 0.0, -1.0),
                d: -low,
            },
        ),
        face(
            &[(top, top_way)],
            FaceSurface::Plane {
                normal: Vec3::new(0.0, 0.0, 1.0),
                d: high,
            },
        ),
    ];
    let shell = topo.add_shell(Shell::new(faces).unwrap());
    topo.add_solid(Solid::new(shell, vec![]))
}

#[test]
fn halves_of_a_plate_on_one_spline_wall_fuse_back() {
    let whole = outline_area() * HEIGHT;
    let exact = BooleanOptions {
        mesh_fallback: false,
        ..BooleanOptions::default()
    };
    let turned = Mat4::translation(7.0, -3.0, 11.0) * Mat4::rotation_x(0.6) * Mat4::rotation_z(1.1);
    let poses = [
        Mat4::identity(),
        turned,
        turned * Mat4::scale(-1.0, 1.0, 1.0),
    ];
    for (pose, m) in poses.iter().enumerate() {
        for off in [0.0, 1e-6, 4e-6] {
            for back in [false, true] {
                let name = format!("pose {pose}, off {off}, back {back}");
                let mut topo = Topology::new();
                let lower = half(&mut topo, (0.0, CUT), off, back);
                let upper = half(&mut topo, (CUT, HEIGHT), off, back);
                transform_solid(&mut topo, lower, m).unwrap();
                transform_solid(&mut topo, upper, m).unwrap();
                let plate = boolean_with_options(&mut topo, BooleanOp::Fuse, lower, upper, exact)
                    .unwrap_or_else(|e| panic!("{name}: {e}"));
                let report = validate_solid(&topo, plate).unwrap();
                assert!(report.is_valid(), "{name}: {report:?}");
                let faces = solid_faces(&topo, plate).unwrap();
                let walls = faces
                    .iter()
                    .filter(|&&f| matches!(topo.face(f).unwrap().surface(), FaceSurface::Nurbs(_)))
                    .count();
                assert!(
                    walls <= 2 && faces.len() == walls + 2,
                    "{name}: {walls} walls"
                );
                let volume = solid_volume(&topo, plate, 0.01).unwrap();
                assert!(
                    (volume - whole).abs() < 1e-6 * whole,
                    "{name}: volume {volume}, not {whole}"
                );
                let mesh = tessellate_solid(&topo, plate, 0.05).unwrap();
                assert!(is_watertight(&mesh), "{name}");
            }
        }
    }
}
