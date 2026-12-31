//! Rounds of a pad's edges where the pad stands less than the radius over its
//! floor: the ball rests on the pad's top and rolls over the wall's foot, and
//! the wall goes whole.
#![allow(clippy::unwrap_used, clippy::expect_used)]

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

const RADIUS: f64 = 2.0;
/// The groove's width, and how deep it lies under the pads' tops.
const GROOVE: f64 = 4.0;
const LOW: f64 = 1.0;
const HEIGHT: f64 = 12.0;

/// How far in from the wall the ball's centre stands.
fn sunk() -> f64 {
    (RADIUS.powi(2) - (RADIUS - LOW).powi(2)).sqrt()
}

/// The section a round takes off a pad: what lies over the ball's circle
/// from the wall's foot to the pad's top.
fn section() -> f64 {
    let s = sunk();
    let under = 0.5 * (s * (RADIUS - LOW) + RADIUS.powi(2) * (s / RADIUS).asin());
    RADIUS.mul_add(s, -under)
}

/// `solid` with a groove `LOW` deep across its top along `x`.
fn grooved(topo: &mut Topology, solid: SolidId) -> SolidId {
    let groove = make_box(topo, 60.0, GROOVE, 5.0).unwrap();
    let place = Mat4::translation(-30.0, -0.5 * GROOVE, HEIGHT - LOW);
    transform_solid(topo, groove, &place).unwrap();
    boolean(topo, BooleanOp::Cut, solid, groove).unwrap()
}

/// The edges of the top that `keep` holds for, by whether each is straight.
fn top_edges(topo: &Topology, solid: SolidId, keep: impl Fn(bool, Point3) -> bool) -> Vec<EdgeId> {
    solid_edges(topo, solid)
        .unwrap()
        .into_iter()
        .filter(|&e| {
            let edge = topo.edge(e).unwrap();
            let straight = matches!(edge.curve(), EdgeCurve::Line);
            [edge.start(), edge.end()].iter().all(|&v| {
                let p = topo.vertex(v).unwrap().point();
                (p.z() - HEIGHT).abs() < 1e-9 && keep(straight, p)
            })
        })
        .collect()
}

fn check(
    part: fn(&mut Topology) -> SolidId,
    keep: fn(bool, Point3) -> bool,
    count: usize,
    (expected, within): (f64, f64),
) {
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
        let edges = top_edges(&topo, solid, keep);
        assert_eq!(edges.len(), count, "{name}");
        transform_solid(&mut topo, solid, &pose).unwrap();
        let before = solid_volume(&topo, solid, 1e-3).unwrap();
        let result = fillet_v2(&mut topo, solid, &edges, RADIUS).unwrap();
        assert!(result.failed.is_empty(), "{name}: {:?}", result.failed);
        let report = validate_solid(&topo, result.solid).unwrap();
        assert!(report.is_valid(), "{name}: {:?}", report.issues);
        let mesh = tessellate_solid(&topo, result.solid, 0.05).unwrap();
        assert!(is_watertight(&mesh), "{name}");
        let taken = before - solid_volume(&topo, result.solid, 1e-3).unwrap();
        assert!(
            (taken - expected).abs() < within * expected,
            "{name}: took off {taken}, not {expected}"
        );
    }
}

#[test]
fn a_round_rolls_over_the_foot_of_a_low_wall() {
    const LONG: f64 = 20.0;
    check(
        |topo| {
            let block = make_box(topo, LONG, 30.0, HEIGHT).unwrap();
            transform_solid(topo, block, &Mat4::translation(0.0, -15.0, 0.0)).unwrap();
            grooved(topo, block)
        },
        |straight, p| straight && (p.y().abs() - 0.5 * GROOVE).abs() < 1e-9,
        2,
        (2.0 * LONG * section(), 1e-6),
    );
}

/// A tapered boss, its top's radius and how far its wall leans.
const TOP: f64 = 10.0;
const LEAN: f64 = 11.0;

/// What the rounds take off the boss's two pads: at each depth the foot's
/// inset, as long as the chord of the leaning wall there.
fn over_a_boss() -> f64 {
    const LAYERS: u32 = 2000;
    let step = LOW / f64::from(LAYERS);
    // The area of a disc past the line `y = c`.
    let past = |rho: f64, c: f64| rho * rho * (c / rho).acos() - c * (rho * rho - c * c).sqrt();
    (0..LAYERS)
        .map(|k| {
            let depth = step * (f64::from(k) + 0.5);
            let wall = depth.mul_add(LEAN.to_radians().tan(), TOP);
            let reach = (RADIUS.powi(2) - (RADIUS - depth).powi(2)).sqrt();
            let foot = 0.5 * GROOVE;
            2.0 * (past(wall, foot) - past(wall, foot + sunk() - reach)) * step
        })
        .sum()
}

#[test]
fn a_round_over_a_low_wall_runs_out_through_a_cone() {
    check(
        |topo| {
            let foot = HEIGHT.mul_add(LEAN.to_radians().tan(), TOP);
            let cone = make_cone(topo, foot, TOP, HEIGHT).unwrap();
            grooved(topo, cone)
        },
        |straight, p| straight && (p.y().abs() - 0.5 * GROOVE).abs() < 1e-9,
        2,
        (over_a_boss(), 1e-3),
    );
}
