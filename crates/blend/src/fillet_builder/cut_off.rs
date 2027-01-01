//! Rounds wider than a face beside them, cut off at the faces beyond.
//!
//! Where a closed round is wider than one of its two faces, its contact
//! leaves that face over a convex crease. The round stays tangent to the
//! face's surface carried on past the crease, and ends sharply where it
//! meets the faces beyond, the narrow face going there. In places the face
//! may be wide enough, and the contact lies on it as usual.
//!
//! The band is walked with its contact let past the face. Its free side is
//! then followed along the edge, section by section: where the contact lies
//! on the narrow face it is the contact, and elsewhere the point where the
//! section's arc, run from the other face's contact, leaves the part through
//! a face beyond. It passes from face to face where an edge of the part
//! crosses the band. Each face is then left with the parts of its outline
//! that the round does not take off, joined by the pieces of that side.

use std::cell::Cell;
use std::collections::{HashMap, HashSet};

use brepkit_math::madd::Madd;
use brepkit_math::nurbs::curve::NurbsCurve;
use brepkit_math::nurbs::fitting::interpolate;
use brepkit_math::nurbs::projection::project_point_to_curve;
use brepkit_math::nurbs::surface::NurbsSurface;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_topology::Topology;
use brepkit_topology::edge::{Edge, EdgeCurve, EdgeId};
use brepkit_topology::face::{FaceId, FaceSurface};
use brepkit_topology::shell::Shell;
use brepkit_topology::solid::{Solid, SolidId};
use brepkit_topology::vertex::{Vertex, VertexId};
use brepkit_topology::wire::OrientedEdge;

use crate::BlendError;
use crate::fillet_plan::FilletPlan;
use crate::radius_law::RadiusLaw;
use crate::rim_roll_over::{
    Curve, add_face, along, arc, carry_pcurves, copy_face, edges_paired, flip, outward,
    outward_wires,
};
use crate::stripe::{Stripe, StripeResult};
use crate::walker::interpolate_blend_surface;

use super::tangent_hand_over;

/// How near two ends lie to be one.
const SAME: f64 = 1e-6;

/// Sections of each band a point's place along it is first looked for among.
const ALONG: u32 = 128;

/// Points of each edge of the part read for where it crosses the band.
const ON_EDGE: u32 = 128;

/// How far a followed side may lie off the one it is fitted to.
const FIT: f64 = 2e-7;

thread_local! {
    /// Whether contacts may run past their faces, on the faces' surfaces.
    static PAST_FACES: Cell<bool> = const { Cell::new(false) };
}

/// Whether a round is being walked whose contacts may leave their faces.
pub(super) fn past_faces() -> bool {
    PAST_FACES.with(Cell::get)
}

/// Runs `walk` with contacts let past their faces.
fn letting_past<T>(walk: impl FnOnce() -> T) -> T {
    struct Back(bool);
    impl Drop for Back {
        fn drop(&mut self) {
            PAST_FACES.with(|p| p.set(self.0));
        }
    }
    let _back = Back(PAST_FACES.with(|p| p.replace(true)));
    walk()
}

fn failure(why: &str) -> BlendError {
    BlendError::PlanningFailure {
        reason: format!("cutting a round off at the faces beyond: {why}"),
    }
}

/// One section of a band: the ball's centre and the contacts on the face
/// that holds the round (`held`) and on the narrow one (`free`).
#[derive(Clone, Copy)]
struct Section {
    centre: Point3,
    held: Point3,
    free: Point3,
}

impl Section {
    fn radius(&self) -> f64 {
        (self.held - self.centre).length()
    }

    /// How far `q` stands inside each end of the arc's wedge, along the
    /// section: below zero past the held contact, and past the free one.
    fn inside(&self, q: Point3) -> [f64; 2] {
        let (a, b) = (self.held - self.centre, self.free - self.centre);
        let n = a.cross(b);
        let (size, r) = (n.length(), self.radius());
        if size <= 0.0 || r <= 0.0 {
            return [-1.0; 2];
        }
        let d = q - self.centre;
        [
            a.cross(d).dot(n) / (size * r),
            d.cross(b).dot(n) / (size * r),
        ]
    }

    /// How far off the section's plane `q` lies, and on which side.
    fn off_plane(&self, q: Point3) -> f64 {
        let n = (self.held - self.centre).cross(self.free - self.centre);
        (q - self.centre).dot(n) / n.length().max(f64::MIN_POSITIVE)
    }

    /// Whether the round takes off `q`, a point of the part.
    fn takes(&self, q: Point3) -> bool {
        let r = self.radius();
        let cos =
            ((self.held - self.centre).dot(self.free - self.centre) / (r * r)).clamp(-1.0, 1.0);
        // The corner between the two tangent planes is as far out as the
        // edge, near enough, for walls that bend little over the round.
        let corner = r / (0.5 * (1.0 + cos)).sqrt().max(0.05);
        let d = (q - self.centre).length();
        d > r && d < 1.5 * corner && self.inside(q).iter().all(|&x| x > 0.0)
    }
}

/// One picked edge's band, run the way the chain does.
struct Run {
    /// The face that holds the round, and the narrow one.
    held: FaceId,
    free: FaceId,
    /// The band, and the surface its face is given.
    band: NurbsSurface,
    surface: FaceSurface,
    /// Whether the band runs across from the narrow face, and along against
    /// the chain.
    across: bool,
    back: bool,
    sections: Vec<Section>,
}

impl Run {
    /// The band's point `a` of the way from the held contact to the free
    /// one, `s` of the way along.
    fn at(&self, a: f64, s: f64) -> Point3 {
        let ((u0, u1), (v0, v1)) = (self.band.domain_u(), self.band.domain_v());
        let a = if self.across { 1.0 - a } else { a };
        let s = if self.back { 1.0 - s } else { s };
        self.band
            .evaluate((u1 - u0).madd(a, u0), (v1 - v0).madd(s, v0))
    }

    fn section(&self, s: f64) -> Section {
        let (held, free, top) = (self.at(0.0, s), self.at(1.0, s), self.at(0.5, s));
        // The circle through the three.
        let (a, b) = (held - top, free - top);
        let n = a.cross(b);
        let to = (n.cross(a) * b.dot(b) + b.cross(n) * a.dot(a)) * (0.5 / n.dot(n));
        Section {
            centre: top + to,
            held,
            free,
        }
    }

    /// The contact from `s0` to `s1`, run that way: the held one or the free.
    fn contact(&self, free: bool, s0: f64, s1: f64) -> Result<EdgeCurve, BlendError> {
        let last = self.band.control_points().len() - 1;
        let side = super::band_side(&self.band, if free == self.across { 0 } else { last })?;
        let (v0, v1) = side.domain();
        let (s0, s1) = if self.back {
            (1.0 - s1, 1.0 - s0)
        } else {
            (s0, s1)
        };
        let (lo, hi) = ((v1 - v0).madd(s0, v0), (v1 - v0).madd(s1, v0));
        let span = 1e-12 * (v1 - v0);
        let mut piece = side;
        if lo - v0 > span {
            piece = brepkit_math::nurbs::knot_ops::curve_split(&piece, lo)?.1;
        }
        if v1 - hi > span {
            piece = brepkit_math::nurbs::knot_ops::curve_split(&piece, hi)?.0;
        }
        let piece = EdgeCurve::NurbsCurve(piece);
        Ok(if self.back { piece.reversed()? } else { piece })
    }
}

/// A place along the chain: the run, and how far along it.
type Place = (usize, f64);

/// The chain of bands.
struct Chain {
    runs: Vec<Run>,
}

impl Chain {
    /// Where `q` lies along the chain, and the section there.
    fn place(&self, q: Point3) -> (Place, Section) {
        let mut best = (f64::INFINITY, 0, 0);
        for (i, run) in self.runs.iter().enumerate() {
            for (k, s) in run.sections.iter().enumerate() {
                let d = (q - s.centre).length();
                if d < best.0 {
                    best = (d, i, k);
                }
            }
        }
        let (_, i, k) = best;
        let step = 1.0 / f64::from(ALONG);
        let n = self.runs.len();
        #[allow(clippy::cast_precision_loss)]
        let s = k as f64 * step;
        // At an end of its run the nearest section may be the next run's.
        let mut spans = vec![(i, (s - step).max(0.0), (s + step).min(1.0))];
        if k == 0 {
            spans.push(((i + n - 1) % n, 1.0 - step, 1.0));
        }
        if s >= 1.0 {
            spans.push(((i + 1) % n, 0.0, step));
        }
        // Where the plane of the section holds `q`: how far off it `q` lies
        // changes sign there.
        let mut found = (f64::INFINITY, (i, s));
        for (i, mut lo, mut hi) in spans {
            let off = |s: f64| self.runs[i].section(s).off_plane(q);
            let side = off(lo) > 0.0;
            if (off(hi) > 0.0) != side {
                for _ in 0..50 {
                    let mid = f64::midpoint(lo, hi);
                    if (off(mid) > 0.0) == side {
                        lo = mid;
                    } else {
                        hi = mid;
                    }
                }
            }
            for s in [lo, hi] {
                let d = off(s).abs();
                if d < found.0 {
                    found = (d, (i, s));
                }
            }
        }
        let place = found.1;
        (place, self.runs[place.0].section(place.1))
    }

    /// Whether `q` is near enough to a band to ask more of it.
    fn near(&self, q: Point3) -> bool {
        self.runs.iter().any(|run| {
            run.sections
                .iter()
                .any(|s| (q - s.centre).length() < 25.0 * s.radius())
        })
    }

    fn takes(&self, q: Point3) -> bool {
        self.near(q) && self.place(q).1.takes(q)
    }
}

/// What an edge crosses: a contact (the held one, or the free) or the band.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Side {
    Held,
    Free,
    Band,
}

/// Where an edge of the part crosses the band's outline.
struct Node {
    place: Place,
    edge: EdgeId,
    along: f64,
    side: Side,
    vertex: VertexId,
}

/// One piece of a side of the band on one face.
struct Piece {
    face: FaceId,
    edge: EdgeId,
    from: VertexId,
    to: VertexId,
    run: usize,
    /// Whether it is the held side.
    held: bool,
    /// Its middle, and the section there.
    middle: Point3,
    section: Section,
    ahead: Vec3,
}

/// Rounds `edges`, one smooth closed chain of convex edges, at `radius`.
///
/// One of each edge's faces is narrower than the round and ends in a convex
/// crease, in places or all along. `None` where the edges are not that.
///
/// # Errors
///
/// Topology lookups.
pub fn round(
    topo: &mut Topology,
    solid: SolidId,
    edges: &[EdgeId],
    radius: f64,
) -> Result<Option<SolidId>, BlendError> {
    let stripes = match letting_past(|| stripes(topo, solid, edges, radius)) {
        Ok(stripes) => stripes,
        Err(BlendError::Topology(error)) => return Err(BlendError::Topology(error)),
        Err(error) => {
            log::debug!("{error}");
            return Ok(None);
        }
    };
    for held in 0..2 {
        let made = topo.transaction(|topo| {
            let chain = chain(&stripes, held)?;
            make(topo, solid, edges, &chain)
        });
        match made {
            Ok(made) => return Ok(Some(made)),
            Err(BlendError::Topology(error)) => return Err(BlendError::Topology(error)),
            Err(error) => log::debug!("{error}"),
        }
    }
    Ok(None)
}

fn stripes(
    topo: &Topology,
    solid: SolidId,
    edges: &[EdgeId],
    radius: f64,
) -> Result<Vec<StripeResult>, BlendError> {
    let plan = FilletPlan::build(
        topo,
        solid,
        &[(edges.to_vec(), RadiusLaw::Constant(radius))],
    )?;
    let adjacency = topo.build_adjacency(solid)?;
    let mut stripes: Vec<StripeResult> = Vec::with_capacity(plan.contours.len());
    for contour in &plan.contours {
        if contour.edges.len() != 1 {
            return Err(failure("a contour of more than one edge"));
        }
        stripes.push(super::compute_stripe_for_contour(
            topo, &adjacency, contour,
        )?);
    }
    tangent_hand_over::hand_over_at_tangent_walls(topo, &plan, &mut stripes, 0.0)?;
    for sr in &mut stripes {
        if sr.stripe.spine.is_closed() {
            let vertex = topo.edge(sr.stripe.spine_edges()[0])?.start();
            crate::builder_utils::close_on_seam(topo, vertex, &mut sr.stripe)?;
        }
    }
    Ok(stripes)
}

/// The stripes end to end, the first one's `held` side the one that holds
/// the round.
fn chain(stripes: &[StripeResult], held: usize) -> Result<Chain, BlendError> {
    let run = |stripe: &Stripe, across: bool, back: bool| -> Result<Run, BlendError> {
        let band = match &stripe.surface {
            FaceSurface::Nurbs(band) => band.clone(),
            FaceSurface::Cylinder(_) => interpolate_blend_surface(&stripe.sections)?,
            _ => return Err(failure("a round that is neither walked nor straight")),
        };
        let faces = if across {
            [stripe.face2, stripe.face1]
        } else {
            [stripe.face1, stripe.face2]
        };
        let mut run = Run {
            held: faces[0],
            free: faces[1],
            band,
            surface: stripe.surface.clone(),
            across,
            back,
            sections: Vec::new(),
        };
        run.sections = (0..=ALONG)
            .map(|k| run.section(f64::from(k) / f64::from(ALONG)))
            .collect();
        Ok(run)
    };
    let meet = |a: &Section, b: &Section| {
        (a.held - b.held).length() < SAME && (a.free - b.free).length() < SAME
    };
    let first = stripes.first().ok_or_else(|| failure("no round"))?;
    let mut runs = vec![run(&first.stripe, held == 1, false)?];
    let mut left: Vec<&StripeResult> = stripes.iter().skip(1).collect();
    while !left.is_empty() {
        let end = runs[runs.len() - 1].section(1.0);
        let mut next = None;
        'left: for (k, sr) in left.iter().enumerate() {
            for (across, back) in [(false, false), (false, true), (true, false), (true, true)] {
                let run = run(&sr.stripe, across, back)?;
                if meet(&end, &run.section(0.0)) {
                    next = Some((k, run));
                    break 'left;
                }
            }
        }
        let (k, run) = next.ok_or_else(|| failure("rounds that do not run on smoothly"))?;
        left.remove(k);
        runs.push(run);
    }
    if !meet(&runs[runs.len() - 1].section(1.0), &runs[0].section(0.0)) {
        return Err(failure("a chain that does not close"));
    }
    Ok(Chain { runs })
}

/// How far `p` stands out of the part through `face`'s surface.
fn out_of(topo: &Topology, face: FaceId, p: Point3) -> Result<f64, BlendError> {
    let data = topo.face(face)?;
    if let FaceSurface::Plane { normal, d } = data.surface() {
        let h = normal.dot(p - Point3::new(0.0, 0.0, 0.0)) - d;
        return Ok(if data.is_reversed() { -h } else { h });
    }
    let (u, v) = data
        .surface()
        .project_point(p)
        .ok_or_else(|| failure("a point with no foot on a face"))?;
    let foot = data
        .surface()
        .evaluate(u, v)
        .ok_or_else(|| failure("a point with no foot on a face"))?;
    let n = data.surface().normal(u, v);
    let h = (p - foot).dot(n);
    Ok(if data.is_reversed() { -h } else { h })
}

/// How far across its arc the section at `s` leaves the part through
/// `face`'s surface, run from the held contact; `None` where it does not.
fn exit(topo: &Topology, face: FaceId, run: &Run, s: f64) -> Result<Option<f64>, BlendError> {
    const STEPS: u32 = 16;
    let f = |a: f64| out_of(topo, face, run.at(a, s));
    let mut lo = (0.0, f(0.0)?);
    if lo.1 > 0.0 {
        return Ok(None);
    }
    for k in 1..=STEPS {
        let a = f64::from(k) / f64::from(STEPS);
        let mut hi = (a, f(a)?);
        if hi.1 <= 0.0 {
            lo = hi;
            continue;
        }
        for turn in 0..80 {
            let a = if turn % 3 == 2 {
                f64::midpoint(lo.0, hi.0)
            } else {
                (hi.0 - lo.0).madd(-lo.1 / (hi.1 - lo.1), lo.0)
            };
            let h = f(a)?;
            if h <= 0.0 {
                lo = (a, h);
            } else {
                hi = (a, h);
            }
            if hi.0 - lo.0 < 1e-13 || h.abs() < 1e-12 {
                return Ok(Some(a));
            }
        }
        return Ok(Some(f64::midpoint(lo.0, hi.0)));
    }
    Ok(None)
}

/// Where `edge` crosses the band's outline.
fn crossings(
    topo: &mut Topology,
    chain: &Chain,
    edge: EdgeId,
    side: Side,
) -> Result<Vec<Node>, BlendError> {
    let curve = Curve::read(topo, edge)?;
    let at = |s: f64| curve.at(curve.param(s));
    let off = |q: Point3| -> (Place, f64) {
        let (place, section) = chain.place(q);
        let [held, free] = section.inside(q);
        let h = match side {
            Side::Held => held,
            Side::Free => free,
            Side::Band => (q - section.centre).length() - section.radius(),
        };
        (place, h)
    };
    let mut found = Vec::new();
    let mut last: Option<(f64, f64)> = None;
    for k in 0..=ON_EDGE {
        let s = f64::from(k) / f64::from(ON_EDGE);
        let q = at(s);
        if !chain.near(q) {
            last = None;
            continue;
        }
        let (_, h) = off(q);
        if let Some((s0, h0)) = last
            && (h0 > 0.0) != (h > 0.0)
        {
            let (mut lo, mut hi) = (s0, s);
            for _ in 0..60 {
                let mid = f64::midpoint(lo, hi);
                if (off(at(mid)).1 > 0.0) == (h0 > 0.0) {
                    lo = mid;
                } else {
                    hi = mid;
                }
            }
            let s = f64::midpoint(lo, hi);
            let q = at(s);
            let (place, _) = off(q);
            let section = chain.runs[place.0].section(place.1);
            let on = match side {
                Side::Held => (q - section.held).length() < 10.0 * SAME,
                Side::Free => (q - section.free).length() < 10.0 * SAME,
                Side::Band => {
                    ((q - section.centre).length() - section.radius()).abs() < 10.0 * SAME
                        && section.inside(q).iter().all(|&x| x > 0.0)
                }
            };
            if on {
                if !(1e-9..=1.0 - 1e-9).contains(&s) {
                    return Err(failure("a corner of the part on the round's side"));
                }
                let vertex = topo.add_vertex(Vertex::new(q, 1e-7));
                found.push(Node {
                    place,
                    edge,
                    along: s,
                    side,
                    vertex,
                });
            }
        }
        last = Some((s, h));
    }
    Ok(found)
}

/// The place as one number along the closed chain of `n` runs, one at a join
/// read as the start of the run after it.
fn measure((run, s): Place, n: usize) -> f64 {
    #[allow(clippy::cast_precision_loss)]
    let (at, n) = (run as f64 + s, n as f64);
    let near = at.round();
    let at = if (at - near).abs() < 1e-5 { near } else { at };
    if at >= n { at - n } else { at }
}

/// The side of the band on `face`, from `s0` to `s1` of `run`, through the
/// points where the sections leave the part by it.
fn follow(
    topo: &Topology,
    face: FaceId,
    run: &Run,
    (s0, s1): (f64, f64),
    (p0, p1): (Point3, Point3),
) -> Result<EdgeCurve, BlendError> {
    let point = |s: f64| -> Result<Point3, BlendError> {
        let a = exit(topo, face, run, s)?
            .ok_or_else(|| failure("a section that does not leave through its face"))?;
        Ok(run.at(a, s))
    };
    let mut count = 16_u32;
    loop {
        let mut points = vec![p0];
        for k in 1..count {
            points.push(point((s1 - s0).madd(f64::from(k) / f64::from(count), s0))?);
        }
        points.push(p1);
        let curve: NurbsCurve = interpolate(&points, 3)?;
        let mut worst = 0.0_f64;
        for k in 0..count {
            let p = point((s1 - s0).madd((f64::from(k) + 0.5) / f64::from(count), s0))?;
            worst = worst.max(project_point_to_curve(&curve, p, 1e-10)?.distance);
        }
        if worst <= FIT {
            return Ok(EdgeCurve::NurbsCurve(curve));
        }
        if count >= 512 {
            log::debug!("cut off: a side stays {worst:e} off its fit");
            return Err(failure("a side that cannot be followed closely"));
        }
        count *= 2;
    }
}

#[allow(clippy::too_many_lines)]
fn make(
    topo: &mut Topology,
    solid: SolidId,
    picked: &[EdgeId],
    chain: &Chain,
) -> Result<SolidId, BlendError> {
    let n = chain.runs.len();
    let input = topo.solid(solid)?.clone();
    let faces = topo.shell(input.outer_shell())?.faces().to_vec();
    let picked: HashSet<EdgeId> = picked.iter().copied().collect();
    let held: HashSet<FaceId> = chain.runs.iter().map(|r| r.held).collect();
    let free: HashSet<FaceId> = chain.runs.iter().map(|r| r.free).collect();
    if !held.is_disjoint(&free) {
        return Err(failure("a face on both sides of the round"));
    }
    // Every edge of the part: where it crosses the round's outline.
    let mut beside: HashMap<EdgeId, Vec<FaceId>> = HashMap::new();
    let mut order = Vec::new();
    for &face in &faces {
        for oe in outward_wires(topo, face, false)?.into_iter().flatten() {
            let list = beside.entry(oe.edge()).or_insert_with(|| {
                order.push(oe.edge());
                Vec::new()
            });
            if !list.contains(&face) {
                list.push(face);
            }
        }
    }
    let mut nodes: Vec<Node> = Vec::new();
    for &edge in &order {
        if picked.contains(&edge) {
            continue;
        }
        let on = &beside[&edge];
        let side = match (
            on.iter().any(|f| held.contains(f)),
            on.iter().any(|f| free.contains(f)),
        ) {
            (true, true) => return Err(failure("an edge between the round's two faces")),
            (true, false) => Side::Held,
            (false, true) => Side::Free,
            (false, false) => Side::Band,
        };
        nodes.extend(crossings(topo, chain, edge, side)?);
    }
    log::debug!("cut off: {} crossings", nodes.len());
    let mut pieces: Vec<Piece> = Vec::new();
    // The held side, a piece for each run, cut where the face's edges cross.
    let mut joins: Vec<[Option<(VertexId, Point3)>; 2]> = vec![[None; 2]; n];
    let ahead = |run: &Run, s: f64, held: bool| {
        let (a, b) = ((s - 1e-4).max(0.0), (s + 1e-4).min(1.0));
        let (a, b) = (run.section(a), run.section(b));
        if held {
            b.held - a.held
        } else {
            b.centre - a.centre
        }
    };
    for held in [true, false] {
        let mut stops: Vec<(f64, VertexId, Option<EdgeId>)> = nodes
            .iter()
            .filter(|node| (node.side == Side::Held) == held)
            .map(|node| (measure(node.place, n), node.vertex, Some(node.edge)))
            .collect();
        stops.sort_by(|a, b| a.0.total_cmp(&b.0));
        // A seam crossed at a join is one vertex.
        // The face each stretch from one crossing to the next lies on.
        let crossed: Vec<(f64, EdgeId)> = stops
            .iter()
            .filter_map(|&(at, _, e)| Some((at, e?)))
            .collect();
        let face_at = |topo: &Topology, at: f64| -> Result<FaceId, BlendError> {
            #[allow(clippy::cast_possible_truncation, clippy::cast_sign_loss)]
            let i = (at.floor() as usize).min(n - 1);
            #[allow(clippy::cast_precision_loss)]
            let s = at - i as f64;
            let run = &chain.runs[i];
            if held {
                return Ok(run.held);
            }
            let mut may: Vec<FaceId> = Vec::new();
            if crossed.is_empty() {
                for &face in &free {
                    for oe in outward_wires(topo, face, false)?.into_iter().flatten() {
                        may.extend(beside[&oe.edge()].iter().copied());
                    }
                }
                may.push(run.free);
            } else {
                let after = crossed.iter().position(|c| c.0 > at).unwrap_or(0);
                let before = (after + crossed.len() - 1) % crossed.len();
                let (a, b) = (&beside[&crossed[before].1], &beside[&crossed[after].1]);
                may.extend(a.iter().filter(|f| b.contains(f)));
            }
            may.retain(|f| !chain.runs.iter().any(|r| r.held == *f));
            may.sort_unstable_by_key(|f| f.index());
            may.dedup();
            let mut first: Option<(f64, FaceId)> = None;
            for &face in &may {
                if free.contains(&face) {
                    continue;
                }
                if let Some(a) = exit(topo, face, run, s)?
                    && first.is_none_or(|(b, _)| a < b)
                {
                    first = Some((a, face));
                }
            }
            match first {
                Some((_, face)) => Ok(face),
                None if may.contains(&run.free) => Ok(run.free),
                None => Err(failure("a stretch of the round on no one face")),
            }
        };
        // The joins are stops too.
        #[allow(clippy::cast_precision_loss)]
        for i in 0..n {
            let at = i as f64;
            if let Some(stop) = stops.iter().find(|s| (s.0 - at).abs() < 1e-9) {
                let p = topo.vertex(stop.1)?.point();
                joins[i][usize::from(!held)] = Some((stop.1, p));
                continue;
            }
            let p = if held {
                chain.runs[i].section(0.0).held
            } else {
                // The stretch the join lies in.
                let face = face_at(topo, at)?;
                if free.contains(&face) {
                    chain.runs[i].section(0.0).free
                } else {
                    let a = exit(topo, face, &chain.runs[i], 0.0)?
                        .ok_or_else(|| failure("a join that does not leave the part"))?;
                    chain.runs[i].at(a, 0.0)
                }
            };
            let v = topo.add_vertex(Vertex::new(p, 1e-7));
            joins[i][usize::from(!held)] = Some((v, p));
            stops.push((at, v, None));
        }
        stops.sort_by(|a, b| a.0.total_cmp(&b.0));
        for pair in stops.windows(2) {
            if (pair[0].0 - pair[1].0).abs() < 1e-9 {
                return Err(failure("two edges that cross the round at one place"));
            }
        }
        for k in 0..stops.len() {
            let (at0, from, _) = stops[k];
            let (at1, to) = stops.get(k + 1).map_or_else(
                #[allow(clippy::cast_precision_loss)]
                || (n as f64, stops[0].1),
                |next| (next.0, next.1),
            );
            #[allow(clippy::cast_possible_truncation, clippy::cast_sign_loss)]
            let i = (at0.floor() as usize).min(n - 1);
            #[allow(clippy::cast_precision_loss)]
            let (s0, s1) = (at0 - i as f64, at1 - i as f64);
            let run = &chain.runs[i];
            let middle_s = f64::midpoint(s0, s1);
            let face = face_at(topo, f64::midpoint(at0, at1))?;
            let (curve, middle) = if held || free.contains(&face) {
                let p = run.section(middle_s);
                (
                    run.contact(!held, s0, s1)?,
                    if held { p.held } else { p.free },
                )
            } else {
                let ends = (topo.vertex(from)?.point(), topo.vertex(to)?.point());
                let a = exit(topo, face, run, middle_s)?
                    .ok_or_else(|| failure("a section that does not leave through its face"))?;
                (
                    follow(topo, face, run, (s0, s1), ends)?,
                    run.at(a, middle_s),
                )
            };
            let edge = topo.add_edge(Edge::new(from, to, curve));
            pieces.push(Piece {
                face,
                edge,
                from,
                to,
                run: i,
                held,
                middle,
                section: run.section(middle_s),
                ahead: ahead(run, middle_s, held),
            });
        }
    }
    if !pieces.iter().any(|p| !p.held && !free.contains(&p.face)) {
        return Err(failure("a round no wider than its faces"));
    }

    let mut new_faces = Vec::new();
    // The bands.
    let mut arcs = Vec::with_capacity(n);
    for (run, ends) in chain.runs.iter().zip(&joins) {
        let [Some((v0, p0)), Some((v1, p1))] = *ends else {
            return Err(failure("a join with no end"));
        };
        let edge = topo.add_edge(Edge::new(v0, v1, arc(run.section(0.0).centre, p0, p1)?));
        arcs.push((edge, v0, v1));
    }
    for (i, run) in chain.runs.iter().enumerate() {
        let (start, end) = (arcs[i], arcs[(i + 1) % n]);
        let side = |held: bool| {
            pieces
                .iter()
                .filter(move |p| p.run == i && p.held == held)
                .map(|p| OrientedEdge::new(p.edge, true))
                .collect::<Vec<_>>()
        };
        let mut wire = side(true);
        wire.push(OrientedEdge::new(end.0, true));
        wire.extend(flip(&side(false)));
        wire.extend(along(topo, &[start.0], &[start.2])?);
        let section = run.section(0.5);
        let p = run.at(0.25, 0.5);
        let out = p - section.centre;
        let ccw = ahead(run, 0.5, true)
            .cross(section.free - section.held)
            .dot(out)
            > 0.0;
        let wire = if ccw { wire } else { flip(&wire) };
        new_faces.push(add_face(
            topo,
            run.surface.clone(),
            &[wire],
            (p, out),
            false,
        )?);
    }

    // The parts of each edge the round leaves.
    let mut parts: HashMap<EdgeId, Vec<Option<EdgeId>>> = HashMap::new();
    for &edge in &order {
        if picked.contains(&edge) {
            parts.insert(edge, vec![None]);
            continue;
        }
        let curve = Curve::read(topo, edge)?;
        let data = topo.edge(edge)?.clone();
        let mut stops: Vec<(f64, VertexId)> = nodes
            .iter()
            .filter(|node| node.edge == edge)
            .map(|node| (node.along, node.vertex))
            .collect();
        stops.sort_by(|a, b| a.0.total_cmp(&b.0));
        let whole = stops.is_empty();
        stops.insert(0, (0.0, data.start()));
        stops.push((1.0, data.end()));
        let mut made = Vec::new();
        for pair in stops.windows(2) {
            let taken = |f: f64| {
                chain.takes(curve.at(curve.param((pair[1].0 - pair[0].0).madd(f, pair[0].0))))
            };
            let middle = taken(0.5);
            if taken(0.25) != middle || taken(0.75) != middle {
                return Err(failure("an edge that crosses the round unseen"));
            }
            made.push(if middle {
                None
            } else if whole {
                Some(edge)
            } else {
                Some(topo.add_edge(Edge::with_tolerance(
                    pair[0].1,
                    pair[1].1,
                    curve.piece(pair[0].0, pair[1].0)?,
                    data.tolerance(),
                )))
            });
        }
        parts.insert(edge, made);
    }

    for &face in &faces {
        let mut on: Vec<(VertexId, VertexId, OrientedEdge, Point3)> = Vec::new();
        for piece in pieces.iter().filter(|p| p.face == face) {
            let out = outward(topo, face, piece.middle)?;
            // Away from what the round takes off: on a face it is tangent
            // to, on past the contact; on a face beyond, toward the ball.
            let kept = if piece.held {
                piece.section.held - piece.section.free
            } else if free.contains(&face) {
                piece.section.free - piece.section.held
            } else {
                piece.section.centre - piece.middle
            };
            let kept = kept - out * kept.dot(out);
            // With what stays on its left.
            if out.cross(piece.ahead).dot(kept) > 0.0 {
                on.push((
                    piece.from,
                    piece.to,
                    OrientedEdge::new(piece.edge, true),
                    piece.middle,
                ));
            } else {
                on.push((
                    piece.to,
                    piece.from,
                    OrientedEdge::new(piece.edge, false),
                    piece.middle,
                ));
            }
        }
        let loops = outward_wires(topo, face, false)?;
        let mut whole: Vec<Vec<OrientedEdge>> = Vec::new();
        let mut outline_whole = false;
        let mut runs: Vec<Vec<OrientedEdge>> = Vec::new();
        for (place, wire) in loops.iter().enumerate() {
            let mut items: Vec<Option<OrientedEdge>> = Vec::new();
            for oe in wire {
                let run = parts[&oe.edge()]
                    .iter()
                    .map(|p| p.map(|e| OrientedEdge::new(e, true)));
                if oe.is_forward() {
                    items.extend(run);
                } else {
                    items.extend(run.rev().map(|p| p.map(|oe| flip(&[oe])[0])));
                }
            }
            if items.iter().all(Option::is_some) {
                // Cut only where its parts are not one run: an edge crossed
                // at a seam is left in two kept pieces.
                let cut = items.len() != wire.len();
                if cut {
                    return Err(failure("an edge crossed but kept on both sides"));
                }
                outline_whole |= place == 0;
                whole.push(wire.clone());
                continue;
            }
            if items.iter().all(Option::is_none) {
                continue;
            }
            let gap = items.iter().position(Option::is_none).unwrap_or(0);
            items.rotate_left(gap);
            runs.extend(
                items
                    .split(Option::is_none)
                    .filter(|run| !run.is_empty())
                    .map(|run| run.iter().copied().flatten().collect()),
            );
        }
        if on.is_empty() && runs.is_empty() {
            if whole.len() == loops.len() {
                new_faces.push(copy_face(topo, face)?);
            } else if !whole.is_empty() {
                return Err(failure("a face with a hole taken off whole"));
            }
            continue;
        }
        let mut made: Vec<(Point3, Vec<OrientedEdge>)> = Vec::new();
        // Each loop takes pieces of the round's side and kept parts in turn.
        while let Some((begin, mut end, oe, middle)) = on.pop() {
            let mut wire = vec![oe];
            loop {
                // A kept part first: round a seam, the side of the round
                // comes back to where it began, and the seam goes on there.
                let mut next = None;
                for (k, run) in runs.iter().enumerate() {
                    if let Some(oe) = run.first()
                        && oe.oriented_start(topo.edge(oe.edge())?) == end
                    {
                        next = Some(k);
                    }
                }
                if let Some(k) = next {
                    let run = runs.swap_remove(k);
                    if let Some(oe) = run.last() {
                        end = oe.oriented_end(topo.edge(oe.edge())?);
                    }
                    wire.extend(run);
                }
                if end == begin {
                    break;
                }
                let k = on
                    .iter()
                    .position(|p| p.0 == end)
                    .ok_or_else(|| failure("a face the round's side does not meet"))?;
                let (_, to, oe, _) = on.swap_remove(k);
                wire.push(oe);
                end = to;
            }
            made.push((middle, wire));
        }
        if !runs.is_empty() {
            return Err(failure("a kept part of an outline that nothing closes"));
        }
        if made.len() > 1 && !whole.is_empty() {
            return Err(failure("a face left in pieces with holes in it"));
        }
        for (at, wire) in made {
            let mut loops = whole.clone();
            let place = if outline_whole { loops.len() } else { 0 };
            loops.insert(place, wire);
            let surface = topo.face(face)?.surface().clone();
            let out = outward(topo, face, at)?;
            let new = add_face(topo, surface, &loops, (at, out), false)?;
            carry_pcurves(topo, face, new)?;
            new_faces.push(new);
        }
    }
    let outer = topo.add_shell(Shell::new(new_faces)?);
    let inner = crate::builder_utils::copy_shells(topo, input.inner_shells())?;
    let result = topo.add_solid(Solid::new(outer, inner));
    if !edges_paired(topo, result)? {
        return Err(failure("the shell does not close round the round"));
    }
    Ok(result)
}
