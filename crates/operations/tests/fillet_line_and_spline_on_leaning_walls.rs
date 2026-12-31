//! Two top edges of a lofted plate rounded together, a straight one on an
//! upright plane wall and a B-spline one on a wall that leans.
//!
//! The rounds reach the edge between the two walls at different depths. The
//! one that reaches farther runs on to the other wall and notches it, and
//! the other ends on it.
#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use brepkit_math::mat::Mat4;
use brepkit_math::nurbs::fitting::interpolate;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::blend_ops::fillet_v2;
use brepkit_operations::loft::loft;
use brepkit_operations::measure::solid_volume;
use brepkit_operations::mirror::mirror;
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::builder::make_planar_face_from_wire;
use brepkit_topology::edge::{Edge, EdgeCurve, EdgeId};
use brepkit_topology::explorer::{solid_edges, solid_faces};
use brepkit_topology::face::FaceId;
use brepkit_topology::solid::SolidId;
use brepkit_topology::vertex::Vertex;
use brepkit_topology::wire::{OrientedEdge, Wire};

/// The plate's height.
const HEIGHT: f64 = 5.0;

/// One side's points from the tip to the straight side, set out by `lean`.
fn side(lean: f64) -> [(f64, f64); 5] {
    [
        (0.0, 107.0 + lean),
        (28.0 + 0.7 * lean, 92.0 + 0.7 * lean),
        (44.0 + lean, 64.0),
        (51.6 + lean, 32.4),
        (53.2 + lean, 0.0),
    ]
}

/// The outline at height `z`: a straight side and two B-splines to a tip.
fn outline(topo: &mut Topology, z: f64, lean: f64) -> FaceId {
    let half = |s: f64| side(lean).map(|(x, y)| Point3::new(s * x, y, z));
    let left = half(-1.0);
    let mut right = half(1.0);
    right.reverse();
    let ends = [left[0], left[4], right[0]].map(|p| topo.add_vertex(Vertex::new(p, 1e-7)));
    let spline = |p: &[Point3]| EdgeCurve::NurbsCurve(interpolate(p, 3).unwrap());
    let edges = [
        Edge::new(ends[0], ends[1], spline(&left)),
        Edge::new(ends[1], ends[2], EdgeCurve::Line),
        Edge::new(ends[2], ends[0], spline(&right)),
    ]
    .map(|e| OrientedEdge::new(topo.add_edge(e), true));
    let wire = topo.add_wire(Wire::new(edges.to_vec(), true).unwrap());
    make_planar_face_from_wire(topo, wire).unwrap()
}

/// The plate, its foot set out by `lean` all round but on the straight side.
fn plate(topo: &mut Topology, lean: f64) -> SolidId {
    let faces = [outline(topo, 0.0, lean), outline(topo, HEIGHT, 0.0)];
    loft(topo, &faces).unwrap()
}

/// Its top's straight edge, and the B-spline one on the side where `x` has
/// the sign of `left`.
fn picks(topo: &Topology, solid: SolidId, left: f64) -> [EdgeId; 2] {
    let ends = |e: EdgeId| {
        let e = topo.edge(e).unwrap();
        [e.start(), e.end()].map(|v| topo.vertex(v).unwrap().point())
    };
    let top: Vec<EdgeId> = solid_edges(topo, solid)
        .unwrap()
        .into_iter()
        .filter(|&e| ends(e).iter().all(|p| (p.z() - HEIGHT).abs() < 1e-9))
        .collect();
    let across = |e: EdgeId| left * ends(e).iter().map(|p| p.x()).sum::<f64>();
    [
        *top.iter().find(|&&e| across(e).abs() < 1.0).unwrap(),
        *top.iter().find(|&&e| across(e) > 1.0).unwrap(),
    ]
}

/// The volume both rounds of radius `r` take: at each depth, the
/// parallelogram where the strips they take along their walls cross.
fn shared(lean: f64, r: f64) -> f64 {
    // The B-spline's direction off the straight side at their corner.
    let points = side(0.0).map(|(x, y)| Point3::new(-x, y, 0.0));
    let curve = interpolate(&points, 3).unwrap();
    let along = curve.derivatives(curve.domain().1, 1)[1];
    let turn = along.y().abs() / along.length();
    // How far the leaning wall runs out for each unit down, square to it.
    let slope = lean * turn / HEIGHT;
    let square = slope.hypot(1.0);
    let deep = r * (1.0 - slope / square).min(1.0);
    let count = 20_000;
    let step = deep / f64::from(count);
    (0..count)
        .map(|k| {
            let z = (f64::from(k) + 0.5) * step;
            let ball = (r * r - (r - z) * (r - z)).sqrt();
            (r - ball) * (r * (square - slope) - ball + slope * z) / turn * step
        })
        .sum()
}

/// Rounds both edges, alone and together, at several leans and radii.
fn check(pose: &str) {
    let turn = Mat4::translation(30.0, -20.0, 5.0) * Mat4::rotation_z(0.7) * Mat4::rotation_x(1.1);
    for lean in [0.02, 0.13, 0.5, 2.0, -0.02, -0.13, -0.5] {
        for r in [0.4, 1.0] {
            let at = format!("{pose}, lean {lean}, r {r}");
            let mut topo = Topology::new();
            let mut solid = plate(&mut topo, lean);
            let mut picked = picks(&topo, solid, -1.0);
            match pose {
                "turned" => transform_solid(&mut topo, solid, &turn).unwrap(),
                "mirrored" => {
                    let (from, normal) = (Point3::new(0.0, 0.0, 0.0), Vec3::new(1.0, 0.0, 0.0));
                    solid = mirror(&mut topo, solid, from, normal).unwrap();
                    picked = picks(&topo, solid, 1.0);
                }
                _ => {}
            }
            let whole = solid_volume(&topo, solid, 1e-3).unwrap();
            let taken = |set: &[EdgeId], faces: usize| {
                let mut topo = topo.clone();
                let made = fillet_v2(&mut topo, solid, set, r)
                    .unwrap_or_else(|e| panic!("{at}, {} edges: {e}", set.len()));
                assert!(made.failed.is_empty(), "{at}: {:?}", made.failed);
                assert!(
                    validate_solid(&topo, made.solid).unwrap().is_valid(),
                    "{at}"
                );
                assert_eq!(solid_faces(&topo, made.solid).unwrap().len(), faces, "{at}");
                whole - solid_volume(&topo, made.solid, 1e-3).unwrap()
            };
            let both = taken(&picked[..1], 6) + taken(&picked[1..], 6) - taken(&picked, 7);
            let want = shared(lean, r);
            assert!(
                (both - want).abs() < 0.01 * want,
                "{at}: the rounds share {both}, not {want}"
            );
        }
    }
}

#[test]
fn as_built() {
    check("as built");
}

#[test]
fn turned() {
    check("turned");
}

#[test]
fn mirrored() {
    check("mirrored");
}
