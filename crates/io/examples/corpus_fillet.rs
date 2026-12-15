//! Replay one BuzzCAD corpus fillet case natively.
//!
//! Takes a replay's `failures/fillet/<key>/` directory (`case.json`,
//! `input0.step`), picks each recorded edge as the solid's edge passing
//! nearest the case's point on it, runs `fillet_v2` as the bridge does,
//! and reports each edge's failure or the result's faces, volume, open
//! edges and validity next to the case's reference answer.
//!
//! ```sh
//! cargo run --release -p brepkit-io --example corpus_fillet -- <case dir> [radius]
//! ```
#![allow(
    clippy::collapsible_if,
    clippy::print_stdout,
    clippy::print_stderr,
    clippy::expect_used,
    clippy::unwrap_used,
    clippy::panic
)]

use std::collections::BTreeMap;
use std::path::Path;

use brepkit_math::vec::Point3;
use brepkit_topology::Topology;
use brepkit_topology::edge::EdgeId;
use brepkit_topology::explorer::{face_edges, solid_edges, solid_faces};
use brepkit_topology::solid::SolidId;

fn json_f64(v: &serde_json::Value) -> f64 {
    v.as_f64().unwrap_or(f64::NAN)
}

/// The edge of `sid` passing nearest `p`, and how near.
fn nearest_edge(topo: &Topology, sid: SolidId, p: Point3) -> (EdgeId, f64) {
    let mut best = (None, f64::INFINITY);
    for eid in solid_edges(topo, sid).unwrap() {
        let e = topo.edge(eid).unwrap();
        let (a, b) = (
            topo.vertex(e.start()).unwrap().point(),
            topo.vertex(e.end()).unwrap().point(),
        );
        let (t0, t1) = e.curve().domain_with_endpoints(a, b);
        for k in 0..=256 {
            let t = t0 + (t1 - t0) * f64::from(k) / 256.0;
            let d = (e.curve().evaluate_with_endpoints(t, a, b) - p).length();
            if d < best.1 {
                best = (Some(eid), d);
            }
        }
    }
    (best.0.unwrap(), best.1)
}

/// Edges used by one face, or by more than two.
fn bad_edges(topo: &Topology, sid: SolidId) -> (usize, usize) {
    let mut uses: BTreeMap<usize, usize> = BTreeMap::new();
    for fid in solid_faces(topo, sid).unwrap() {
        let face = topo.face(fid).unwrap();
        for w in std::iter::once(face.outer_wire()).chain(face.inner_wires().iter().copied()) {
            for oe in topo.wire(w).unwrap().edges() {
                *uses.entry(oe.edge().index()).or_default() += 1;
            }
        }
    }
    (
        uses.values().filter(|&&n| n == 1).count(),
        uses.values().filter(|&&n| n > 2).count(),
    )
}

/// For each face along `eid`: the direction into the face that the blend
/// engine reads (normal x the edge's direction along the face's wire), next
/// to the direction from the edge's middle toward the face's mesh centroid.
fn sides(topo: &Topology, sid: SolidId, eid: EdgeId) {
    let e = topo.edge(eid).unwrap();
    let (ps, pe) = (
        topo.vertex(e.start()).unwrap().point(),
        topo.vertex(e.end()).unwrap().point(),
    );
    let (t0, t1) = e.curve().domain_with_endpoints(ps, pe);
    let t = f64::midpoint(t0, t1);
    let mid = e.curve().evaluate_with_endpoints(t, ps, pe);
    for fid in solid_faces(topo, sid).unwrap() {
        let f = topo.face(fid).unwrap();
        for w in std::iter::once(f.outer_wire()).chain(f.inner_wires().iter().copied()) {
            for oe in topo.wire(w).unwrap().edges() {
                if oe.edge() != eid {
                    continue;
                }
                let mut along = e.curve().tangent_with_endpoints(t, ps, pe);
                if (t1 < t0) == oe.is_forward() {
                    along = -along;
                }
                let (u, v) = f.surface().project_point(mid).unwrap_or((0.0, 0.0));
                let n = f.surface().normal(u, v);
                let n = if f.is_reversed() { -n } else { n };
                let left = n.cross(along).normalize().unwrap();
                let mesh = brepkit_operations::tessellate::tessellate(topo, fid, 0.1).unwrap();
                let c = mesh
                    .positions
                    .iter()
                    .fold(Point3::new(0.0, 0.0, 0.0), |a, p| {
                        a + (*p - Point3::new(0.0, 0.0, 0.0)) * (1.0 / mesh.positions.len() as f64)
                    });
                let toward = (c - mid).normalize().unwrap();
                println!(
                    "    face {} {} rev={} fwd={} dom=({t0:.3},{t1:.3}) along={along:?} left.toward={:.3}",
                    fid.index(),
                    f.surface().type_tag(),
                    u8::from(f.is_reversed()),
                    oe.is_forward(),
                    left.dot(toward)
                );
            }
        }
    }
}

/// The distance from `p` to the triangle `t`.
fn point_triangle(p: Point3, t: &[Point3; 3]) -> f64 {
    let [a, b, c] = *t;
    let (ab, ac, ap) = (b - a, c - a, p - a);
    let n = ab.cross(ac);
    let nn = n.dot(n);
    if nn > 1e-30 {
        let (u, v) = (ap.cross(ac).dot(n) / nn, ab.cross(ap).dot(n) / nn);
        if u >= 0.0 && v >= 0.0 && u + v <= 1.0 {
            return (n.dot(ap) / nn.sqrt()).abs();
        }
    }
    let seg = |s: Point3, e: Point3| {
        let d = e - s;
        let dd = d.dot(d);
        let k = if dd > 0.0 {
            ((p - s).dot(d) / dd).clamp(0.0, 1.0)
        } else {
            0.0
        };
        (p - (s + d * k)).length()
    };
    seg(a, b).min(seg(b, c)).min(seg(c, a))
}

/// Each face of `sid` as a row: its surface, the edges round it, its area
/// and its box, both from a mesh at `deflection`, largest first. Used to
/// set brepkit's result beside another engine's, face by face.
fn face_table(topo: &Topology, sid: SolidId, label: &str, deflection: f64) {
    let mut rows = Vec::new();
    for fid in solid_faces(topo, sid).unwrap() {
        let face = topo.face(fid).unwrap();
        let n_edges: usize = std::iter::once(face.outer_wire())
            .chain(face.inner_wires().iter().copied())
            .map(|w| topo.wire(w).unwrap().edges().len())
            .sum();
        let (mut area, mut lo, mut hi) = (0.0, [f64::INFINITY; 3], [f64::NEG_INFINITY; 3]);
        match brepkit_operations::tessellate::tessellate(topo, fid, deflection) {
            Ok(mesh) => {
                for t in mesh.indices.chunks_exact(3) {
                    let [a, b, c] = [0, 1, 2].map(|k| mesh.positions[t[k] as usize]);
                    area += (b - a).cross(c - a).length() / 2.0;
                }
                for p in &mesh.positions {
                    for (k, v) in [p.x(), p.y(), p.z()].into_iter().enumerate() {
                        lo[k] = lo[k].min(v);
                        hi[k] = hi[k].max(v);
                    }
                }
            }
            Err(_) => area = f64::NAN,
        }
        let detail = match face.surface() {
            brepkit_topology::face::FaceSurface::Cylinder(c) => format!(
                " r={:.3} axis {:?} at {:?}",
                c.radius(),
                c.axis(),
                c.origin()
            ),
            brepkit_topology::face::FaceSurface::Plane { normal, d } => {
                format!(" n {normal:?} d {d:.3}")
            }
            _ => String::new(),
        };
        rows.push((
            area,
            fid.index(),
            face.surface().type_tag(),
            n_edges,
            1 + face.inner_wires().len(),
            lo,
            hi,
            detail,
        ));
    }
    rows.sort_by(|a, b| b.0.total_cmp(&a.0));
    println!("{label}: {} faces", rows.len());
    for (area, id, kind, n_edges, loops, lo, hi, detail) in rows {
        println!(
            "  {label} face {id:>4} {kind:<8} loops={loops} edges={n_edges:<3} area={area:>12.3} box [{:.2}, {:.2}, {:.2}] .. [{:.2}, {:.2}, {:.2}]{detail}",
            lo[0], lo[1], lo[2], hi[0], hi[1], hi[2]
        );
    }
}

fn census(topo: &Topology, sid: SolidId) -> String {
    let mut mix: BTreeMap<&'static str, usize> = BTreeMap::new();
    for fid in solid_faces(topo, sid).unwrap() {
        *mix.entry(topo.face(fid).unwrap().surface().type_tag())
            .or_default() += 1;
    }
    mix.iter()
        .map(|(k, v)| format!("{k}:{v}"))
        .collect::<Vec<_>>()
        .join(" ")
}

/// Prints brepkit log records (`LOG=1` debug, `LOG=trace`).
struct Stderr;
impl log::Log for Stderr {
    fn enabled(&self, m: &log::Metadata) -> bool {
        m.target().starts_with("brepkit") && m.level() <= log::max_level()
    }
    fn log(&self, r: &log::Record) {
        if self.enabled(r.metadata()) {
            eprintln!("[{} {}] {}", r.level(), r.target(), r.args());
        }
    }
    fn flush(&self) {}
}

fn main() {
    if std::env::var("LOG").is_ok() {
        log::set_logger(&Stderr).unwrap();
        log::set_max_level(if std::env::var("LOG").is_ok_and(|v| v == "trace") {
            log::LevelFilter::Trace
        } else {
            log::LevelFilter::Debug
        });
    }
    let dir = std::env::args().nth(1).expect("case directory");
    let dir = Path::new(&dir);
    let case: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(dir.join("case.json")).unwrap()).unwrap();
    // A chamfer case runs the blend engine's chamfer, its length on both faces.
    let chamfer = case["op"].as_str() == Some("chamfer");
    let radius = std::env::args().nth(2).map_or_else(
        || json_f64(&case["params"][if chamfer { "length" } else { "radius" }]),
        |r| r.parse().unwrap(),
    );
    let mut topo = Topology::new();
    let text = std::fs::read_to_string(dir.join("input0.step")).unwrap();
    // SOLID=n takes the file's n-th solid (from 0) rather than its first.
    let nth: usize = std::env::var("SOLID")
        .ok()
        .and_then(|v| v.parse().ok())
        .unwrap_or(0);
    let sid = brepkit_io::step::read_step(&text, &mut topo).unwrap()[nth];
    // INOUT=<step> writes the input as brepkit reads it, through its own
    // STEP writer (test data).
    if let Ok(out) = std::env::var("INOUT") {
        std::fs::write(&out, brepkit_io::step::write_step(&topo, &[sid]).unwrap()).unwrap();
    }
    // THIRD=<step> lists another engine's result of the case face by face.
    let mut other = Topology::new();
    let theirs = if let Ok(path) = std::env::var("THIRD") {
        let text = std::fs::read_to_string(path).unwrap();
        brepkit_io::step::read_step(&text, &mut other).unwrap()
    } else {
        Vec::new()
    };
    for (k, &solid) in theirs.iter().enumerate() {
        if std::env::var("ROUNDED").is_err() {
            println!(
                "theirs {k}: volume {:.4}",
                brepkit_operations::measure::solid_volume(&other, solid, 0.05).unwrap_or(f64::NAN)
            );
            face_table(&other, solid, "theirs", 0.05);
        }
    }
    let n_faces = solid_faces(&topo, sid).unwrap().len();
    println!("input: {} faces ({})", n_faces, census(&topo, sid));
    // TABLE=2 lists the input face by face too.
    if std::env::var("TABLE").is_ok_and(|v| v == "2") {
        face_table(&topo, sid, "input", 0.05);
    }
    // INVOL=1 prints the input's own volume as brepkit measures it.
    if std::env::var("INVOL").is_ok() {
        println!(
            "input volume {:.4}",
            brepkit_operations::measure::solid_volume(&topo, sid, 0.1).unwrap()
        );
    }
    // ISSUESIN=1 lists the input's own validity issues.
    if std::env::var("ISSUESIN").is_ok() {
        for issue in brepkit_operations::validate::validate_solid(&topo, sid)
            .unwrap()
            .issues
        {
            println!("  input issue: {}", issue.description);
        }
    }
    // INPUT=1 lists the input's faces, each loop's edges and their curves.
    // OUTIN=path writes the input through brepkit's STEP writer.
    if let Ok(out) = std::env::var("OUTIN") {
        std::fs::write(&out, brepkit_io::step::write_step(&topo, &[sid]).unwrap()).unwrap();
    }
    if std::env::var("INPUT").is_ok() {
        for f in solid_faces(&topo, sid).unwrap() {
            let face = topo.face(f).unwrap();
            println!(
                "  face {} {} rev={}",
                f.index(),
                face.surface().type_tag(),
                u8::from(face.is_reversed())
            );
            for w in std::iter::once(face.outer_wire()).chain(face.inner_wires().iter().copied()) {
                let line: Vec<String> = topo
                    .wire(w)
                    .unwrap()
                    .edges()
                    .iter()
                    .map(|oe| {
                        let e = topo.edge(oe.edge()).unwrap();
                        format!(
                            "{}{}{}[{}-{}]",
                            if oe.is_forward() { "+" } else { "-" },
                            oe.edge().index(),
                            &e.curve().type_tag()[..2],
                            e.start().index(),
                            e.end().index()
                        )
                    })
                    .collect();
                println!("    loop {}", line.join(" "));
            }
        }
        // With VERTS=1 too, every vertex's position.
        if std::env::var("VERTS").is_ok() {
            for v in brepkit_topology::explorer::solid_vertices(&topo, sid).unwrap() {
                let p = topo.vertex(v).unwrap().point();
                println!(
                    "  vertex {} ({:.6}, {:.6}, {:.6})",
                    v.index(),
                    p.x(),
                    p.y(),
                    p.z()
                );
            }
        }
    }
    let mut edges = Vec::new();
    let mut pick_points: Vec<Point3> = Vec::new();
    for pick in case["picks"]["edges"].as_array().unwrap() {
        let p = pick["point"].as_array().unwrap();
        let p = Point3::new(json_f64(&p[0]), json_f64(&p[1]), json_f64(&p[2]));
        pick_points.push(p);
        let (eid, d) = nearest_edge(&topo, sid, p);
        let e = topo.edge(eid).unwrap();
        let faces: Vec<&str> = solid_faces(&topo, sid)
            .unwrap()
            .into_iter()
            .filter(|&f| face_edges(&topo, f).unwrap().contains(&eid))
            .map(|f| topo.face(f).unwrap().surface().type_tag())
            .collect();
        println!(
            "pick {} -> edge {} {} (off {d:.2e}) between {faces:?}",
            pick["index"],
            eid.index(),
            e.curve().type_tag()
        );
        if std::env::var("SIDES").is_ok() {
            sides(&topo, sid, eid);
        }
        if std::env::var("VERTS").is_ok() {
            for v in [e.start(), e.end()] {
                println!("    {v:?} {:?}", topo.vertex(v).unwrap().point());
            }
        }
        edges.push(eid);
    }
    edges.dedup();
    // KINKS=1 prints the turn between picked edges at each vertex they share.
    if std::env::var("KINKS").is_ok() {
        let along = |eid: brepkit_topology::edge::EdgeId, at_start: bool| {
            let e = topo.edge(eid).unwrap();
            let (a, b) = (
                topo.vertex(e.start()).unwrap().point(),
                topo.vertex(e.end()).unwrap().point(),
            );
            let (t0, t1) = e.curve().domain_with_endpoints(a, b);
            let h = (t1 - t0) * 1e-6;
            let (t, s) = if at_start { (t0, 1.0) } else { (t1, -1.0) };
            let p = e.curve().evaluate_with_endpoints(t, a, b);
            let q = e.curve().evaluate_with_endpoints(t + s * h, a, b);
            (q - p).normalize().unwrap()
        };
        for (i, &x) in edges.iter().enumerate() {
            for &y in &edges[i + 1..] {
                let (ex, ey) = (topo.edge(x).unwrap(), topo.edge(y).unwrap());
                for (vx, sx) in [(ex.start(), true), (ex.end(), false)] {
                    for (vy, sy) in [(ey.start(), true), (ey.end(), false)] {
                        if vx == vy {
                            // Both directions leave the vertex; a smooth join has them opposite.
                            let turn = (-along(x, sx)).dot(along(y, sy)).clamp(-1.0, 1.0).acos();
                            println!(
                                "  kink at {vx:?} edges {} {}: {:.6} deg",
                                x.index(),
                                y.index(),
                                turn.to_degrees()
                            );
                        }
                    }
                }
            }
        }
    }
    // CHAIN=<radians> also rounds each pick's tangent chain
    // (`query::tangent_chain`), as some kernels do.
    if let Ok(angle) = std::env::var("CHAIN") {
        let chained =
            brepkit_operations::query::tangent_chain(&topo, sid, &edges, angle.parse().unwrap())
                .unwrap();
        for e in &chained[edges.len()..] {
            println!("  chain adds edge {}", e.index());
        }
        edges = chained;
    }
    // PICK=0,2,5 keeps only those positions of the case's pick list.
    // SEQ=1 with PICK: after rounding the kept picks, round the others on
    // the result, each found again by its pick point.
    let mut second_pass: Vec<Point3> = Vec::new();
    if let Ok(keep) = std::env::var("PICK") {
        let keep: Vec<usize> = keep.split(',').map(|k| k.trim().parse().unwrap()).collect();
        if std::env::var("SEQ").is_ok() {
            second_pass = pick_points
                .iter()
                .enumerate()
                .filter(|(i, _)| !keep.contains(i))
                .map(|(_, &p)| p)
                .collect();
        }
        edges = edges
            .iter()
            .enumerate()
            .filter(|(i, _)| keep.contains(i))
            .map(|(_, &e)| e)
            .collect();
        println!("keeping picks {keep:?}");
    }
    // ROUNDED=1 (with THIRD) lists the input's edges whose middle no longer
    // lies on the other engine's result (the edges it rounded), against the
    // picks: an edge it rounded that is not picked, or a pick it left alone.
    if std::env::var("ROUNDED").is_ok() && !theirs.is_empty() {
        let mut tris: Vec<[Point3; 3]> = Vec::new();
        for &solid in &theirs {
            let mesh =
                brepkit_operations::tessellate::tessellate_solid(&other, solid, 0.05).unwrap();
            for t in mesh.indices.chunks_exact(3) {
                tris.push([0, 1, 2].map(|k| mesh.positions[t[k] as usize]));
            }
        }
        let off = |p: Point3| {
            tris.iter()
                .map(|t| point_triangle(p, t))
                .fold(f64::INFINITY, f64::min)
        };
        let mut rounded = Vec::new();
        for e in solid_edges(&topo, sid).unwrap() {
            let edge = topo.edge(e).unwrap();
            let (a, b) = (
                topo.vertex(edge.start()).unwrap().point(),
                topo.vertex(edge.end()).unwrap().point(),
            );
            let (t0, t1) = edge.curve().domain_with_endpoints(a, b);
            let mid = edge.curve().evaluate_with_endpoints(0.5 * (t0 + t1), a, b);
            let d = off(mid);
            if d > (0.1 * radius).max(0.1) {
                rounded.push((e, d));
            }
        }
        let picked: Vec<usize> = edges.iter().map(|e| e.index()).collect();
        let theirs_ids: Vec<usize> = rounded.iter().map(|(e, _)| e.index()).collect();
        let missing: Vec<usize> = theirs_ids
            .iter()
            .copied()
            .filter(|i| !picked.contains(i))
            .collect();
        let extra: Vec<usize> = picked
            .iter()
            .copied()
            .filter(|i| !theirs_ids.contains(i))
            .collect();
        println!(
            "rounded by them: {theirs_ids:?} (off {:?}); picked {picked:?}; theirs not picked {missing:?}; picked not theirs {extra:?}",
            rounded
                .iter()
                .map(|(_, d)| (d * 1000.0).round() / 1000.0)
                .collect::<Vec<_>>()
        );
        // The angle between the faces' outward normals at each pick's middle
        // the other engine left alone: about 0 for a smooth edge.
        let mut bends = Vec::new();
        for &i in &extra {
            let Some(e) = solid_edges(&topo, sid)
                .unwrap()
                .into_iter()
                .find(|e| e.index() == i)
            else {
                continue;
            };
            let edge = topo.edge(e).unwrap();
            let (a, b) = (
                topo.vertex(edge.start()).unwrap().point(),
                topo.vertex(edge.end()).unwrap().point(),
            );
            let (t0, t1) = edge.curve().domain_with_endpoints(a, b);
            let mid = edge.curve().evaluate_with_endpoints(0.5 * (t0 + t1), a, b);
            let mut normals = Vec::new();
            for f in solid_faces(&topo, sid).unwrap() {
                if face_edges(&topo, f).unwrap().contains(&e) {
                    let face = topo.face(f).unwrap();
                    if let Some((u, v)) = face.surface().project_point(mid) {
                        let n = face.surface().normal(u, v);
                        normals.push(if face.is_reversed() { -n } else { n });
                    }
                }
            }
            if let [n1, n2] = normals[..] {
                bends.push((
                    i,
                    (n1.dot(n2).clamp(-1.0, 1.0).acos().to_degrees() * 10.0).round() / 10.0,
                ));
            }
        }
        println!("bends of picks they left (deg): {bends:?}");
        if std::env::var("ROUNDED").is_ok_and(|v| v == "only") {
            return;
        }
    }
    // EDGEIDS=a,b rounds the input's edges of those ids instead of the picks.
    if let Ok(ids) = std::env::var("EDGEIDS") {
        let ids: Vec<usize> = ids.split(',').map(|k| k.trim().parse().unwrap()).collect();
        edges = solid_edges(&topo, sid)
            .unwrap()
            .into_iter()
            .filter(|e| ids.contains(&e.index()))
            .collect();
        println!("rounding edges {ids:?}");
    }
    // REVERSE=1 picks the edges in the other order.
    if std::env::var("REVERSE").is_ok() {
        edges.reverse();
    }
    let t = std::time::Instant::now();
    // FLAT=1 runs `chamfer::chamfer`, as the bridge does for an equal chamfer.
    // PROBES="x,y,z;..." with D2=<d2>: a two-distance chamfer, each edge's
    // reference face the one of its two passing nearest its point, as the
    // bridge's `chamfer_two` picks it (the points and D2 come from BuzzCAD's
    // own `chamfer_faces`).
    let probes: Option<Vec<Point3>> = std::env::var("PROBES").ok().map(|s| {
        s.split(';')
            .map(|p| {
                let c: Vec<f64> = p.split(',').map(|x| x.trim().parse().unwrap()).collect();
                Point3::new(c[0], c[1], c[2])
            })
            .collect()
    });
    let built = if let Some(probes) = probes {
        let d2: f64 = std::env::var("D2").unwrap().parse().unwrap();
        let faces = solid_faces(&topo, sid).unwrap();
        let mut picked = Vec::new();
        for (&e, &probe) in edges.iter().zip(&probes) {
            let mut best: Option<(f64, brepkit_topology::face::FaceId)> = None;
            for &f in &faces {
                let face = topo.face(f).unwrap();
                let borders = std::iter::once(face.outer_wire())
                    .chain(face.inner_wires().iter().copied())
                    .any(|w| {
                        topo.wire(w)
                            .unwrap()
                            .edges()
                            .iter()
                            .any(|oe| oe.edge() == e)
                    });
                if !borders {
                    continue;
                }
                let surf = face.surface();
                let gap = match surf {
                    brepkit_topology::face::FaceSurface::Plane { normal, d } => {
                        (normal.dot(probe - Point3::new(0.0, 0.0, 0.0)) - d).abs()
                    }
                    _ => surf
                        .project_point(probe)
                        .and_then(|(u, v)| surf.evaluate(u, v))
                        .map_or(f64::INFINITY, |p| (p - probe).length()),
                };
                if best.is_none_or(|(g, _)| gap < g) {
                    best = Some((gap, f));
                }
            }
            let (_, f) = best.unwrap();
            println!("edge {} reference face {}", e.index(), f.index());
            picked.push((e, f));
        }
        brepkit_operations::chamfer::chamfer_two_on(&mut topo, sid, &picked, radius, d2).map(
            |solid| brepkit_blend::BlendResult {
                solid,
                succeeded: edges.clone(),
                failed: Vec::new(),
                is_partial: false,
            },
        )
    } else if chamfer && std::env::var("FLAT").is_ok() {
        brepkit_operations::chamfer::chamfer(&mut topo, sid, &edges, radius).map(|solid| {
            brepkit_blend::BlendResult {
                solid,
                succeeded: edges.clone(),
                failed: Vec::new(),
                is_partial: false,
            }
        })
    } else if chamfer {
        brepkit_operations::blend_ops::chamfer_v2(&mut topo, sid, &edges, radius, radius)
    } else {
        brepkit_operations::blend_ops::fillet_v2(&mut topo, sid, &edges, radius)
    };
    let built = match built {
        Ok(first) if !second_pass.is_empty() && first.failed.is_empty() => {
            println!(
                "first pass: {} faces",
                solid_faces(&topo, first.solid).unwrap().len()
            );
            let rest: Vec<EdgeId> = second_pass
                .iter()
                .map(|&p| nearest_edge(&topo, first.solid, p).0)
                .collect();
            brepkit_operations::blend_ops::fillet_v2(&mut topo, first.solid, &rest, radius)
        }
        other => other,
    };
    match built {
        Err(e) => println!("fillet r={radius}: error: {e}"),
        Ok(r) => {
            for (eid, why) in &r.failed {
                println!("  failed edge {}: {why}", eid.index());
            }
            // FLIPFACE=i,j turns faces i, j of the result over (a debugging aid).
            if let Ok(i) = std::env::var("FLIPFACE") {
                let i: Vec<usize> = i.split(',').map(|i| i.trim().parse().unwrap()).collect();
                for f in solid_faces(&topo, r.solid).unwrap() {
                    if i.contains(&f.index()) {
                        let face = topo.face_mut(f).unwrap();
                        face.set_reversed(!face.is_reversed());
                    }
                }
            }
            let (open, over) = bad_edges(&topo, r.solid);
            if let Ok(out) = std::env::var("OUT") {
                std::fs::write(
                    &out,
                    brepkit_io::step::write_step(&topo, &[r.solid]).unwrap(),
                )
                .unwrap();
            }
            // MESHVOL=d: the signed volume of the solid's mesh at deflection
            // d, and each face's share of it (about the mesh's box centre).
            if let Ok(d) = std::env::var("MESHVOL") {
                let d: f64 = d.parse().unwrap();
                let (mesh, offs) =
                    brepkit_operations::tessellate::tessellate_solid_grouped_with_tolerance(
                        &topo, r.solid, d, 0.5,
                    )
                    .unwrap();
                let mut lo = [f64::MAX; 3];
                let mut hi = [f64::MIN; 3];
                for p in &mesh.positions {
                    for (k, c) in [p.x(), p.y(), p.z()].into_iter().enumerate() {
                        lo[k] = lo[k].min(c);
                        hi[k] = hi[k].max(c);
                    }
                }
                let c = brepkit_math::vec::Point3::new(
                    0.5 * (lo[0] + hi[0]),
                    0.5 * (lo[1] + hi[1]),
                    0.5 * (lo[2] + hi[2]),
                );
                let faces = solid_faces(&topo, r.solid).unwrap();
                let mut total = 0.0;
                for (g, w) in offs.windows(2).enumerate() {
                    let mut share = 0.0;
                    for tri in mesh.indices[w[0] as usize..w[1] as usize].chunks_exact(3) {
                        let [a, b, e] =
                            [tri[0], tri[1], tri[2]].map(|i| mesh.positions[i as usize] - c);
                        share += a.dot(b.cross(e)) / 6.0;
                    }
                    total += share;
                    // Whether the face's mesh faces out: a point just off its
                    // largest triangle, along that triangle's normal, crosses
                    // the mesh an even number of times on a ray.
                    let tris = &mesh.indices[w[0] as usize..w[1] as usize];
                    let largest = tris.chunks_exact(3).max_by(|x, y| {
                        let area = |t: &[u32]| {
                            let [a, b, e] = [t[0], t[1], t[2]].map(|i| mesh.positions[i as usize]);
                            (b - a).cross(e - a).length()
                        };
                        area(x).total_cmp(&area(y))
                    });
                    let outward = largest.map(|t| {
                        let [a, b, e] = [t[0], t[1], t[2]].map(|i| mesh.positions[i as usize]);
                        let n = (b - a).cross(e - a).normalize().unwrap();
                        let size = (hi[0] - lo[0]).max(hi[1] - lo[1]).max(hi[2] - lo[2]);
                        let from = a + ((b - a) + (e - a)) * (1.0 / 3.0) + n * (1e-5 * size);
                        let dir = brepkit_math::vec::Vec3::new(0.5741, 0.6123, 0.5435)
                            .normalize()
                            .unwrap();
                        let mut hits = 0;
                        for q in mesh.indices.chunks_exact(3) {
                            let [p0, p1, p2] =
                                [q[0], q[1], q[2]].map(|i| mesh.positions[i as usize]);
                            let (e1, e2) = (p1 - p0, p2 - p0);
                            let h = dir.cross(e2);
                            let det = e1.dot(h);
                            if det.abs() < 1e-18 {
                                continue;
                            }
                            let s0 = from - p0;
                            let u = s0.dot(h) / det;
                            let qv = s0.cross(e1);
                            let v = dir.dot(qv) / det;
                            let t = e2.dot(qv) / det;
                            if u >= 0.0 && v >= 0.0 && u + v <= 1.0 && t > 0.0 {
                                hits += 1;
                            }
                        }
                        hits % 2 == 0
                    });
                    println!(
                        "   mesh face {} {}: {share:.4} out {outward:?}",
                        faces.get(g).map_or(usize::MAX, |f| f.index()),
                        faces
                            .get(g)
                            .map_or("?", |&f| topo.face(f).unwrap().surface().type_tag())
                    );
                }
                println!("mesh volume({d}) {total:.4}");
                return;
            }
            if std::env::var("VOL05").is_ok() {
                let t = std::time::Instant::now();
                let v = brepkit_operations::measure::solid_volume(&topo, r.solid, 0.05);
                println!(
                    "volume(0.05) {v:?} in {:.2}s; faces {}",
                    t.elapsed().as_secs_f64(),
                    census(&topo, r.solid)
                );
                return;
            }
            // FACES=1 prints each face's type and area, the input's faces
            // first.
            if std::env::var("FACES").is_ok() {
                // FACESIN=1 reads the input's faces instead.
                let of = if std::env::var("FACESIN").is_ok() {
                    sid
                } else {
                    r.solid
                };
                for f in solid_faces(&topo, of).unwrap() {
                    let area = brepkit_operations::measure::face_area(&topo, f, 1e-3);
                    // The outer wire's signed area in the surface's (u, v),
                    // unwrapped step by step, from points along its edges.
                    let face = topo.face(f).unwrap();
                    let surface = face.surface();
                    let mut uv: Vec<(f64, f64)> = Vec::new();
                    for oe in topo.wire(face.outer_wire()).unwrap().edges() {
                        let e = topo.edge(oe.edge()).unwrap();
                        let (a, b) = (
                            topo.vertex(e.start()).unwrap().point(),
                            topo.vertex(e.end()).unwrap().point(),
                        );
                        let (t0, t1) = e.curve().domain_with_endpoints(a, b);
                        for k in 0..16 {
                            let f = f64::from(k) / 16.0;
                            let f = if oe.is_forward() { f } else { 1.0 - f };
                            let p = e.curve().evaluate_with_endpoints(t0 + (t1 - t0) * f, a, b);
                            if let Some(q) = surface.project_point(p) {
                                uv.push(q);
                            }
                        }
                    }
                    let tau = std::f64::consts::TAU;
                    let mut flat = Vec::with_capacity(uv.len());
                    for &(u, v) in &uv {
                        let (u, v) = match flat.last() {
                            Some(&(pu, pv)) => {
                                let near = |x: f64, p: f64| x - tau * ((x - p) / tau).round();
                                (near(u, pu), near(v, pv))
                            }
                            None => (u, v),
                        };
                        flat.push((u, v));
                    }
                    let signed: f64 = (0..flat.len())
                        .map(|i| {
                            let (a, b) = (flat[i], flat[(i + 1) % flat.len()]);
                            a.0 * b.1 - b.0 * a.1
                        })
                        .sum::<f64>()
                        / 2.0;
                    // A point just off the face along its oriented normal:
                    // outside the solid where the face faces out.
                    let off = brepkit_operations::tessellate::tessellate(&topo, f, 0.05)
                        .ok()
                        .and_then(|m| {
                            let i = m.indices.get(..3)?.to_vec();
                            let c = Point3::new(
                                (m.positions[i[0] as usize].x()
                                    + m.positions[i[1] as usize].x()
                                    + m.positions[i[2] as usize].x())
                                    / 3.0,
                                (m.positions[i[0] as usize].y()
                                    + m.positions[i[1] as usize].y()
                                    + m.positions[i[2] as usize].y())
                                    / 3.0,
                                (m.positions[i[0] as usize].z()
                                    + m.positions[i[1] as usize].z()
                                    + m.positions[i[2] as usize].z())
                                    / 3.0,
                            );
                            let (u, v) = surface.project_point(c)?;
                            let n = surface.normal(u, v);
                            let n = if face.is_reversed() { -n } else { n };
                            let p = surface.evaluate(u, v)? + n * 1e-3;
                            brepkit_operations::classify::classify_point(
                                &topo, r.solid, p, 0.01, 1e-7,
                            )
                            .ok()
                        });
                    if std::env::var("FACES").is_ok_and(|v| v == "surfaces") {
                        println!("      {:?}", face.surface());
                    }
                    if std::env::var("FACES").is_ok_and(|v| v == "loops") {
                        for oe in topo.wire(face.outer_wire()).unwrap().edges() {
                            let e = topo.edge(oe.edge()).unwrap();
                            let (a, b) = (
                                topo.vertex(e.start()).unwrap().point(),
                                topo.vertex(e.end()).unwrap().point(),
                            );
                            let (t0, t1) = e.curve().domain_with_endpoints(a, b);
                            let mid =
                                e.curve()
                                    .evaluate_with_endpoints(f64::midpoint(t0, t1), a, b);
                            let (a, b) = if oe.is_forward() { (a, b) } else { (b, a) };
                            let uv = |p: Point3| {
                                surface.project_point(p).map(|(u, v)| {
                                    ((u * 1000.0).round() / 1000.0, (v * 1000.0).round() / 1000.0)
                                })
                            };
                            println!("        uv {:?} -> {:?} via {:?}", uv(a), uv(b), uv(mid));
                            println!(
                                "      edge {} {} {} ({:.3},{:.3},{:.3}) -> ({:.3},{:.3},{:.3}) via ({:.3},{:.3},{:.3})",
                                oe.edge().index(),
                                e.curve().type_tag(),
                                if oe.is_forward() { "fwd" } else { "rev" },
                                a.x(),
                                a.y(),
                                a.z(),
                                b.x(),
                                b.y(),
                                b.z(),
                                mid.x(),
                                mid.y(),
                                mid.z()
                            );
                        }
                    }
                    println!(
                        "   face {} {}: area {:?} reversed {} uv winding {:.4} off-normal {off:?}",
                        f.index(),
                        surface.type_tag(),
                        area.map(|a| (a * 1000.0).round() / 1000.0),
                        face.is_reversed(),
                        signed
                    );
                }
                return;
            }
            if let Ok(d) = std::env::var("TESSF") {
                let d: f64 = d.parse().unwrap();
                for f in solid_faces(&topo, r.solid).unwrap() {
                    let t = std::time::Instant::now();
                    let m = brepkit_operations::tessellate::tessellate(&topo, f, d);
                    println!(
                        "   face {} {}: {:.2}s {:?}",
                        f.index(),
                        topo.face(f).unwrap().surface().type_tag(),
                        t.elapsed().as_secs_f64(),
                        m.map(|m| m.indices.len() / 3).map_err(|e| e.to_string())
                    );
                }
                return;
            }
            if let Ok(d) = std::env::var("TESS") {
                for d in d.split(',').map(|d| d.parse::<f64>().unwrap()) {
                    let t = std::time::Instant::now();
                    // TESSANG sets the angular tolerance (BuzzCAD's 0.5 by default).
                    let angular = std::env::var("TESSANG")
                        .ok()
                        .and_then(|a| a.parse::<f64>().ok())
                        .unwrap_or(0.5);
                    let m = brepkit_operations::tessellate::tessellate_solid_grouped_with_tolerance(
                        &topo, r.solid, d, angular,
                    );
                    if let Ok((mesh, offs)) = &m {
                        for (i, w) in offs.windows(2).enumerate() {
                            println!("   group {i}: {} tris", (w[1] - w[0]) / 3);
                        }
                        // Each open mesh edge (positions welded at 1e-5, as a
                        // consumer would) with the group (face) it is in.
                        let faces = solid_faces(&topo, r.solid).unwrap();
                        let q = |v: f64| (v * 1e5).round() as i64;
                        let mut weld = std::collections::HashMap::new();
                        let vid: Vec<usize> = mesh
                            .positions
                            .iter()
                            .map(|p| {
                                let n = weld.len();
                                *weld.entry((q(p.x()), q(p.y()), q(p.z()))).or_insert(n)
                            })
                            .collect();
                        let mut uses: BTreeMap<(usize, usize), Vec<usize>> = BTreeMap::new();
                        for (t, tri) in mesh.indices.chunks_exact(3).enumerate() {
                            let g = offs.iter().rposition(|&o| o as usize <= 3 * t).unwrap_or(0);
                            for (i, j) in [(tri[0], tri[1]), (tri[1], tri[2]), (tri[2], tri[0])] {
                                let (a, b) = (vid[i as usize], vid[j as usize]);
                                if a != b {
                                    uses.entry((a.min(b), a.max(b))).or_default().push(g);
                                }
                            }
                        }
                        let mut pos = vec![None; weld.len()];
                        for (&k, p) in vid.iter().zip(&mesh.positions) {
                            pos[k] = Some(*p);
                        }
                        for ((a, b), gs) in &uses {
                            if gs.len() != 2 {
                                println!(
                                    "   open x{} face {:?}: {:?} -> {:?}",
                                    gs.len(),
                                    gs.iter()
                                        .map(|&g| faces.get(g).map(|f| f.index()))
                                        .collect::<Vec<_>>(),
                                    pos[*a],
                                    pos[*b]
                                );
                            }
                        }
                        let _ = mesh;
                    }
                    println!(
                        "tess {d}: {:.2}s {:?}",
                        t.elapsed().as_secs_f64(),
                        m.map(|(m, _)| (
                            m.indices.len() / 3,
                            brepkit_operations::tessellate::boundary_edge_count(&m)
                        ))
                        .map_err(|e| e.to_string())
                    );
                }
                return;
            }
            if std::env::var("NOMEASURE").is_ok() {
                println!(
                    "faces {} ({}), {open} open / {over} over-used",
                    solid_faces(&topo, r.solid).unwrap().len(),
                    census(&topo, r.solid)
                );
                for fid in solid_faces(&topo, r.solid).unwrap() {
                    let f = topo.face(fid).unwrap();
                    let n: usize = topo.wire(f.outer_wire()).unwrap().edges().len();
                    let bb = brepkit_operations::measure::solid_bounding_box(&topo, r.solid)
                        .ok()
                        .map(|b| (b.min, b.max));
                    let es: Vec<String> = topo
                        .wire(f.outer_wire())
                        .unwrap()
                        .edges()
                        .iter()
                        .map(|oe| {
                            let e = topo.edge(oe.edge()).unwrap();
                            format!(
                                "e{}{}{}",
                                oe.edge().index(),
                                if oe.is_forward() { "+" } else { "-" },
                                &e.curve().type_tag()[..1]
                            )
                        })
                        .collect();
                    let sz = if let brepkit_topology::face::FaceSurface::Nurbs(s) = f.surface() {
                        format!(
                            "{}x{} deg {}x{} pu {} pv {}",
                            s.control_points().len(),
                            s.control_points()[0].len(),
                            s.degree_u(),
                            s.degree_v(),
                            s.is_periodic_u(),
                            s.is_periodic_v()
                        )
                    } else {
                        String::new()
                    };
                    println!(
                        "  face {} {} rev={} edges {n} {es:?} {sz}",
                        fid.index(),
                        f.surface().type_tag(),
                        u8::from(f.is_reversed())
                    );
                    let _ = bb;
                    for (h, &w) in f.inner_wires().iter().enumerate() {
                        let hs: Vec<String> = topo
                            .wire(w)
                            .unwrap()
                            .edges()
                            .iter()
                            .map(|oe| {
                                let e = topo.edge(oe.edge()).unwrap();
                                format!(
                                    "e{}{}{}",
                                    oe.edge().index(),
                                    if oe.is_forward() { "+" } else { "-" },
                                    &e.curve().type_tag()[..1]
                                )
                            })
                            .collect();
                        println!("    hole {h}: {hs:?}");
                    }
                    if std::env::var("EDGES").is_ok() {
                        for oe in topo.wire(f.outer_wire()).unwrap().edges() {
                            let e = topo.edge(oe.edge()).unwrap();
                            let (a, b) = (
                                topo.vertex(e.start()).unwrap().point(),
                                topo.vertex(e.end()).unwrap().point(),
                            );
                            let (t0, t1) = e.curve().domain_with_endpoints(a, b);
                            let len: f64 = (0..64)
                                .map(|k| {
                                    (e.curve().evaluate_with_endpoints(
                                        t0 + (t1 - t0) * f64::from(k + 1) / 64.0,
                                        a,
                                        b,
                                    ) - e.curve().evaluate_with_endpoints(
                                        t0 + (t1 - t0) * f64::from(k) / 64.0,
                                        a,
                                        b,
                                    ))
                                    .length()
                                })
                                .sum();
                            println!(
                                "      e{} v{}->v{} {a:?} -> {b:?} len {len:.4}",
                                oe.edge().index(),
                                e.start().index(),
                                e.end().index()
                            );
                        }
                    }
                }
                return;
            }
            let vol = brepkit_operations::measure::solid_volume(&topo, r.solid, 0.001)
                .unwrap_or(f64::NAN);
            let area = brepkit_operations::measure::solid_surface_area(&topo, r.solid, 0.001)
                .unwrap_or(f64::NAN);
            let valid = brepkit_operations::validate::validate_solid(&topo, r.solid)
                .map(|v| {
                    if std::env::var("ISSUES").is_ok() {
                        for issue in &v.issues {
                            println!("  issue: {issue:?}");
                            // The edge an issue names: its curve, its
                            // faces and its vertices.
                            let d = &issue.description;
                            if let Some(rest) =
                                d.strip_prefix("edge ").or_else(|| d.strip_prefix("the pcurve of edge "))
                            {
                                if let Some(at) = rest.find(" on face ") {
                                    let f: String = rest[at + 9..]
                                        .chars()
                                        .take_while(char::is_ascii_digit)
                                        .collect();
                                    if let Some(fid) = solid_faces(&topo, r.solid)
                                        .unwrap()
                                        .into_iter()
                                        .find(|x| x.index().to_string() == f)
                                    {
                                        let face = topo.face(fid).unwrap();
                                        println!(
                                            "    face {f}: {} reversed {}",
                                            face.surface().type_tag(),
                                            face.is_reversed()
                                        );
                                        let n: String =
                                            rest.chars().take_while(char::is_ascii_digit).collect();
                                        if let Some(eid) = solid_edges(&topo, r.solid)
                                            .unwrap()
                                            .into_iter()
                                            .find(|x| x.index().to_string() == n)
                                        {
                                            if let Some(pc) = topo.pcurves().get(eid, fid) {
                                                let e = topo.edge(eid).unwrap();
                                                let (a, b) = (
                                                    topo.vertex(e.start()).unwrap().point(),
                                                    topo.vertex(e.end()).unwrap().point(),
                                                );
                                                for t in [pc.t_start(), pc.t_end()] {
                                                    let uv = pc.evaluate(t);
                                                    println!(
                                                        "    pcurve at {t}: uv {uv:?} -> {:?} (edge {a:?} .. {b:?})",
                                                        face.surface().evaluate(uv.x(), uv.y())
                                                    );
                                                    for g in solid_faces(&topo, r.solid).unwrap() {
                                                        if let Some(q) = topo.face(g).unwrap().surface().evaluate(uv.x(), uv.y()) {
                                                            if (q - a).length() < 1e-3 || (q - b).length() < 1e-3 {
                                                                println!("      that uv lies on face {}'s surface at an end", g.index());
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                                let n: String =
                                    rest.chars().take_while(char::is_ascii_digit).collect();
                                if let Ok(n) = n.parse::<usize>() {
                                    for e in solid_edges(&topo, r.solid).unwrap() {
                                        if e.index() != n {
                                            continue;
                                        }
                                        let edge = topo.edge(e).unwrap();
                                        let (a, b) = (
                                            topo.vertex(edge.start()).unwrap().point(),
                                            topo.vertex(edge.end()).unwrap().point(),
                                        );
                                        let kinds: Vec<String> = solid_faces(&topo, r.solid)
                                            .unwrap()
                                            .into_iter()
                                            .filter(|&f| {
                                                let face = topo.face(f).unwrap();
                                                std::iter::once(face.outer_wire())
                                                    .chain(face.inner_wires().iter().copied())
                                                    .any(|w| {
                                                        topo.wire(w)
                                                            .unwrap()
                                                            .edges()
                                                            .iter()
                                                            .any(|oe| oe.edge() == e)
                                                    })
                                            })
                                            .map(|f| {
                                                format!(
                                                    "{}:{}",
                                                    f.index(),
                                                    topo.face(f).unwrap().surface().type_tag()
                                                )
                                            })
                                            .collect();
                                        println!(
                                            "    edge {n}: {:?} from {a:?} to {b:?}, faces {kinds:?}, domain {:?}",
                                            edge.curve().type_tag(),
                                            edge.curve().domain_with_endpoints(a, b)
                                        );
                                        if let brepkit_topology::edge::EdgeCurve::NurbsCurve(c) =
                                            edge.curve()
                                        {
                                            let k = c.knots();
                                            println!(
                                                "    degree {}, {} poles, knots {:?}..{:?}, first {:?}, last {:?}",
                                                c.degree(),
                                                c.control_points().len(),
                                                k.first(),
                                                k.last(),
                                                c.control_points().first(),
                                                c.control_points().last()
                                            );
                                        }
                                    }
                                }
                            }
                        }
                    }
                    format!("{} errors", v.error_count())
                })
                .unwrap_or_else(|e| format!("{e}"));
            if std::env::var("THIRD").is_ok() || std::env::var("TABLE").is_ok() {
                face_table(&topo, r.solid, "ours", 0.05);
            }
            // LOOPX lists plane faces whose wires cross themselves (a
            // contact run past an edge of its face, the loop closed over
            // the crossing).
            if std::env::var("LOOPX").is_ok() {
                for face_id in solid_faces(&topo, r.solid).unwrap() {
                    let face = topo.face(face_id).unwrap();
                    let brepkit_topology::face::FaceSurface::Plane { normal, .. } = face.surface()
                    else {
                        continue;
                    };
                    let normal = *normal;
                    let x = if normal.x().abs() < 0.9 {
                        brepkit_math::vec::Vec3::new(1.0, 0.0, 0.0)
                    } else {
                        brepkit_math::vec::Vec3::new(0.0, 1.0, 0.0)
                    };
                    let u = normal.cross(x).normalize().unwrap();
                    let v = normal.cross(u);
                    for wire_id in
                        std::iter::once(face.outer_wire()).chain(face.inner_wires().iter().copied())
                    {
                        let mut poly: Vec<(f64, f64)> = Vec::new();
                        let mut owner: Vec<(usize, brepkit_math::vec::Point3)> = Vec::new();
                        for oe in topo.wire(wire_id).unwrap().edges() {
                            let edge = topo.edge(oe.edge()).unwrap();
                            let a = topo.vertex(edge.start()).unwrap().point();
                            let b = topo.vertex(edge.end()).unwrap().point();
                            let (t0, t1) = edge.curve().domain_with_endpoints(a, b);
                            for k in 0..32 {
                                let f = f64::from(k) / 32.0;
                                let f = if oe.is_forward() { f } else { 1.0 - f };
                                let p =
                                    edge.curve()
                                        .evaluate_with_endpoints(t0 + (t1 - t0) * f, a, b);
                                owner.push((oe.edge().index(), p));
                                let p = brepkit_math::vec::Vec3::new(p.x(), p.y(), p.z());
                                poly.push((p.dot(u), p.dot(v)));
                            }
                        }
                        let n = poly.len();
                        let cross = |a: (f64, f64), b: (f64, f64), c: (f64, f64)| {
                            (b.0 - a.0) * (c.1 - a.1) - (b.1 - a.1) * (c.0 - a.0)
                        };
                        let mut hits = 0;
                        for i in 0..n {
                            for j in i + 2..n {
                                if i == 0 && j == n - 1 {
                                    continue;
                                }
                                let (a, b, c, d) =
                                    (poly[i], poly[(i + 1) % n], poly[j], poly[(j + 1) % n]);
                                let (d1, d2) = (cross(a, b, c), cross(a, b, d));
                                let (d3, d4) = (cross(c, d, a), cross(c, d, b));
                                if d1 * d2 < 0.0 && d3 * d4 < 0.0 {
                                    hits += 1;
                                    println!(
                                        "  crossing: edge {} near {:?} with edge {} near {:?}",
                                        owner[i].0, owner[i].1, owner[j].0, owner[j].1
                                    );
                                }
                            }
                        }
                        if hits > 0 {
                            println!(
                                "loop crosses itself: face {} wire {} ({hits} crossings)",
                                face_id.index(),
                                wire_id.index()
                            );
                        }
                    }
                }
            }
            // FOLDS lists edges two plane faces meet at facing opposite
            // ways (the solid folding back on itself there).
            if std::env::var("FOLDS").is_ok() {
                let adjacency = topo.build_adjacency(r.solid).unwrap();
                let outward = |f: brepkit_topology::face::FaceId| {
                    let face = topo.face(f).unwrap();
                    match face.surface() {
                        brepkit_topology::face::FaceSurface::Plane { normal, .. } => {
                            Some(if face.is_reversed() {
                                -*normal
                            } else {
                                *normal
                            })
                        }
                        _ => None,
                    }
                };
                for e in solid_edges(&topo, r.solid).unwrap() {
                    let faces = adjacency.faces_for_edge(e);
                    if let [a, b] = faces
                        && let (Some(na), Some(nb)) = (outward(*a), outward(*b))
                        && na.dot(nb) < -0.999
                    {
                        let edge = topo.edge(e).unwrap();
                        println!(
                            "  fold at e{} {:?} -> {:?} between f{} and f{}",
                            e.index(),
                            topo.vertex(edge.start()).unwrap().point(),
                            topo.vertex(edge.end()).unwrap().point(),
                            a.index(),
                            b.index()
                        );
                    }
                }
            }
            if std::env::var("FACES").is_ok() {
                for fid in solid_faces(&topo, r.solid).unwrap() {
                    let face = topo.face(fid).unwrap();
                    let exact = brepkit_operations::measure::face_area(&topo, fid, 0.01)
                        .unwrap_or(f64::NAN);
                    let mesh =
                        brepkit_operations::tessellate::tessellate(&topo, fid, 0.01).unwrap();
                    let mut area = 0.0;
                    for t in mesh.indices.chunks_exact(3) {
                        let [a, b, c] = [0, 1, 2].map(|k| mesh.positions[t[k] as usize]);
                        area += (b - a).cross(c - a).length() / 2.0;
                    }
                    let n_edges: usize = std::iter::once(face.outer_wire())
                        .chain(face.inner_wires().iter().copied())
                        .map(|w| topo.wire(w).unwrap().edges().len())
                        .sum();
                    println!(
                        "  face {} {} rev={} loops={} edges={n_edges} area exact={exact:.3} mesh={area:.3}",
                        fid.index(),
                        face.surface().type_tag(),
                        u8::from(face.is_reversed()),
                        1 + face.inner_wires().len()
                    );
                    if std::env::var("SURF").is_ok_and(|t| t == face.surface().type_tag()) {
                        println!("    {:?} wire rev={}", face.surface(), face.is_reversed());
                        for w in std::iter::once(face.outer_wire())
                            .chain(face.inner_wires().iter().copied())
                        {
                            for oe in topo.wire(w).unwrap().edges() {
                                let e = topo.edge(oe.edge()).unwrap();
                                let (s, t) = if oe.is_forward() {
                                    (e.start(), e.end())
                                } else {
                                    (e.end(), e.start())
                                };
                                let [ps, pt] = [s, t].map(|v| topo.vertex(v).unwrap().point());
                                let uv = |p| face.surface().project_point(p);
                                println!(
                                    "    edge {} {} fwd={} {:?} -> {:?}  uv {:?} -> {:?}",
                                    oe.edge().index(),
                                    e.curve().type_tag(),
                                    oe.is_forward(),
                                    ps,
                                    pt,
                                    uv(ps),
                                    uv(pt)
                                );
                            }
                        }
                    }
                }
            }
            println!(
                "fillet r={radius} in {:.2}s: {} faces ({}), volume {vol:.4}, area {area:.4}, \
                 {open} open / {over} over-used edges, {valid}",
                t.elapsed().as_secs_f64(),
                solid_faces(&topo, r.solid).unwrap().len(),
                census(&topo, r.solid)
            );
        }
    }
    let rf = &case["reference"];
    if !rf.is_null() {
        println!(
            "reference ({}): volume {:.4}, area {:.4}, faces {}",
            rf["by"],
            json_f64(&rf["volume"]),
            json_f64(&rf["area"]),
            rf["faces"]
        );
    }
}
