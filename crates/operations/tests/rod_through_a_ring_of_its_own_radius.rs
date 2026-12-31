//! A rod lying in a ring's middle plane, as thick as the ring's tube: the
//! two touch where the rod's axis crosses the tube's, and there two branches
//! of their section cross. No face's outline holds the crossing, which the
//! splitter does not take apart yet: such a boolean is right or refused.
#![allow(clippy::unwrap_used, clippy::expect_used)]

use std::f64::consts::{FRAC_PI_2, PI};

use brepkit_math::mat::Mat4;
use brepkit_operations::boolean::{BooleanOp, BooleanOptions, boolean_with_options};
use brepkit_operations::measure::solid_volume;
use brepkit_operations::primitives::{make_cylinder, make_torus};
use brepkit_operations::tessellate::{is_watertight, tessellate_solid};
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;

const RING: f64 = 9.0;
const TUBE: f64 = 2.0;
const LENGTH: f64 = 30.0;

/// The volume the rod and the ring share: at each height both are `w` wide
/// either side of their axes, and the layer is a strip across an annulus.
fn shared(off: f64) -> f64 {
    const LAYERS: u32 = 1000;
    const STRIPS: u32 = 1000;
    let half = |radius: f64, y: f64| radius.mul_add(radius, -(y * y)).max(0.0).sqrt();
    let step = PI / f64::from(LAYERS);
    (0..LAYERS)
        .map(|k| {
            let turn = step.mul_add(f64::from(k) + 0.5, -FRAC_PI_2);
            let w = TUBE * turn.cos();
            let strip = 2.0 * w / f64::from(STRIPS);
            let layer: f64 = (0..STRIPS)
                .map(|j| {
                    let y = strip.mul_add(f64::from(j) + 0.5, off - w);
                    2.0 * (half(RING + w, y) - half(RING - w, y)) * strip
                })
                .sum();
            layer * w * step
        })
        .sum()
}

fn check(off: f64) {
    let ring = 2.0 * PI * PI * RING * TUBE * TUBE;
    let rod = PI * TUBE * TUBE * LENGTH;
    let both = shared(off);
    for (pose_name, pose) in [
        ("as built", Mat4::identity()),
        (
            "turned",
            Mat4::translation(5.0, -8.0, 3.0) * Mat4::rotation_x(0.9) * Mat4::rotation_z(0.4),
        ),
        ("mirrored", Mat4::scale(1.0, -1.0, 1.0)),
    ] {
        for (op, expected) in [
            (BooleanOp::Intersect, both),
            (BooleanOp::Cut, ring - both),
            (BooleanOp::Fuse, ring + rod - both),
        ] {
            let mut topo = Topology::new();
            let a = make_torus(&mut topo, RING, TUBE, 32).unwrap();
            let b = make_cylinder(&mut topo, TUBE, LENGTH).unwrap();
            let lay = Mat4::translation(-0.5 * LENGTH, off, 0.0) * Mat4::rotation_y(FRAC_PI_2);
            transform_solid(&mut topo, b, &lay).unwrap();
            transform_solid(&mut topo, a, &pose).unwrap();
            transform_solid(&mut topo, b, &pose).unwrap();
            let options = BooleanOptions {
                mesh_fallback: false,
                ..BooleanOptions::default()
            };
            let what = format!("{op:?} at {off}, {pose_name}");
            let Ok(result) = boolean_with_options(&mut topo, op, a, b, options) else {
                continue;
            };
            assert!(validate_solid(&topo, result).unwrap().is_valid(), "{what}");
            let mesh = tessellate_solid(&topo, result, 0.05).unwrap();
            assert!(is_watertight(&mesh), "{what}");
            let volume = solid_volume(&topo, result, 1e-3).unwrap();
            assert!(
                (volume - expected).abs() < 1e-3 * expected,
                "{what}: {volume}, not {expected}"
            );
        }
    }
}

#[test]
fn a_rod_across_a_ring_off_its_centre() {
    check(4.0);
}

#[test]
fn a_rod_across_a_ring_through_its_centre() {
    check(0.0);
}
