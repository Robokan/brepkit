//! A fillet some of whose edges the walking engine cannot round.
//!
//! The walking engine builds all of a fillet's rounds or none. Where a few of
//! its edges end in ways it cannot trim (a round run over a wall beside its
//! narrowing face, a rim's arc running into the part it stands on), those
//! edges' rounds may still be exact cuts: a straight edge's prism
//! (`fillet_prism`), or an arc's sector of its ring (`fillet_rim_ring`,
//! `fillet_arc_sector`).
//! The walking engine then rounds the others together, and each of these is
//! cut from its result, so rounds that meet do so along their intersection.

use std::collections::{HashMap, HashSet};

use brepkit_topology::Topology;
use brepkit_topology::edge::{Edge, EdgeCurve, EdgeId};
use brepkit_topology::face::{FaceId, FaceSurface};
use brepkit_topology::solid::SolidId;
use brepkit_topology::vertex::VertexId;

use crate::OperationsError;

/// More edges than this are not tried one by one.
const MOST_EDGES: usize = 64;

/// Edges leaving a shared vertex within this many radians of opposite ways
/// run on smoothly.
const SMOOTH: f64 = 1e-3;

/// More walked edges than this are not tried again with one left out.
const MOST_LEFT_OUT: usize = 16;

/// `edges` of `solid` rounded at `radius`, those the walking engine cannot
/// round on their own by cutting. Where the others do not round together,
/// one of them is cut too, or every one that has a cut. `None` where an edge
/// to be cut has no such cut or meets two other rounds at a corner (which
/// close on a ball), the walked edges still do not round together, a cut
/// breaks into a bore or a cavity, or the result is not whole.
///
/// # Errors
///
/// Returns an error if a topology lookup fails.
pub fn fillet_cutting_refused(
    topo: &mut Topology,
    solid: SolidId,
    edges: &[EdgeId],
    radius: f64,
) -> Result<Option<SolidId>, OperationsError> {
    let mut picked = edges.to_vec();
    picked.sort_unstable_by_key(|e| e.index());
    picked.dedup();
    if picked.len() > MOST_EDGES {
        return Ok(None);
    }
    let mut meeting: HashMap<VertexId, usize> = HashMap::new();
    for &edge in &picked {
        let edge = topo.edge(edge)?;
        for vertex in [edge.start(), edge.end()] {
            *meeting.entry(vertex).or_default() += 1;
        }
    }
    // Edges that run on smoothly from one another take one round, which the
    // walking engine builds whole or not at all.
    let mut chains: Vec<Vec<EdgeId>> = Vec::new();
    for &edge in &picked {
        if chains.iter().any(|chain| chain.contains(&edge)) {
            continue;
        }
        let mut chain = crate::query::tangent_chain(topo, solid, &[edge], SMOOTH)?;
        chain.retain(|e| picked.contains(e));
        chains.push(chain);
    }
    let mut walked = Vec::new();
    let mut tools = Vec::new();
    let mut whole: Vec<Vec<EdgeId>> = Vec::new();
    for chain in chains {
        if chain.len() > 1
            && crate::blend_ops::rounded_directly(topo, solid, &chain, radius).is_some()
        {
            walked.extend(chain.iter().copied());
            whole.push(chain);
        } else {
            whole.extend(chain.into_iter().map(|edge| vec![edge]));
        }
    }
    for &edge in &picked {
        if walked.contains(&edge) {
            continue;
        }
        if crate::blend_ops::rounds_directly(topo, solid, edge, radius) {
            walked.push(edge);
            continue;
        }
        let tool = cut_tool(topo, solid, edge, radius, &picked, &meeting)?;
        let Some(tool) = tool else {
            log::debug!("fillet cutting refused edges: {edge:?} has no cut");
            return Ok(None);
        };
        tools.push((edge, tool));
    }
    if walked.is_empty() {
        return cut_away(topo, solid, solid, &tools, radius);
    }
    if !tools.is_empty()
        && let Some(rounded) = crate::blend_ops::rounded_directly(topo, solid, &walked, radius)
    {
        return cut_away(topo, solid, rounded, &tools, radius);
    }
    // Edges that each round on their own but not together: one of them is cut
    // too, where the rest then round.
    if (2..=MOST_LEFT_OUT).contains(&walked.len()) {
        for at in 0..walked.len() {
            let mut rest = walked.clone();
            let edge = rest.remove(at);
            let Some(tool) = cut_tool(topo, solid, edge, radius, &picked, &meeting)? else {
                continue;
            };
            let Some(rounded) = crate::blend_ops::rounded_directly(topo, solid, &rest, radius)
            else {
                continue;
            };
            let mut with = tools.clone();
            with.push((edge, tool));
            if let Some(result) = cut_away(topo, solid, rounded, &with, radius)?
                && shared_faces_stay(topo, solid, &picked, radius, result)?
            {
                return Ok(Some(result));
            }
        }
    }
    // Failing that, every edge that has a cut is cut, a smooth chain where
    // each of its edges has one.
    let mut rest = Vec::new();
    for chain in whole.iter().filter(|chain| walked.contains(&chain[0])) {
        let mut cuts = Vec::with_capacity(chain.len());
        for &edge in chain {
            match cut_tool(topo, solid, edge, radius, &picked, &meeting)? {
                Some(tool) => cuts.push((edge, tool)),
                None => break,
            }
        }
        if cuts.len() == chain.len() {
            tools.append(&mut cuts);
        } else {
            rest.extend(chain.iter().copied());
        }
    }
    let rounded = if rest.is_empty() {
        solid
    } else if rest.len() == walked.len() {
        log::debug!("fillet cutting refused edges: the others do not round together");
        return Ok(None);
    } else {
        let Some(rounded) = crate::blend_ops::rounded_directly(topo, solid, &rest, radius) else {
            log::debug!("fillet cutting refused edges: the edges with no cut do not round");
            return Ok(None);
        };
        rounded
    };
    let Some(result) = cut_away(topo, solid, rounded, &tools, radius)? else {
        return Ok(None);
    };
    if !shared_faces_stay(topo, solid, &picked, radius, result)? {
        log::debug!("fillet cutting refused edges: the rounds leave nothing of a face they share");
        return Ok(None);
    }
    Ok(Some(result))
}

/// Whether each face of `solid` beside two or more of `edges` still has a
/// face of `result` on its surface. Rounds that each fit but together leave
/// nothing of the face between them overrun each other, which the walking
/// engine refuses. Just two that share no end may use up the strip between
/// them: the second pivots on the first's contact, or they meet in a crease.
/// So may one that uses the face up on its own (a strip along its edge
/// narrower than the round, whose far edge the ball rolls on), the others
/// running across the strip.
///
/// # Errors
///
/// Returns an error on a failed topology lookup.
pub fn shared_faces_stay(
    topo: &mut Topology,
    solid: SolidId,
    edges: &[EdgeId],
    radius: f64,
    result: SolidId,
) -> Result<bool, OperationsError> {
    for (face, picked) in shared_faces_lost(topo, solid, edges, result)? {
        let surface = topo.face(face)?.surface().clone();
        let mut alone = 0;
        for edge in picked {
            let Some(rounded) = crate::blend_ops::rounded_directly(topo, solid, &[edge], radius)
            else {
                continue;
            };
            alone += usize::from(!on_a_face(topo, rounded, &surface)?);
        }
        if alone != 1 {
            return Ok(false);
        }
    }
    Ok(true)
}

/// Whether `solid` has a face on `surface`.
///
/// # Errors
///
/// Returns an error on a failed topology lookup.
pub fn on_a_face(
    topo: &Topology,
    solid: SolidId,
    surface: &FaceSurface,
) -> Result<bool, OperationsError> {
    for face in brepkit_topology::explorer::solid_faces(topo, solid)? {
        if crate::cavities::same_surface(topo.face(face)?.surface(), surface) {
            return Ok(true);
        }
    }
    Ok(false)
}

/// The faces of `solid` beside two or more of `edges`, each with those edges,
/// that `result` has no face on the surface of. A face between just two
/// parallel edges that share no end is passed over.
///
/// # Errors
///
/// Returns an error on a failed topology lookup.
fn shared_faces_lost(
    topo: &Topology,
    solid: SolidId,
    edges: &[EdgeId],
    result: SolidId,
) -> Result<Vec<(FaceId, Vec<EdgeId>)>, OperationsError> {
    let uses = brepkit_topology::explorer::edge_to_face_map(topo, solid)?;
    let mut beside: HashMap<FaceId, Vec<EdgeId>> = HashMap::new();
    for &edge in edges {
        for &face in uses.get(&edge.index()).into_iter().flatten() {
            beside.entry(face).or_default().push(edge);
        }
    }
    let mut lost = Vec::new();
    for (face, picked) in beside {
        match picked[..] {
            [] | [_] => continue,
            [a, b] => {
                let (a, b) = (topo.edge(a)?, topo.edge(b)?);
                let apart = ![b.start(), b.end()]
                    .iter()
                    .any(|end| [a.start(), a.end()].contains(end));
                if apart && parallel(topo, a, b)? {
                    continue;
                }
            }
            _ => {}
        }
        if !on_a_face(topo, result, topo.face(face)?.surface())? {
            lost.push((face, picked));
        }
    }
    Ok(lost)
}

/// Whether `a` and `b` are lines of one direction.
fn parallel(topo: &Topology, a: &Edge, b: &Edge) -> Result<bool, OperationsError> {
    let mut ways = Vec::new();
    for edge in [a, b] {
        if !matches!(edge.curve(), EdgeCurve::Line) {
            return Ok(false);
        }
        let (p, q) = (topo.vertex(edge.start())?, topo.vertex(edge.end())?);
        ways.push((q.point() - p.point()).normalize()?);
    }
    Ok(ways[0].cross(ways[1]).length() < 1e-6)
}

/// `rounded`, the part `solid` with some of its edges rounded, less each of
/// `tools` (an edge and what its round takes off). `None` where a cut fails,
/// takes nothing off, breaks into a bore or a cavity, or leaves a result that
/// is not whole.
fn cut_away(
    topo: &mut Topology,
    solid: SolidId,
    rounded: SolidId,
    tools: &[(EdgeId, SolidId)],
    radius: f64,
) -> Result<Option<SolidId>, OperationsError> {
    let mut result = rounded;
    let deflection = 1e-3 * radius;
    let mut left = crate::measure::solid_volume(topo, result, deflection)?;
    for &(edge, tool) in tools {
        let held = crate::measure::solid_volume(topo, tool, deflection)?;
        match crate::boolean::boolean_with_options(
            topo,
            crate::boolean::BooleanOp::Cut,
            result,
            tool,
            crate::boolean::BooleanOptions {
                mesh_fallback: false,
                ..crate::boolean::BooleanOptions::default()
            },
        ) {
            Ok(cut) => result = cut,
            Err(e) => {
                log::debug!("fillet cutting refused edges: {edge:?}'s cut failed: {e}");
                return Ok(None);
            }
        }
        let after = crate::measure::solid_volume(topo, result, deflection)?;
        let removed = left - after;
        if removed <= 1e-3 * held || removed > held * (1.0 + 1e-3) {
            log::debug!("fillet cutting refused edges: {edge:?} took off {removed} of {held}");
            return Ok(None);
        }
        left = after;
    }
    if !crate::validate::validate_solid(topo, result)?.is_valid() {
        log::debug!("fillet cutting refused edges: the result is not valid");
        return Ok(None);
    }
    for &(edge, tool) in tools {
        if breaks_into(topo, solid, edge, tool, result)? {
            log::debug!("fillet cutting refused edges: {edge:?}'s cut breaks into another face");
            return Ok(None);
        }
        if crate::fillet_rim_ring::arc_grooves(topo, solid, edge, radius, result)? {
            log::debug!("fillet cutting refused edges: {edge:?} cuts under what stands beside it");
            return Ok(None);
        }
    }
    let pieces = crate::compound_ops::solid_pieces(topo, result)?.len();
    if pieces > 1 && pieces > crate::compound_ops::solid_pieces(topo, solid)?.len() {
        log::debug!("fillet cutting refused edges: the cuts part the solid");
        return Ok(None);
    }
    Ok(Some(result))
}

/// Whether the cut of `edge` of `solid` by `tool` meets, in `result`, a face
/// of the part that does not stand beside the edge: a bore or a cavity in the
/// round's way, which it would open. Beside the edge are its two faces, those
/// at its ends, and those round its two faces' outlines (round a straight
/// edge's faces' holes too: its prism already refuses one that runs down
/// into the part, and passes over a boss's foot).
fn breaks_into(
    topo: &Topology,
    solid: SolidId,
    edge: EdgeId,
    tool: SolidId,
    result: SolidId,
) -> Result<bool, OperationsError> {
    use brepkit_topology::explorer::{edge_to_face_map, face_vertices, solid_faces};
    let uses = edge_to_face_map(topo, solid)?;
    let picked = topo.edge(edge)?;
    let straight = matches!(picked.curve(), EdgeCurve::Line);
    let ends = [picked.start(), picked.end()];
    let mut beside: HashSet<FaceId> = HashSet::new();
    for &side in uses.get(&edge.index()).into_iter().flatten() {
        let face = topo.face(side)?;
        let holes = if straight { face.inner_wires() } else { &[] };
        for &wire in std::iter::once(&face.outer_wire()).chain(holes) {
            for oe in topo.wire(wire)?.edges() {
                beside.extend(uses.get(&oe.edge().index()).into_iter().flatten());
            }
        }
    }
    let faces = solid_faces(topo, solid)?;
    for &face in &faces {
        if face_vertices(topo, face)?.iter().any(|v| ends.contains(v)) {
            beside.insert(face);
        }
    }
    // The part's faces on a surface.
    let on = |surface: &FaceSurface| -> Result<Vec<FaceId>, OperationsError> {
        let mut found = Vec::new();
        for &face in &faces {
            if crate::cavities::same_surface(topo.face(face)?.surface(), surface) {
                found.push(face);
            }
        }
        Ok(found)
    };
    let mut cut = Vec::new();
    for face in solid_faces(topo, tool)? {
        let surface = topo.face(face)?.surface();
        if on(surface)?.is_empty() {
            cut.push(surface.clone());
        }
    }
    let uses = edge_to_face_map(topo, result)?;
    for face in solid_faces(topo, result)? {
        let data = topo.face(face)?;
        if !cut
            .iter()
            .any(|s| crate::cavities::same_surface(s, data.surface()))
        {
            continue;
        }
        for wire in std::iter::once(data.outer_wire()).chain(data.inner_wires().iter().copied()) {
            for oe in topo.wire(wire)?.edges() {
                for &next in uses.get(&oe.edge().index()).into_iter().flatten() {
                    let met = on(topo.face(next)?.surface())?;
                    if !met.is_empty() && met.iter().all(|f| !beside.contains(f)) {
                        return Ok(true);
                    }
                }
            }
        }
    }
    Ok(false)
}

/// The part one edge's round takes off, by its prism or its ring's sector.
/// `None` where it has neither, or meets two other rounds at a corner.
fn cut_tool(
    topo: &mut Topology,
    solid: SolidId,
    edge: EdgeId,
    radius: f64,
    picked: &[EdgeId],
    meeting: &HashMap<VertexId, usize>,
) -> Result<Option<SolidId>, OperationsError> {
    let ends = [topo.edge(edge)?.start(), topo.edge(edge)?.end()];
    if ends.iter().any(|v| meeting.get(v).is_some_and(|&n| n > 2)) {
        return Ok(None);
    }
    match crate::fillet_prism::edge_tool(topo, solid, edge, radius)? {
        Some(tool) => Ok(Some(tool)),
        None => match crate::fillet_rim_ring::arc_tool(topo, solid, edge, radius, picked)? {
            Some(tool) => Ok(Some(tool)),
            None => crate::fillet_arc_sector::sector_tool(topo, solid, edge, radius),
        },
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used)]

    use brepkit_topology::Topology;

    use super::*;
    use crate::primitives::make_box;

    /// A slab's top gone from the result: right where it is a strip used up
    /// by the rounds of two edges apart, but not where the rounds' edges meet
    /// at its corners.
    #[test]
    fn only_two_edges_apart_may_use_up_the_face_between_them() {
        let mut topo = Topology::new();
        let slab = make_box(&mut topo, 1.5, 10.0, 5.0).unwrap();
        let less = make_box(&mut topo, 1.5, 10.0, 4.0).unwrap();
        let top: Vec<EdgeId> = brepkit_topology::explorer::solid_edges(&topo, slab)
            .unwrap()
            .into_iter()
            .filter(|&e| {
                let edge = topo.edge(e).unwrap();
                [edge.start(), edge.end()]
                    .iter()
                    .all(|&v| topo.vertex(v).unwrap().point().z() > 4.5)
            })
            .collect();
        let meet = |a: EdgeId, b: EdgeId| {
            let (a, b) = (topo.edge(a).unwrap(), topo.edge(b).unwrap());
            [b.start(), b.end()]
                .iter()
                .any(|end| [a.start(), a.end()].contains(end))
        };
        let first = top[0];
        let far = *top[1..].iter().find(|&&e| !meet(first, e)).unwrap();
        let beside = *top[1..].iter().find(|&&e| meet(first, e)).unwrap();
        assert!(
            shared_faces_lost(&topo, slab, &[first, far], less)
                .unwrap()
                .is_empty()
        );
        assert!(
            !shared_faces_lost(&topo, slab, &[first, beside], less)
                .unwrap()
                .is_empty()
        );
        assert!(
            !shared_faces_lost(&topo, slab, &top, less)
                .unwrap()
                .is_empty()
        );
        assert!(
            shared_faces_lost(&topo, slab, &top, slab)
                .unwrap()
                .is_empty()
        );
    }
}
