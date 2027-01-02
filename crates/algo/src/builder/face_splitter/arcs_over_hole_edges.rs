//! Arcs that join corners of a plane face's hole, one at least of them the two
//! ends of one straight side.
//!
//! A square post stands on a face, and a round one of its corners' radius is
//! fused on round it: on the face, whose hole is the post's square, each arc
//! of the circle runs from one corner to the next, or past a corner that lies
//! a little inside the circle. The arrangement of a holed face reads its
//! regions by chords, where an arc and the one side it spans are one line, so
//! it is split here instead: the sides and the arc bound a piece of their own,
//! and the hole takes the arc in the sides' place.

use brepkit_math::vec::Point3;
use brepkit_topology::edge::EdgeCurve;
use brepkit_topology::face::{FaceId, FaceSurface};

use super::super::plane_frame::PlaneFrame;
use super::super::split_types::{OrientedPCurveEdge, SectionEdge, SplitSubFace};
use super::containment::exact_hole;
use super::edge_splitting::{SectionSpan, section_meeting_points};
use crate::ds::Rank;

/// The plane face the arcs lie on.
pub(super) struct HoledFace<'a> {
    /// The face's plane.
    pub(super) surface: &'a FaceSurface,
    /// Its frame.
    pub(super) frame: &'a PlaneFrame,
    /// Points of its wires, for fitting pcurves.
    pub(super) wire_pts: &'a [Point3],
    /// Its outline.
    pub(super) outline: &'a [OrientedPCurveEdge],
    /// Its holes, each wound against the outline.
    pub(super) holes: &'a [&'a [OrientedPCurveEdge]],
    /// Whether the face is turned against its plane.
    pub(super) reversed: bool,
    /// The face.
    pub(super) id: FaceId,
    /// The solid it comes from.
    pub(super) rank: Rank,
}

/// The pieces `sections` cut `face` into, where they are arcs that run through
/// the face, singly or joined end to end, from one corner of a hole to
/// another, one run at least from end to end of a straight side.
///
/// `None` where a section is anything else, two runs span the same edge, or an
/// arc meets another edge away from its own ends or runs round another hole.
pub(super) fn split_off_segments(
    face: &HoledFace<'_>,
    sections: &[SectionEdge],
    tol: f64,
) -> Option<Vec<SplitSubFace>> {
    if sections.is_empty() || face.holes.is_empty() {
        return None;
    }
    let near = |a: Point3, b: Point3| (a - b).length() <= tol * 10.0;
    if !sections.iter().all(|s| {
        matches!(s.curve_3d, EdgeCurve::Circle(_) | EdgeCurve::Ellipse(_)) && !near(s.start, s.end)
    }) {
        return None;
    }

    // The arcs run through the face, clear of its edges and of each other.
    let mut region = exact_hole(face.outline, face.frame)?;
    for hole in face.holes {
        region.extend(exact_hole(hole, face.frame)?);
    }
    let along = |s: &SectionEdge, part: f64| {
        let (t0, t1) = s.curve_3d.domain_with_endpoints(s.start, s.end);
        s.curve_3d
            .evaluate_with_endpoints(t0 + (t1 - t0) * part, s.start, s.end)
    };
    let in_face = |p: Point3| {
        brepkit_math::region2d::point_in_region(&region, face.frame.project(p), tol) == Some(true)
    };
    if !sections.iter().all(|s| in_face(along(s, 0.5))) {
        return None;
    }
    let edges = || {
        face.outline
            .iter()
            .chain(face.holes.iter().copied().flatten())
    };
    let spans: Vec<SectionSpan<'_>> = sections
        .iter()
        .map(|s| SectionSpan {
            curve: &s.curve_3d,
            start: s.start,
            end: s.end,
        })
        .chain(edges().map(|e| {
            let (start, end) = if e.forward {
                (e.start_3d, e.end_3d)
            } else {
                (e.end_3d, e.start_3d)
            };
            SectionSpan {
                curve: &e.curve_3d,
                start,
                end,
            }
        }))
        .collect();
    if !section_meeting_points(&spans, tol).is_ok_and(|m| m.is_empty()) {
        return None;
    }

    // What takes each hole edge's place: itself, or a run of arcs for the first
    // of the edges it spans and nothing for the rest.
    let mut holes: Vec<Vec<Vec<OrientedPCurveEdge>>> = face
        .holes
        .iter()
        .map(|h| h.iter().map(|e| vec![e.clone()]).collect())
        .collect();
    let mut taken: Vec<Vec<bool>> = face.holes.iter().map(|h| vec![false; h.len()]).collect();
    let mut over_a_side = false;
    let mut segments = Vec::with_capacity(sections.len());
    for chain in chains(face.holes, sections, &near)? {
        // The run of arcs both ways along.
        let mut ahead = Vec::with_capacity(chain.len());
        let mut back = Vec::with_capacity(chain.len());
        for &(i, forward) in &chain {
            let [with, against] = super::curved_section_pair(
                &sections[i],
                face.frame,
                face.surface,
                face.wire_pts,
                super::WEAVE_SECTION_SRC_BASE + i,
            );
            let (one, other) = if forward {
                (with, against)
            } else {
                (against, with)
            };
            ahead.push(one);
            back.push(other);
        }
        back.reverse();
        let (start, end) = (ahead[0].start_3d, back[0].start_3d);
        // The edges from one end of the run to the other as the hole goes,
        // from either end: the face lies on the side of them its outline has
        // it, so the segment keeps them and closes on the arcs.
        let ways = [
            (start, end, ahead.clone(), back.clone()),
            (end, start, back, ahead),
        ];
        let found = ways.into_iter().find_map(|(from, to, arcs, closing)| {
            let (hi, run) = face
                .holes
                .iter()
                .enumerate()
                .find_map(|(hi, hole)| Some((hi, run_between(hole, from, to, &near)?)))?;
            let hole = face.holes[hi];
            let mut outline: Vec<OrientedPCurveEdge> =
                run.iter().map(|&k| hole[k].clone()).collect();
            outline.extend(closing);
            let own = exact_hole(&outline, face.frame)?;
            let inside = |p: Point3| {
                brepkit_math::region2d::point_in_region(&own, face.frame.project(p), tol)
            };
            // Another edge inside the segment, or on its arc, is of a hole the
            // arc runs round, an edge it touches, or the rest of this hole,
            // where these are the edges on its far side.
            let clear = |e: &OrientedPCurveEdge| {
                let (a, b) = if e.forward {
                    (e.start_3d, e.end_3d)
                } else {
                    (e.end_3d, e.start_3d)
                };
                let (t0, t1) = e.curve_3d.domain_with_endpoints(a, b);
                let mid = e.curve_3d.evaluate_with_endpoints(0.5 * (t0 + t1), a, b);
                let at_end = near(e.start_3d, from) || near(e.start_3d, to);
                (at_end || inside(e.start_3d) == Some(false)) && inside(mid) == Some(false)
            };
            let others = face
                .holes
                .iter()
                .enumerate()
                .flat_map(|(h, hole)| hole.iter().enumerate().map(move |(k, e)| (h, k, e)))
                .filter(|&(h, k, _)| h != hi || !run.contains(&k))
                .map(|(_, _, e)| e);
            if !face.outline.iter().chain(others).all(clear) {
                return None;
            }
            // A point of the segment, off its arc towards its chord.
            let chord = from + (to - from) * 0.5;
            let within = [0.5, 0.25, 0.1, 0.03, 0.01].iter().find_map(|&step| {
                let parts = chain
                    .iter()
                    .flat_map(|&(i, _)| [0.5, 0.25, 0.75].map(|part| along(&sections[i], part)));
                parts
                    .map(|m| m + (chord - m) * step)
                    .find(|&p| inside(p) == Some(true))
            })?;
            Some((hi, run, arcs, outline, within))
        });
        let (hi, run, arcs, outline, within) = found?;
        if run
            .iter()
            .any(|&k| std::mem::replace(&mut taken[hi][k], true))
        {
            return None;
        }
        over_a_side |= run.len() == 1 && matches!(face.holes[hi][run[0]].curve_3d, EdgeCurve::Line);
        for &k in &run {
            holes[hi][k].clear();
        }
        holes[hi][run[0]] = arcs;
        segments.push(SplitSubFace {
            surface: face.surface.clone(),
            outer_wire: outline,
            inner_wires: Vec::new(),
            reversed: face.reversed,
            parent: face.id,
            rank: face.rank,
            precomputed_interior: Some(within),
        });
    }
    if !over_a_side {
        return None;
    }
    let mut pieces = vec![SplitSubFace {
        surface: face.surface.clone(),
        outer_wire: face.outline.to_vec(),
        inner_wires: holes
            .into_iter()
            .map(|h| h.into_iter().flatten().collect())
            .collect(),
        reversed: face.reversed,
        parent: face.id,
        rank: face.rank,
        precomputed_interior: None,
    }];
    pieces.extend(segments);
    Some(pieces)
}

/// The edges of `hole` from `from` to `to`, in the order it runs.
fn run_between(
    hole: &[OrientedPCurveEdge],
    from: Point3,
    to: Point3,
    near: &impl Fn(Point3, Point3) -> bool,
) -> Option<Vec<usize>> {
    let n = hole.len();
    let first = hole.iter().position(|e| near(e.start_3d, from))?;
    let run: Vec<usize> = (0..n).map(|k| (first + k) % n).collect();
    let last = run.iter().position(|&k| near(hole[k].end_3d, to))?;
    (last + 1 < n).then(|| run[..=last].to_vec())
}

/// `sections` joined end to end into runs from one corner of a hole to another,
/// each with whether it is run forwards. `None` where one is in no such run.
fn chains(
    holes: &[&[OrientedPCurveEdge]],
    sections: &[SectionEdge],
    near: &impl Fn(Point3, Point3) -> bool,
) -> Option<Vec<Vec<(usize, bool)>>> {
    let corner = |p: Point3| holes.iter().any(|h| h.iter().any(|e| near(e.start_3d, p)));
    let mut left: Vec<usize> = (0..sections.len()).collect();
    let mut runs = Vec::new();
    while !left.is_empty() {
        let mut run = Vec::new();
        let mut at: Option<Point3> = None;
        loop {
            // The next arc from the end reached, or a first one from a corner.
            let starts = |p: Point3| at.map_or_else(|| corner(p), |q| near(p, q));
            let (k, forward) = left.iter().enumerate().find_map(|(k, &i)| {
                let s = &sections[i];
                if starts(s.start) {
                    Some((k, true))
                } else {
                    starts(s.end).then_some((k, false))
                }
            })?;
            let i = left.swap_remove(k);
            run.push((i, forward));
            let end = if forward {
                sections[i].end
            } else {
                sections[i].start
            };
            if corner(end) {
                break;
            }
            at = Some(end);
        }
        runs.push(run);
    }
    Some(runs)
}
