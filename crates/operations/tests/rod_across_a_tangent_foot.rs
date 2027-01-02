//! A rod standing flush with a plate's bottom, across the edge where the
//! plate's rounded B-spline side leaves that bottom tangent to it.
//!
//! The rod's wall and the side meet in a curve from one crossing of the edge
//! to the other, which starts out along the edge's own plane. The side's
//! parameter runs over its length, so the march's first step is far shorter
//! than the margin it keeps from the side's edge.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use brepkit_math::mat::Mat4;
use brepkit_math::nurbs::NurbsCurve;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::boolean::{BooleanOp, BooleanOptions, boolean_with_options};
use brepkit_operations::extrude::extrude;
use brepkit_operations::measure::solid_volume;
use brepkit_operations::mirror::mirror;
use brepkit_operations::primitives::make_cylinder;
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::edge::{Edge, EdgeCurve};
use brepkit_topology::explorer::solid_faces;
use brepkit_topology::face::{Face, FaceSurface};
use brepkit_topology::solid::SolidId;
use brepkit_topology::vertex::Vertex;
use brepkit_topology::wire::{OrientedEdge, Wire};

/// The plate's height, half its width along y, and its far side.
const H: f64 = 20.0;
const HALF: f64 = 40.0;
const FAR: f64 = -40.0;
/// Where the rounded side leaves the bottom, and how far out it reaches.
const FOOT: f64 = 40.0;
const OUT: f64 = 20.0;
/// The rod: its radius, its axis's x, its height.
const R: f64 = 15.0;
const AT: f64 = 35.0;
const TALL: f64 = 12.0;

/// The plate, its rounded side's parameter running from 0 to `span`.
fn plate(topo: &mut Topology, span: f64) -> SolidId {
    let at = |x: f64, z: f64| Point3::new(x, HALF, z);
    let side = NurbsCurve::new(
        2,
        vec![0.0, 0.0, 0.0, span, span, span],
        vec![at(FOOT, 0.0), at(FOOT + OUT, 0.0), at(FOOT + OUT, H)],
        vec![1.0; 3],
    )
    .unwrap();
    let v: Vec<_> = [(FAR, 0.0), (FOOT, 0.0), (FOOT + OUT, H), (FAR, H)]
        .into_iter()
        .map(|(x, z)| topo.add_vertex(Vertex::new(at(x, z), 1e-7)))
        .collect();
    let edges: Vec<_> = (0..4)
        .map(|k| {
            let curve = if k == 1 {
                EdgeCurve::NurbsCurve(side.clone())
            } else {
                EdgeCurve::Line
            };
            OrientedEdge::new(topo.add_edge(Edge::new(v[k], v[(k + 1) % 4], curve)), true)
        })
        .collect();
    let wire = topo.add_wire(Wire::new(edges, true).unwrap());
    let normal = Vec3::new(0.0, -1.0, 0.0);
    let face = topo.add_face(Face::new(
        wire,
        vec![],
        FaceSurface::Plane { normal, d: -HALF },
    ));
    extrude(topo, face, normal, 2.0 * HALF).unwrap()
}

/// The plate's volume: under the side, `x dz` over its parabola.
fn plate_volume() -> f64 {
    // x = FOOT + OUT (2t - t^2), z = H t^2.
    let mean = OUT.mul_add(4.0 / 3.0 - 0.5, FOOT);
    (mean - FAR) * H * 2.0 * HALF
}

/// The volume the rod and the plate share: the part of the rod's disc the
/// side leaves in, summed up the rod by Simpson's rule on the side's own
/// parameter, and split where the side clears the disc.
fn shared_volume() -> f64 {
    let area = |t: f64| {
        let a = (OUT.mul_add(t * (2.0 - t), FOOT) - AT).min(R);
        a.mul_add(
            (R * R - a * a).max(0.0).sqrt(),
            R * R * (a / R).asin() + std::f64::consts::FRAC_PI_2 * R * R,
        )
    };
    let clear = 1.0 - (1.0 - (AT + R - FOOT) / OUT).sqrt();
    let n = 20_000_u32;
    // dz = 2 H t dt; the square root at `clear` eased by t = clear (1 - s^2).
    let f = |s: f64| {
        let t = clear * (1.0 - s * s);
        area(t) * 2.0 * H * t * 2.0 * clear * s
    };
    let step = 1.0 / f64::from(n);
    let sum: f64 = (0..=n)
        .map(|k| {
            let w = if k == 0 || k == n {
                1.0
            } else if k.is_multiple_of(2) {
                2.0
            } else {
                4.0
            };
            w * f(f64::from(k) * step)
        })
        .sum();
    (TALL - H * clear * clear).mul_add(std::f64::consts::PI * R * R, sum * step / 3.0)
}

/// The pose a case is run in: turned about a leaning axis, and mirrored.
fn place(topo: &mut Topology, s: SolidId, turn: f64, mirrored: bool) -> SolidId {
    let m =
        Mat4::translation(3.0, -2.0, 5.0) * Mat4::rotation_x(0.4 * turn) * Mat4::rotation_z(turn);
    transform_solid(topo, s, &m).unwrap();
    if mirrored {
        let (p, n) = (Point3::new(1.0, 0.0, 0.0), Vec3::new(1.0, 0.0, 0.0));
        mirror(topo, s, p, n).unwrap()
    } else {
        s
    }
}

fn run(op: BooleanOp, want: f64, faces: usize) {
    for span in [1.0, 150.0] {
        for (turn, mirrored) in [(0.0, false), (0.7, false), (2.1, true)] {
            let what = format!("{op:?} span {span} turn {turn} mirrored {mirrored}");
            let mut topo = Topology::new();
            let a = plate(&mut topo, span);
            let b = make_cylinder(&mut topo, R, TALL).unwrap();
            transform_solid(&mut topo, b, &Mat4::translation(AT, 0.0, 0.0)).unwrap();
            let a = place(&mut topo, a, turn, mirrored);
            let b = place(&mut topo, b, turn, mirrored);
            let opts = BooleanOptions {
                mesh_fallback: false,
                ..BooleanOptions::default()
            };
            let s = boolean_with_options(&mut topo, op, a, b, opts)
                .unwrap_or_else(|e| panic!("{what}: {e}"));
            let report = validate_solid(&topo, s).unwrap();
            assert!(report.is_valid(), "{what}: {:?}", report.issues);
            let got = solid_volume(&topo, s, 0.01).unwrap();
            assert!((got - want).abs() < 1e-6 * want, "{what}: {got} for {want}");
            assert_eq!(solid_faces(&topo, s).unwrap().len(), faces, "{what}");
        }
    }
}

/// The plate keeps its six faces and takes the rod's wall and top.
#[test]
fn a_rod_cut_out_across_a_tangent_foot() {
    run(BooleanOp::Cut, plate_volume() - shared_volume(), 8);
}

/// The rod adds its wall outside the side, and its bottom joins the plate's.
#[test]
fn a_rod_fused_on_across_a_tangent_foot() {
    let rod = std::f64::consts::PI * R * R * TALL;
    run(BooleanOp::Fuse, plate_volume() + rod - shared_volume(), 7);
}

/// What the two share: the rod's wall, top and bottom, and a piece of the
/// side.
#[test]
fn what_a_rod_shares_across_a_tangent_foot() {
    run(BooleanOp::Intersect, shared_volume(), 4);
}
