//! A square post under a round flange, filled out to a round by half-round
//! segments on its sides.
//!
//! Each segment reaches up into the flange, so the flange's underside, a face
//! with the post's square as its hole, is cut by arcs that each join the two
//! ends of one side of the square. Read by chords, an arc and the side it
//! spans are one line.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use brepkit_math::mat::Mat4;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::boolean::{BooleanOp, BooleanOptions, boolean_with_options};
use brepkit_operations::extrude::extrude;
use brepkit_operations::measure::solid_volume;
use brepkit_operations::mirror::mirror;
use brepkit_operations::primitives::{make_box, make_cylinder};
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::builder::make_polygon_wire;
use brepkit_topology::explorer::solid_faces;
use brepkit_topology::face::{Face, FaceSurface};
use brepkit_topology::solid::SolidId;

const R: f64 = 3.0;
const FLANGE: f64 = 5.2;
/// The flange runs from 0 up to 2, the post from -12 to 0, and the segments
/// from -4.5 to 1.
const DEPTH: f64 = 4.5;

fn exact(topo: &mut Topology, op: BooleanOp, a: SolidId, b: SolidId) -> SolidId {
    let opts = BooleanOptions {
        mesh_fallback: false,
        ..BooleanOptions::default()
    };
    boolean_with_options(topo, op, a, b, opts).expect("an exact boolean")
}

fn block(topo: &mut Topology, size: [f64; 3], at: [f64; 3]) -> SolidId {
    let b = make_box(topo, size[0], size[1], size[2]).unwrap();
    transform_solid(topo, b, &Mat4::translation(at[0], at[1], at[2])).unwrap();
    b
}

fn rod(topo: &mut Topology, r: f64, h: f64, z: f64) -> SolidId {
    let c = make_cylinder(topo, r, h).unwrap();
    transform_solid(topo, c, &Mat4::translation(0.0, 0.0, z)).unwrap();
    c
}

/// The flange and its post, the post's corners on the circle of radius `R`.
fn part(topo: &mut Topology) -> SolidId {
    let h = R * std::f64::consts::FRAC_1_SQRT_2;
    let flange = rod(topo, FLANGE, 2.0, 0.0);
    let post = block(topo, [2.0 * h, 2.0 * h, 12.5], [-h, -h, -12.0]);
    exact(topo, BooleanOp::Fuse, flange, post)
}

/// The segment past the post's `k`th side.
fn segment(topo: &mut Topology, k: u32) -> SolidId {
    let h = R * std::f64::consts::FRAC_1_SQRT_2;
    let c = rod(topo, R, DEPTH + 1.0, -DEPTH);
    let side = block(topo, [4.0, 8.0, 8.0], [h, -4.0, -6.0]);
    let s = exact(topo, BooleanOp::Intersect, c, side);
    let turn = Mat4::rotation_z(f64::from(k) * std::f64::consts::FRAC_PI_2);
    transform_solid(topo, s, &turn).unwrap();
    s
}

/// The pose a case is run in: turned about a leaning axis, and mirrored.
fn place(topo: &mut Topology, s: SolidId, turn: f64, mirrored: bool) -> SolidId {
    let m =
        Mat4::translation(3.0, -2.0, 5.0) * Mat4::rotation_x(0.4 * turn) * Mat4::rotation_z(turn);
    transform_solid(topo, s, &m).unwrap();
    if mirrored {
        mirror(
            topo,
            s,
            Point3::new(1.0, 0.0, 0.0),
            Vec3::new(1.0, 0.0, 0.0),
        )
        .unwrap()
    } else {
        s
    }
}

fn check(topo: &Topology, s: SolidId, sides: u32, what: &str) {
    let report = validate_solid(topo, s).unwrap();
    assert!(report.is_valid(), "{what}: {:?}", report.issues);
    let h2 = 2.0 * R * R;
    let quarter = 0.5 * R * R * (std::f64::consts::FRAC_PI_2 - 1.0);
    let want = std::f64::consts::PI * FLANGE * FLANGE * 2.0
        + h2 * 12.0
        + f64::from(sides) * quarter * DEPTH;
    let got = solid_volume(topo, s, 0.01).unwrap();
    assert!((got - want).abs() < 1e-6 * want, "{what}: {got} for {want}");
    // The flange's three faces, the post's five, an end for each segment and
    // one round wall through them all. Four walls close on themselves, where
    // a seam may keep them apart.
    if sides < 4 {
        let faces = solid_faces(topo, s).unwrap().len();
        assert_eq!(faces, 9 + sides as usize, "{what}");
    }
}

/// Each segment fused on in turn.
#[test]
fn segments_fused_one_by_one() {
    for (turn, mirrored) in [(0.0, false), (0.7, false), (2.1, true)] {
        let mut topo = Topology::new();
        let p = part(&mut topo);
        let mut s = place(&mut topo, p, turn, mirrored);
        for k in 0..4 {
            let seg = segment(&mut topo, k);
            let seg = place(&mut topo, seg, turn, mirrored);
            s = exact(&mut topo, BooleanOp::Fuse, s, seg);
            let what = format!("turn {turn} mirrored {mirrored} sides {}", k + 1);
            check(&topo, s, k + 1, &what);
        }
    }
}

/// The segments joined first, touching along the post's corners, and then
/// fused on at once.
#[test]
fn segments_fused_together() {
    for count in 2..=4_u32 {
        for (turn, mirrored) in [(0.0, false), (0.7, false), (2.1, true)] {
            let mut topo = Topology::new();
            let p = part(&mut topo);
            let p = place(&mut topo, p, turn, mirrored);
            let mut tool = segment(&mut topo, 0);
            for k in 1..count {
                let seg = segment(&mut topo, k);
                tool = exact(&mut topo, BooleanOp::Fuse, tool, seg);
            }
            let tool = place(&mut topo, tool, turn, mirrored);
            let s = exact(&mut topo, BooleanOp::Fuse, p, tool);
            let what = format!("turn {turn} mirrored {mirrored} together {count}");
            check(&topo, s, count, &what);
        }
    }
}

/// A half rod past a corner of the post set a little inside the circle, joined
/// to a segment on the next side: the arc past the corner spans two sides, in
/// two pieces where the rod's seam lies on it.
#[test]
fn a_rod_past_a_corner_set_in() {
    const IN: f64 = 0.01;
    let quarter = std::f64::consts::FRAC_PI_2;
    for seam in [0.004, 0.3, 2.0] {
        for (turn, mirrored) in [(0.0, false), (0.7, false), (2.1, true)] {
            let what = format!("seam {seam} turn {turn} mirrored {mirrored}");
            let mut topo = Topology::new();
            let corners: Vec<Point3> = (0..4)
                .map(|k| {
                    let r = if k == 0 { R - IN } else { R };
                    let (s, c) = (f64::from(k) * quarter).sin_cos();
                    Point3::new(r * c, r * s, -12.0)
                })
                .collect();
            let wire = make_polygon_wire(&mut topo, &corners, 1e-7).unwrap();
            let up = Vec3::new(0.0, 0.0, 1.0);
            let plane = FaceSurface::Plane {
                normal: up,
                d: -12.0,
            };
            let base = topo.add_face(Face::new(wire, vec![], plane));
            let post = extrude(&mut topo, base, up, 12.5).unwrap();
            let flange = rod(&mut topo, FLANGE, 2.0, 0.0);
            let part = exact(&mut topo, BooleanOp::Fuse, flange, post);
            let whole = rod(&mut topo, R, DEPTH + 1.0, -DEPTH);
            transform_solid(&mut topo, whole, &Mat4::rotation_z(seam)).unwrap();
            let side = block(&mut topo, [4.0, 8.0, 8.0], [0.0, -4.0, -6.0]);
            let half = exact(&mut topo, BooleanOp::Intersect, whole, side);
            let next = segment(&mut topo, 1);
            transform_solid(&mut topo, next, &Mat4::rotation_z(0.5 * quarter)).unwrap();
            let tool = exact(&mut topo, BooleanOp::Fuse, half, next);
            let part = place(&mut topo, part, turn, mirrored);
            let tool = place(&mut topo, tool, turn, mirrored);
            let s = exact(&mut topo, BooleanOp::Fuse, part, tool);
            let report = validate_solid(&topo, s).unwrap();
            assert!(report.is_valid(), "{what}: {:?}", report.issues);
            // Past the post: the half disc less half the post, and a segment.
            let past = R * R * quarter - R * (R - IN) + 0.5 * R * R * (quarter - 1.0);
            let want = std::f64::consts::PI * FLANGE * FLANGE * 2.0
                + R * (2.0 * R - IN) * 12.0
                + past * DEPTH;
            let got = solid_volume(&topo, s, 0.01).unwrap();
            assert!((got - want).abs() < 1e-6 * want, "{what}: {got} for {want}");
        }
    }
}
