//! `compound_cut` when no cut stays exact: a plate with two cones
//! standing on it, cut by a cone leaning through each. Each one's own cut
//! falls back to a mesh; the batch must be cut once, with a single fallback.
//!
//! Kept in its own file: the fallback counter is process-wide.

#![allow(clippy::unwrap_used, clippy::expect_used)]

use brepkit_math::mat::Mat4;
use brepkit_operations::boolean::{self, BooleanOp, BooleanOptions};
use brepkit_operations::primitives::{make_box, make_cone};
use brepkit_operations::transform::transform_solid;
use brepkit_topology::Topology;
use brepkit_topology::solid::SolidId;

/// A plate with a cone standing on it at `x = -10` and at `x = 10`, and a cone
/// leaning through each.
fn plate_and_cones(topo: &mut Topology) -> (SolidId, [SolidId; 2]) {
    let mut part = make_box(topo, 50.0, 30.0, 3.0).unwrap();
    transform_solid(topo, part, &Mat4::translation(-25.0, -15.0, -3.0)).unwrap();
    let leaning = [-10.0, 10.0].map(|x| {
        let standing = make_cone(topo, 4.0, 1.0, 12.0).unwrap();
        transform_solid(topo, standing, &Mat4::translation(x, 0.0, 0.0)).unwrap();
        part = boolean::boolean(topo, BooleanOp::Fuse, part, standing).unwrap();
        let tool = make_cone(topo, 4.0, 1.0, 12.0).unwrap();
        let pose =
            Mat4::translation(x + 0.5, 2.0, 2.0) * Mat4::rotation_x(1.1) * Mat4::rotation_y(0.4);
        transform_solid(topo, tool, &pose).unwrap();
        tool
    });
    (part, leaning)
}

#[test]
fn compound_cut_takes_one_fallback_when_no_cut_stays_exact() {
    for k in 0..2 {
        let mut topo = Topology::new();
        let (part, tools) = plate_and_cones(&mut topo);
        let before = boolean::mesh_fallback_count();
        boolean::boolean(&mut topo, BooleanOp::Cut, part, tools[k]).unwrap();
        assert_eq!(
            boolean::mesh_fallback_count() - before,
            1,
            "premise: each cone's own cut must fall back, or this pins nothing"
        );
    }

    let mut topo = Topology::new();
    let (part, tools) = plate_and_cones(&mut topo);
    let before = boolean::mesh_fallback_count();
    boolean::compound_cut(&mut topo, part, &tools, BooleanOptions::default()).unwrap();
    assert_eq!(boolean::mesh_fallback_count() - before, 1);
}
