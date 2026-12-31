//! Rounds of a pad's edges where the pad's front wall stands less than the
//! radius over a shelf, and a tapered bore's arc ends on that wall: the front
//! edge's ball rolls over the wall's foot, and the arc's round reaches below
//! the shelf, where it ends on the wall's plane.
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
use brepkit_topology::explorer::solid_edges;
use brepkit_topology::solid::SolidId;

const SIDE: f64 = 20.0;
const HEIGHT: f64 = 12.0;
const RADIUS: f64 = 2.0;
/// The bore's radius at the top, its axis at (24, 4), narrowing downwards.
const TOP: f64 = 7.0;
const AXIS: (f64, f64) = (24.0, 4.0);
const LEAN: f64 = 11.0;
/// How far the shelf before the front wall lies under the top, and its width.
const LOW: f64 = 1.0;
const SHELF: f64 = 6.0;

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
                if !picked.contains(&rim) {
                    0.0
                } else if rim != Rim::Front {
                    RADIUS * (1.0 - turn.sin())
                } else if depth < LOW {
                    // The ball rests on the top and passes over the foot.
                    let in_from_wall = (RADIUS.powi(2) - (RADIUS - LOW).powi(2)).sqrt();
                    RADIUS.mul_add(-turn.sin(), in_from_wall)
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
    let block = make_box(topo, SIDE, SIDE + SHELF, HEIGHT).unwrap();
    transform_solid(topo, block, &Mat4::translation(0.0, -SHELF, 0.0)).unwrap();
    let above = make_box(topo, SIDE + 10.0, SHELF + 5.0, 5.0).unwrap();
    let over_shelf = Mat4::translation(-5.0, -SHELF - 5.0, HEIGHT - LOW);
    transform_solid(topo, above, &over_shelf).unwrap();
    let block = boolean(topo, BooleanOp::Cut, block, above).unwrap();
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
        let taken = before - solid_volume(&topo, result.solid, 1e-3).unwrap();
        assert!(
            (taken - expected).abs() < 1e-3 * expected,
            "{picked:?} {name}: took off {taken}, not {expected}"
        );
    }
}

#[test]
fn the_front_edge_of_a_low_wall() {
    check(&[Rim::Front]);
}

#[test]
fn an_arc_ending_on_a_low_wall() {
    check(&[Rim::Arc]);
}

#[test]
fn an_arc_rounded_with_the_low_wall_s_edge() {
    check(&[Rim::Arc, Rim::Front]);
}

#[test]
fn an_arc_rounded_between_a_tall_wall_s_edge_and_a_low_one_s() {
    check(&[Rim::Right, Rim::Arc, Rim::Front]);
}
