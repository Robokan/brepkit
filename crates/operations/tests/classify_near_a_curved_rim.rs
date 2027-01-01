//! Points just under a flat face, beside the rim of a round pit in it.
//!
//! The face's outline is freeform, so the rim of the pit is read as a
//! polygon. A ray that leaves the part through the sliver between a chord of
//! it and the rim itself was counted through the flat face as well as
//! through the pit's wall, which put points of the part outside it.

#![allow(clippy::unwrap_used)]

use std::f64::consts::TAU;

use brepkit_math::mat::Mat4;
use brepkit_math::nurbs::curve::NurbsCurve;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::boolean::{BooleanOp, boolean};
use brepkit_operations::classify::{PointClassification, classify_point};
use brepkit_operations::extrude::extrude;
use brepkit_operations::primitives::make_cone;
use brepkit_operations::transform::transform_solid;
use brepkit_topology::Topology;
use brepkit_topology::builder::make_planar_face_from_wire;
use brepkit_topology::edge::{Edge, EdgeCurve};
use brepkit_topology::face::FaceId;
use brepkit_topology::solid::SolidId;
use brepkit_topology::vertex::Vertex;
use brepkit_topology::wire::{OrientedEdge, Wire};

/// A smooth closed outline in the plane at `z`, `radius` from the axis at
/// each angle near enough, as four edges smooth where they meet.
fn outline(topo: &mut Topology, radius: impl Fn(f64) -> f64, z: f64) -> FaceId {
    let d: Vec<Point3> = (0..8)
        .map(|k| {
            let a = TAU * f64::from(k) / 8.0;
            Point3::new(radius(a) * a.cos(), radius(a) * a.sin(), z)
        })
        .collect();
    let at = |i: usize| d[i % 8];
    let mix = |a: Point3, b: Point3, t: f64| a + (b - a) * t;
    let spans: Vec<[Point3; 3]> = (0..8)
        .map(|k| {
            let b1 = mix(at(k + 1), at(k + 2), 1.0 / 3.0);
            let b2 = mix(at(k + 1), at(k + 2), 2.0 / 3.0);
            [mix(mix(at(k), at(k + 1), 2.0 / 3.0), b1, 0.5), b1, b2]
        })
        .collect();
    let corners: Vec<_> = (0..4)
        .map(|k| topo.add_vertex(Vertex::new(spans[2 * k][0], 1e-7)))
        .collect();
    let edges = (0..4)
        .map(|k| {
            let (p, q, r) = (spans[2 * k], spans[2 * k + 1], spans[(2 * k + 2) % 8]);
            let curve = NurbsCurve::new(
                3,
                vec![0.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 2.0, 2.0, 2.0, 2.0],
                vec![p[0], p[1], p[2], q[0], q[1], q[2], r[0]],
                vec![1.0; 7],
            )
            .unwrap();
            let edge = Edge::new(
                corners[k],
                corners[(k + 1) % 4],
                EdgeCurve::NurbsCurve(curve),
            );
            OrientedEdge::new(topo.add_edge(edge), true)
        })
        .collect();
    let wire = topo.add_wire(Wire::new(edges, true).unwrap());
    make_planar_face_from_wire(topo, wire).unwrap()
}

/// The plate, ten high.
fn plate(topo: &mut Topology) -> SolidId {
    let outer = outline(topo, |a| 1.5f64.mul_add((2.0 * a).cos(), 15.0), 0.0);
    extrude(topo, outer, Vec3::new(0.0, 0.0, 1.0), 10.0).unwrap()
}

/// The plate with a conical pit four deep, `rim` in radius at the top.
fn with_cone(topo: &mut Topology, rim: f64, degrees: f64) -> SolidId {
    let plate = plate(topo);
    let slope = degrees.to_radians().tan().max(0.5);
    let cone = make_cone(topo, rim - 4.0 / slope, rim + 2.0 / slope, 6.0).unwrap();
    transform_solid(topo, cone, &Mat4::translation(0.0, 0.0, 6.0)).unwrap();
    boolean(topo, BooleanOp::Cut, plate, cone).unwrap()
}

#[test]
fn points_beside_a_pits_rim_read_on_their_own_side() {
    for (rim, degrees) in [(11.5, 30.0_f64), (12.3, 30.0), (12.3, 60.0)] {
        let mut topo = Topology::new();
        let solid = with_cone(&mut topo, rim, degrees);
        let slope = degrees.to_radians().tan().max(0.5);
        for k in 0..60 {
            let angle = TAU.mul_add(f64::from(k) / 60.0, 0.01);
            for z in [9.95, 9.9, 9.7] {
                for (off, want) in [
                    (0.1, PointClassification::Inside),
                    (-0.1, PointClassification::Outside),
                ] {
                    let radius = rim - (10.0 - z) / slope + off;
                    let p = Point3::new(radius * angle.cos(), radius * angle.sin(), z);
                    let got = classify_point(&topo, solid, p, 0.0, 1e-7).unwrap();
                    assert_eq!(got, want, "rim {rim}, {degrees} degrees, {p:?}");
                }
            }
        }
    }
}
