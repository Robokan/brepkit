//! Rounds of a flat top's edges where a tapered bore's arc lies between two
//! upright walls. The bore's round is a torus, leaning off the wall, and the
//! walls' rounds are cylinders: their contacts come to the corner's edge at
//! different depths, so the rounds meet along their intersection. The torus
//! and each cylinder have one tube radius and touch at a point there.
#![allow(clippy::unwrap_used, clippy::expect_used)]

use std::f64::consts::{FRAC_PI_2, PI};

use brepkit_math::mat::Mat4;
use brepkit_math::vec::Point3;
use brepkit_operations::blend_ops::fillet_v2;
use brepkit_operations::boolean::{BooleanOp, boolean};
use brepkit_operations::measure::solid_volume;
use brepkit_operations::primitives::{make_box, make_cone};
use brepkit_operations::tessellate::{is_watertight, tessellate_solid};
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::edge::{EdgeCurve, EdgeId};
use brepkit_topology::explorer::{solid_edges, solid_faces};
use brepkit_topology::solid::SolidId;

const SIDE: f64 = 20.0;
const HEIGHT: f64 = 12.0;
const RADIUS: f64 = 2.0;
/// The bore's radius at the top, its axis at (24, 4), narrowing downwards.
const TOP: f64 = 7.0;
const AXIS: (f64, f64) = (24.0, 4.0);
const LEAN: f64 = 11.0;

/// An edge of the top, by where it lies.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
enum Rim {
    Arc,
    Front,
    Right,
    Back,
    Left,
}

/// The volume the rounds of `picked` take off, layer by layer under the top:
/// an upright wall's round leaves the layer its section less `r - sin` of
/// the ball there, and the bore's leaves it outside a wider circle.
fn taken_off(picked: &[Rim]) -> f64 {
    const LAYERS: u32 = 600;
    const STRIPS: u32 = 6000;
    let (sin, cos) = LEAN.to_radians().sin_cos();
    let slope = sin / cos;
    let centre = RADIUS.mul_add(-slope, TOP) + RADIUS / cos;
    let area = |left: f64, right: f64, front: f64, back: f64, bore: f64| -> f64 {
        let step = (back - front) / f64::from(STRIPS);
        (0..STRIPS)
            .map(|k| {
                let y = step.mul_add(f64::from(k) + 0.5, front) - AXIS.1;
                let wall = if y.abs() < bore {
                    AXIS.0 - bore.mul_add(bore, -(y * y)).sqrt()
                } else {
                    f64::INFINITY
                };
                (right.min(wall) - left) * step
            })
            .sum()
    };
    let step = FRAC_PI_2 / f64::from(LAYERS);
    (0..LAYERS)
        .map(|k| {
            let turn = step * (f64::from(k) + 0.5);
            let depth = RADIUS * (1.0 - turn.cos());
            let inset = |rim: Rim| {
                if picked.contains(&rim) {
                    RADIUS * (1.0 - turn.sin())
                } else {
                    0.0
                }
            };
            let wall = depth.mul_add(-slope, TOP);
            let rounded = picked.contains(&Rim::Arc) && depth < RADIUS * (1.0 - sin);
            let bore = if rounded {
                RADIUS.mul_add(-turn.sin(), centre)
            } else {
                wall
            };
            let before = area(0.0, SIDE, 0.0, SIDE, wall);
            let after = area(
                inset(Rim::Left),
                SIDE - inset(Rim::Right),
                inset(Rim::Front),
                SIDE - inset(Rim::Back),
                bore,
            );
            (before - after) * RADIUS * turn.sin() * step
        })
        .sum()
}

fn part(topo: &mut Topology) -> SolidId {
    let block = make_box(topo, SIDE, SIDE, HEIGHT).unwrap();
    let bottom = HEIGHT.mul_add(-LEAN.to_radians().tan(), TOP);
    let bore = make_cone(topo, bottom, TOP, HEIGHT).unwrap();
    // Its seam, and the point across from it, turned out of the block, so
    // the arc is one edge.
    let place = Mat4::translation(AXIS.0, AXIS.1, 0.0) * Mat4::rotation_z(0.5 * PI);
    transform_solid(topo, bore, &place).unwrap();
    boolean(topo, BooleanOp::Cut, block, bore).unwrap()
}

fn rim(topo: &Topology, solid: SolidId, which: Rim) -> EdgeId {
    let point = |v| -> Point3 { topo.vertex(v).unwrap().point() };
    solid_edges(topo, solid)
        .unwrap()
        .into_iter()
        .find(|&e| {
            let edge = topo.edge(e).unwrap();
            let (a, b) = (point(edge.start()), point(edge.end()));
            let both = |f: fn(Point3) -> f64, at: f64| {
                (f(a) - at).abs() < 1e-6 && (f(b) - at).abs() < 1e-6
            };
            if !both(Point3::z, HEIGHT) {
                return false;
            }
            let arc = matches!(edge.curve(), EdgeCurve::Circle(_));
            match which {
                Rim::Arc => arc,
                Rim::Front => !arc && both(Point3::y, 0.0),
                Rim::Right => !arc && both(Point3::x, SIDE),
                Rim::Back => !arc && both(Point3::y, SIDE),
                Rim::Left => !arc && both(Point3::x, 0.0),
            }
        })
        .unwrap()
}

fn check(picked: &[Rim]) {
    let expected = taken_off(picked);
    for (name, pose) in [
        ("as built", Mat4::identity()),
        (
            "turned",
            Mat4::translation(-31.0, 12.0, 45.0) * Mat4::rotation_x(0.7) * Mat4::rotation_z(1.9),
        ),
        ("mirrored", Mat4::scale(-1.0, 1.0, 1.0)),
    ] {
        let mut topo = Topology::new();
        let solid = part(&mut topo);
        let edges: Vec<EdgeId> = picked.iter().map(|&r| rim(&topo, solid, r)).collect();
        transform_solid(&mut topo, solid, &pose).unwrap();
        let before = solid_volume(&topo, solid, 1e-3).unwrap();
        let result = fillet_v2(&mut topo, solid, &edges, RADIUS).unwrap();
        assert!(
            result.failed.is_empty(),
            "{picked:?} {name}: {:?}",
            result.failed
        );
        let report = validate_solid(&topo, result.solid).unwrap();
        assert!(report.is_valid(), "{picked:?} {name}: {:?}", report.issues);
        let mesh = tessellate_solid(&topo, result.solid, 0.05).unwrap();
        assert!(is_watertight(&mesh), "{picked:?} {name}");
        assert_eq!(
            solid_faces(&topo, result.solid).unwrap().len(),
            solid_faces(&topo, solid).unwrap().len() + picked.len(),
            "{picked:?} {name}"
        );
        let taken = before - solid_volume(&topo, result.solid, 1e-3).unwrap();
        assert!(
            (taken - expected).abs() < 1e-3 * expected,
            "{picked:?} {name}: took off {taken}, not {expected}"
        );
    }
}

#[test]
fn a_tapered_arc_rounded_with_the_edge_after_it() {
    check(&[Rim::Arc, Rim::Front]);
}

#[test]
fn a_tapered_arc_rounded_with_the_edge_before_it() {
    check(&[Rim::Right, Rim::Arc]);
}

#[test]
fn a_tapered_arc_rounded_between_two_edges() {
    check(&[Rim::Right, Rim::Arc, Rim::Front]);
}

#[test]
fn the_whole_top_rounded_round_a_tapered_arc() {
    check(&[Rim::Right, Rim::Arc, Rim::Front, Rim::Left, Rim::Back]);
}
