//! A ledge along a plate's edge, narrower than the round of its long edge:
//! the ball rests on the ledge's side and rolls along its far edge, and the
//! ledge's end face goes. The edges across the ledge's ends are rounded with
//! it, each round crossing the first.
#![allow(clippy::unwrap_used, clippy::expect_used)]

use brepkit_math::mat::Mat4;
use brepkit_math::vec::Point3;
use brepkit_operations::blend_ops::fillet_v2;
use brepkit_operations::boolean::{BooleanOp, BooleanOptions, boolean_with_options};
use brepkit_operations::measure::solid_volume;
use brepkit_operations::primitives::make_box;
use brepkit_operations::tessellate::{boundary_edge_count, tessellate_solid};
use brepkit_operations::transform::transform_solid;
use brepkit_operations::validate::validate_solid;
use brepkit_topology::Topology;
use brepkit_topology::edge::EdgeId;
use brepkit_topology::explorer::{solid_edges, solid_faces};
use brepkit_topology::face::FaceSurface;
use brepkit_topology::solid::SolidId;

const LONG: f64 = 40.0;
const WIDE: f64 = 4.0;
const HIGH: f64 = 7.0;

/// A plate LONG by 20 by 5, a ledge WIDE by HIGH standing along its front.
fn part(topo: &mut Topology) -> SolidId {
    let plate = make_box(topo, LONG, 20.0, 5.0).unwrap();
    let ledge = make_box(topo, LONG, WIDE, 5.0 + HIGH).unwrap();
    let options = BooleanOptions {
        mesh_fallback: false,
        ..BooleanOptions::default()
    };
    boolean_with_options(topo, BooleanOp::Fuse, plate, ledge, options).unwrap()
}

/// The edge of `solid` whose ends' middle is `at`.
fn edge_at(topo: &Topology, solid: SolidId, at: Point3) -> EdgeId {
    let found = solid_edges(topo, solid).unwrap().into_iter().find(|&e| {
        let edge = topo.edge(e).unwrap();
        let [a, b] = [edge.start(), edge.end()].map(|v| topo.vertex(v).unwrap().point());
        (a + (b - a) * 0.5 - at).length() < 1e-9
    });
    found.unwrap()
}

/// What the rounds of the ledge's long edge and of `ends` of its end edges
/// take off: over each point of the ledge's top, down to the lower of the
/// balls' arcs there. Summed by the arcs' angles, in which it is smooth.
fn taken(r: f64, ends: usize) -> f64 {
    const N: u32 = 2000;
    // The ball passes through the ledge's far edge.
    let far = ((r - WIDE) / r).acos();
    let (across, along) = (
        far / f64::from(N),
        std::f64::consts::FRAC_PI_2 / f64::from(N),
    );
    let (mut strip, mut end) = (0.0, 0.0);
    for i in 0..N {
        let a = (f64::from(i) + 0.5) * across;
        let long = r * (far.sin() - a.sin());
        let width = r * a.sin() * across;
        strip += long * width;
        for j in 0..N {
            let b = (f64::from(j) + 0.5) * along;
            let short = r * (1.0 - b.sin());
            end += (short - long).max(0.0) * width * r * b.sin() * along;
        }
    }
    #[allow(clippy::cast_precision_loss)]
    let ends = ends as f64;
    strip * LONG + end * ends
}

#[test]
fn a_ledge_narrower_than_the_round_is_rounded_with_its_ends() {
    let poses = [
        ("as built", Mat4::identity()),
        (
            "turned",
            Mat4::translation(-31.0, 12.0, 45.0) * Mat4::rotation_x(0.7) * Mat4::rotation_z(1.9),
        ),
        ("mirrored", Mat4::scale(-1.0, 1.0, 1.0)),
    ];
    let top = 5.0 + HIGH;
    let picks = [
        Point3::new(0.5 * LONG, 0.0, top),
        Point3::new(0.0, 0.5 * WIDE, top),
        Point3::new(LONG, 0.5 * WIDE, top),
    ];
    for (name, pose) in poses {
        for r in [4.5, 5.0, 6.0] {
            for ends in 0..=2 {
                let label = format!("{name}, r {r}, {ends} ends");
                let mut topo = Topology::new();
                let solid = part(&mut topo);
                let edges: Vec<EdgeId> = picks[..=ends]
                    .iter()
                    .map(|&at| edge_at(&topo, solid, at))
                    .collect();
                transform_solid(&mut topo, solid, &pose).unwrap();
                let rounded = fillet_v2(&mut topo, solid, &edges, r).unwrap();
                assert!(rounded.failed.is_empty(), "{label}: {:?}", rounded.failed);
                let solid = rounded.solid;
                let report = validate_solid(&topo, solid).unwrap();
                assert!(report.is_valid(), "{label}: {:?}", report.issues);
                let mesh = tessellate_solid(&topo, solid, 0.05).unwrap();
                assert_eq!(boundary_edge_count(&mesh), 0, "{label}: open mesh");

                let expected = LONG * (20.0 * 5.0 + WIDE * HIGH) - taken(r, ends);
                let left = solid_volume(&topo, solid, 1e-4).unwrap();
                assert!(
                    (left - expected).abs() < 1e-3,
                    "{label}: {left}, not {expected}"
                );
                let faces = solid_faces(&topo, solid).unwrap();
                let round = faces
                    .iter()
                    .filter(|&&f| {
                        matches!(topo.face(f).unwrap().surface(), FaceSurface::Cylinder(_))
                    })
                    .count();
                assert_eq!(round, 1 + ends, "{label}: every round is a cylinder");
                // The part's eight faces, the ledge's top gone.
                assert_eq!(faces.len(), 7 + round, "{label}");
            }
        }
    }
}
