//! A block with a corner on the tip of a slice of a cone. The plane of one of
//! its faces meets the cone in two rulings, and where one of them runs round
//! the cone past the slice it touches the slice at the tip alone.

#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::f64::consts::TAU;

use brepkit_math::mat::Mat4;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_operations::boolean::{BooleanOp, boolean};
use brepkit_operations::extrude::extrude;
use brepkit_operations::measure::solid_volume;
use brepkit_operations::primitives::{make_box, make_cone};
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::builder::make_polygon_wire;
use brepkit_topology::explorer::solid_faces;
use brepkit_topology::face::{Face, FaceSurface};
use brepkit_topology::solid::SolidId;

const RADIUS: f64 = 3.0;
const HEIGHT: f64 = 4.0;
/// The slice's first side and the turn to its second, clear of the seam.
const FROM: f64 = 0.9;
const TURN: f64 = 0.3;
const BLOCK: [f64; 3] = [8.0, 8.0, 3.0];

fn cone_slice(topo: &mut Topology) -> SolidId {
    let cone = make_cone(topo, RADIUS, 0.0, HEIGHT).unwrap();
    let at = |a: f64| Point3::new(9.0 * a.cos(), 9.0 * a.sin(), -1.0);
    let corners = [Point3::new(0.0, 0.0, -1.0), at(FROM), at(FROM + TURN)];
    let wire = make_polygon_wire(topo, &corners, 1e-7).unwrap();
    let normal = Vec3::new(0.0, 0.0, 1.0);
    let face = topo.add_face(Face::new(
        wire,
        vec![],
        FaceSurface::Plane { normal, d: -1.0 },
    ));
    let sector = extrude(topo, face, normal, 9.0).unwrap();
    boolean(topo, BooleanOp::Intersect, cone, sector).unwrap()
}

/// The block's sides and its corner at the tip: its first face holds the
/// cone's rulings `a` and `b` twelfths of a turn round, turned by `spin` in
/// its own plane, with the block on one `side` of it.
fn block_axes(a: u8, b: u8, spin: f64, side: f64) -> [Vec3; 3] {
    let ruling = |k: u8| {
        let t = f64::from(k) * TAU / 12.0;
        Vec3::new(RADIUS * t.cos(), RADIUS * t.sin(), -HEIGHT)
            .normalize()
            .unwrap()
    };
    let x = ruling(a);
    let z = x.cross(ruling(b)).normalize().unwrap() * side;
    let y = z.cross(x);
    let (s, c) = spin.sin_cos();
    [x * c + y * s, y * c - x * s, z]
}

fn placed(axes: &[Vec3; 3]) -> Mat4 {
    let [x, y, z] = axes;
    Mat4([
        [x.x(), y.x(), z.x(), 0.0],
        [x.y(), y.y(), z.y(), 0.0],
        [x.z(), y.z(), z.z(), HEIGHT],
        [0.0, 0.0, 0.0, 1.0],
    ])
}

/// The slice's volume outside the block: both run straight out from the tip,
/// so it is a third of the height times the base's area outside the block.
fn slice_outside(axes: &[Vec3; 3]) -> f64 {
    let n = 20_000_u32;
    let h = TURN / f64::from(n);
    let area: f64 = (0..n)
        .map(|i| {
            let t = (f64::from(i) + 0.5).mul_add(h, FROM);
            let (mut lo, mut hi) = (0.0_f64, RADIUS);
            for axis in axes {
                // How far inside the side the base's point `r` out lies.
                let slope = axis.x() * t.cos() + axis.y() * t.sin();
                let foot = HEIGHT * axis.z() / slope;
                if slope > 0.0 {
                    lo = lo.max(foot);
                } else {
                    hi = hi.min(foot);
                }
            }
            let inside = if hi > lo { hi * hi - lo * lo } else { 0.0 };
            0.5 * (RADIUS * RADIUS - inside) * h
        })
        .sum();
    area * HEIGHT / 3.0
}

#[test]
fn a_ruling_past_the_slice_leaves_its_cone_face_whole() {
    let turned = Mat4::rotation_z(0.9) * Mat4::rotation_x(0.7) * Mat4::rotation_y(0.4);
    let mirrored = Mat4::scale(-1.0, 1.0, 1.0);
    let poses = [
        ("as built", Mat4::identity()),
        ("turned", turned),
        ("mirrored", mirrored),
        ("turned and mirrored", mirrored * turned),
    ];
    let whole: f64 = BLOCK.iter().product();
    for (a, b, spin, side) in [
        (0, 7, -0.4, -1.0),
        (0, 10, 0.0, 1.0),
        (1, 5, 0.0, -1.0),
        (1, 6, -0.4, -1.0),
        (1, 10, 0.0, 1.0),
        (3, 0, -0.4, 1.0),
    ] {
        let axes = block_axes(a, b, spin, side);
        let outside = slice_outside(&axes);
        for (pose, at) in &poses {
            for (op, expected, most) in [
                (BooleanOp::Cut, outside, 7),
                (BooleanOp::Fuse, whole + outside, 12),
            ] {
                let case = format!("rulings {a} and {b}, spin {spin}, {pose}, {op:?}");
                let mut topo = Topology::new();
                let slice = cone_slice(&mut topo);
                let block = make_box(&mut topo, BLOCK[0], BLOCK[1], BLOCK[2]).unwrap();
                transform_solid(&mut topo, block, &placed(&axes)).unwrap();
                for solid in [slice, block] {
                    transform_solid(&mut topo, solid, at).unwrap();
                }
                let result =
                    boolean(&mut topo, op, slice, block).unwrap_or_else(|e| panic!("{case}: {e}"));

                let volume = solid_volume(&topo, result, 0.01).unwrap();
                assert!(
                    (volume - expected).abs() < 1e-6 * expected,
                    "{case}: volume {volume}, expected {expected}"
                );
                let faces = solid_faces(&topo, result).unwrap();
                assert!(faces.len() <= most, "{case}: {} faces", faces.len());
                let cones = faces
                    .iter()
                    .filter(|&&f| matches!(topo.face(f).unwrap().surface(), FaceSurface::Cone(_)))
                    .count();
                assert_eq!(cones, 1, "{case}: cone faces");
                let report = validate_solid(&topo, result).unwrap();
                assert!(report.is_valid(), "{case}: {:?}", report.issues);
            }
        }
    }
}
