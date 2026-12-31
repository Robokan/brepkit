//! How far each edge of a STEP file's solids stands off its faces' surfaces,
//! the widest gaps first.
//!
//! `edge_gaps <file.step> [least gap to list]`
#![allow(clippy::unwrap_used, clippy::print_stdout)]

use brepkit_io::step::reader::read_step;
use brepkit_topology::Topology;
use brepkit_topology::explorer::{edge_to_face_map, solid_edges};
use brepkit_topology::face::FaceSurface;

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let least: f64 = args.get(2).map_or(1e-6, |a| a.parse().unwrap());
    let mut topo = Topology::new();
    let solids = read_step(&std::fs::read_to_string(&args[1]).unwrap(), &mut topo).unwrap();
    for solid in solids {
        let faces = edge_to_face_map(&topo, solid).unwrap();
        let mut gaps = Vec::new();
        for id in solid_edges(&topo, solid).unwrap() {
            let edge = topo.edge(id).unwrap();
            let start = topo.vertex(edge.start()).unwrap().point();
            let end = topo.vertex(edge.end()).unwrap().point();
            let (t0, t1) = edge.curve().domain_with_endpoints(start, end);
            for &face in &faces[&id.index()] {
                let surface = topo.face(face).unwrap().surface();
                let off = |p: brepkit_math::vec::Point3| match surface {
                    FaceSurface::Plane { normal, d } => {
                        (normal.x() * p.x() + normal.y() * p.y() + normal.z() * p.z() - d).abs()
                    }
                    _ => surface
                        .project_point(p)
                        .and_then(|(u, v)| surface.evaluate(u, v))
                        .map_or(f64::NAN, |q| (q - p).length()),
                };
                let (gap, at) = (0..=64)
                    .map(|k| {
                        let t = t0 + (t1 - t0) * f64::from(k) / 64.0;
                        let p = edge.curve().evaluate_with_endpoints(t, start, end);
                        (off(p), p)
                    })
                    .max_by(|a, b| a.0.total_cmp(&b.0))
                    .unwrap();
                gaps.push((
                    gap,
                    id,
                    edge.curve().type_tag(),
                    face,
                    surface.type_tag(),
                    at,
                ));
            }
        }
        gaps.sort_by(|a, b| b.0.total_cmp(&a.0));
        println!("{} edges on their faces", gaps.len());
        for (gap, id, curve, face, surface, at) in gaps.iter().take_while(|g| g.0 >= least) {
            println!(
                "{gap:.2e} {id:?} {curve} off {face:?} {surface} at ({:.6}, {:.6}, {:.6})",
                at.x(),
                at.y(),
                at.z()
            );
        }
    }
}
