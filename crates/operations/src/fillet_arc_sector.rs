//! A round of a circle's arc between a plane and a wall coaxial with it, cut
//! as the sector its section sweeps.
//!
//! Where a plane cap meets a cylinder or a cone square to it, on either side
//! of the wall (a post's rim, the mouth of a bore cut into a part's side),
//! the ball rolls round the wall's axis and the round is a torus. In a
//! half-plane through the axis the material is the wedge between the cap and
//! the wall's generator; the round takes off the region between the wedge's
//! corner, the ball's two contacts and its arc. That region turned about the
//! axis is cut away, stopped at each end on the plane face the arc ends on.
//!
//! The walking engine makes the same round. It is cut where rounds of two
//! edges meet at a sharp corner between walls of different lean, whose
//! contacts come to the corner's edge at different depths: cut one from the
//! other, they meet along their intersection. `fillet_rim_ring` cuts the
//! arcs of an upright post in the same way.

use std::f64::consts::PI;

use brepkit_math::curves::Circle3D;
use brepkit_math::madd::Madd;
use brepkit_math::vec::{Point3, Vec3};
use brepkit_topology::Topology;
use brepkit_topology::edge::{Edge, EdgeCurve, EdgeId};
use brepkit_topology::face::{FaceId, FaceSurface};
use brepkit_topology::solid::SolidId;
use brepkit_topology::vertex::{Vertex, VertexId};
use brepkit_topology::wire::{OrientedEdge, Wire};

use crate::OperationsError;

/// How far parallel two unit directions must be, as `1 - |a . b|`.
const PARALLEL_TOL: f64 = 1e-9;

/// The arc and its round, in half-planes through the wall's axis: a point is
/// its distance from the axis and its depth under the cap.
struct Sector {
    centre: Point3,
    /// Into the material, square to the cap.
    into: Vec3,
    /// From the axis to the arc's start.
    radial: Vec3,
    /// The axis the arc turns about by a positive angle, and that angle.
    axis: Vec3,
    span: f64,
    cap: FaceId,
    wall: FaceId,
    corner: (f64, f64),
    on_cap: (f64, f64),
    on_wall: (f64, f64),
    ball: (f64, f64),
}

impl Sector {
    fn at(&self, angle: f64, (rho, depth): (f64, f64)) -> Point3 {
        let out = self.radial * angle.cos() + self.axis.cross(self.radial) * angle.sin();
        self.centre + out * rho + self.into * depth
    }

    /// Points round the section's outline.
    fn outline(&self, radius: f64) -> Vec<(f64, f64)> {
        const STEPS: u32 = 8;
        let from = |p: (f64, f64)| (p.1 - self.ball.1).atan2(p.0 - self.ball.0);
        let (a, b) = (from(self.on_cap), from(self.on_wall));
        let turn = (b - a + PI).rem_euclid(2.0 * PI) - PI;
        let mut points = vec![self.corner];
        for k in 0..=STEPS {
            let angle = a + turn * f64::from(k) / f64::from(STEPS);
            points.push((
                radius.madd(angle.cos(), self.ball.0),
                radius.madd(angle.sin(), self.ball.1),
            ));
        }
        points
    }
}

/// The outward normal of `face` at the foot of `p` on its surface.
fn outward(topo: &Topology, face: FaceId, p: Point3) -> Result<Option<Vec3>, OperationsError> {
    let data = topo.face(face)?;
    let normal = match data.surface() {
        FaceSurface::Plane { normal, .. } => *normal,
        curved => {
            let Some((u, v)) = curved.project_point(p) else {
                return Ok(None);
            };
            curved.normal(u, v)
        }
    };
    Ok(Some(if data.is_reversed() { -normal } else { normal }))
}

/// `edge` as a convex arc between a plane cap and a coaxial wall square to
/// it, and its round at `radius`, or `None`.
fn sector(
    topo: &Topology,
    solid: SolidId,
    edge_id: EdgeId,
    radius: f64,
) -> Result<Option<Sector>, OperationsError> {
    let edge = topo.edge(edge_id)?;
    let EdgeCurve::Circle(circle) = edge.curve() else {
        return Ok(None);
    };
    if edge.start() == edge.end() {
        return Ok(None);
    }
    let start = topo.vertex(edge.start())?.point();
    let end = topo.vertex(edge.end())?.point();
    let (t0, t1) = edge.curve().domain_with_endpoints(start, end);
    let middle = edge
        .curve()
        .evaluate_with_endpoints(0.5 * (t0 + t1), start, end);
    let (centre, rim) = (circle.center(), circle.radius());
    let reach = 1e-7_f64.max(edge.tolerance().unwrap_or(0.0));
    let uses = brepkit_topology::explorer::edge_to_face_map(topo, solid)?;
    let Some(&[f1, f2]) = uses.get(&edge_id.index()).map(|f| &f[..]) else {
        return Ok(None);
    };
    let flat = |f: FaceId| topo.face(f).is_ok_and(|face| face.surface().is_planar());
    let (cap, wall) = match (flat(f1), flat(f2)) {
        (true, false) => (f1, f2),
        (false, true) => (f2, f1),
        _ => return Ok(None),
    };
    let (Some(cap_out), Some(wall_out)) =
        (outward(topo, cap, middle)?, outward(topo, wall, middle)?)
    else {
        return Ok(None);
    };
    let into = -cap_out;
    if 1.0 - circle.normal().dot(into).abs() > PARALLEL_TOL {
        return Ok(None);
    }
    // The wall's generator from the rim into the material's depth.
    let off_axis = |on: Point3, axis: Vec3| {
        let off = centre - on;
        (off - axis * off.dot(axis)).length()
    };
    let generator = match topo.face(wall)?.surface() {
        FaceSurface::Cylinder(c) => {
            if 1.0 - c.axis().dot(into).abs() > PARALLEL_TOL
                || off_axis(c.origin(), c.axis()) > reach
                || (c.radius() - rim).abs() > reach
            {
                return Ok(None);
            }
            (0.0, 1.0)
        }
        FaceSurface::Cone(c) => {
            if 1.0 - c.axis().dot(into).abs() > PARALLEL_TOL || off_axis(c.apex(), c.axis()) > reach
            {
                return Ok(None);
            }
            let apex = (c.apex() - centre).dot(into);
            let length = rim.hypot(apex);
            // Towards an apex below the cap the wall closes in.
            (-apex.signum() * rim / length, apex.abs() / length)
        }
        _ => return Ok(None),
    };
    let Ok(radial) = (start - centre).normalize() else {
        return Ok(None);
    };
    let Ok(at_middle) = (middle - centre).normalize() else {
        return Ok(None);
    };
    // The cap lies on the wall's material side.
    let side = -wall_out.dot(at_middle).signum();
    // A wedge under half a turn, its corner convex.
    let across = (side * generator.0).clamp(-1.0, 1.0).acos();
    let wall_ray = at_middle * generator.0 + into * generator.1;
    if generator.1 <= 1e-6 || wall_out.dot(wall_ray).abs() > 1e-6 || across <= 1e-3 {
        return Ok(None);
    }
    let reached = radius / (0.5 * across).tan();
    let on_cap = (side.madd(reached, rim), 0.0);
    let on_wall = (generator.0.madd(reached, rim), generator.1 * reached);
    // Clear of the axis, the ball turning round it without meeting itself.
    if on_cap.0 <= 1e-3 * radius || on_wall.0 <= 1e-3 * radius {
        return Ok(None);
    }
    let turns = (start - centre).cross(middle - centre).dot(circle.normal());
    Ok(Some(Sector {
        centre,
        into,
        radial,
        axis: if turns >= 0.0 {
            circle.normal()
        } else {
            -circle.normal()
        },
        span: (t1 - t0).abs(),
        cap,
        wall,
        corner: (rim, 0.0),
        on_cap,
        on_wall,
        ball: (on_cap.0, radius),
    }))
}

/// The plane face the arc ends on at `vertex`, `angle` round it: its outward
/// normal, and how far the section turns on past the arc's end to clear it.
/// `None` where no one plane face ends it.
fn end_plane(
    topo: &Topology,
    solid: SolidId,
    sector: &Sector,
    radius: f64,
    vertex: VertexId,
    (angle, sign): (f64, f64),
) -> Result<Option<(Vec3, f64)>, OperationsError> {
    const STEPS: u32 = 256;
    let p = topo.vertex(vertex)?.point();
    let out = (sector.at(angle + sign * 1e-3, sector.corner) - sector.at(angle, sector.corner))
        .normalize()?;
    let mut found = None;
    for face in brepkit_topology::explorer::solid_faces(topo, solid)? {
        if face == sector.cap
            || face == sector.wall
            || !brepkit_topology::explorer::face_vertices(topo, face)?.contains(&vertex)
        {
            continue;
        }
        let Some(n) = outward(topo, face, p)? else {
            return Ok(None);
        };
        if n.dot(out) <= 0.1 {
            continue;
        }
        if !topo.face(face)?.surface().is_planar() || found.replace(n).is_some() {
            return Ok(None);
        }
    }
    let Some(n) = found else {
        return Ok(None);
    };
    let off = |angle: f64, q: (f64, f64)| (sector.at(angle, q) - p).dot(n);
    // The rest of the arc stays on the face's material side.
    let tol = 1e-6 * sector.corner.0.max(1.0);
    let step = sector.span / f64::from(STEPS);
    if (0..=STEPS).any(|k| off(step * f64::from(k), sector.corner) > tol) {
        return Ok(None);
    }
    let outline = sector.outline(radius);
    let step = 0.5 * PI / f64::from(STEPS);
    for k in 0..STEPS {
        let past = step * f64::from(k);
        if outline
            .iter()
            .all(|&q| off(angle + sign * past, q) > 0.01 * radius)
        {
            return Ok(Some((n, past)));
        }
    }
    Ok(None)
}

/// The section as a face, `angle` round the axis from the arc's start.
fn section_face(
    topo: &mut Topology,
    sector: &Sector,
    radius: f64,
    angle: f64,
) -> Result<FaceId, OperationsError> {
    let points = [sector.corner, sector.on_wall, sector.on_cap].map(|q| sector.at(angle, q));
    let ball = sector.at(angle, sector.ball);
    let [corner, wall, cap] = points.map(|q| topo.add_vertex(Vertex::new(q, 1e-7)));
    let normal = (points[1] - ball).cross(points[2] - ball).normalize()?;
    let arc = Circle3D::new(ball, normal, radius)?;
    let edges = [
        (corner, wall, EdgeCurve::Line),
        (wall, cap, EdgeCurve::Circle(arc)),
        (cap, corner, EdgeCurve::Line),
    ]
    .map(|(a, b, curve)| OrientedEdge::new(topo.add_edge(Edge::new(a, b, curve)), true));
    let wire = topo.add_wire(Wire::new(edges.to_vec(), true)?);
    Ok(brepkit_topology::builder::make_planar_face_from_wire(
        topo, wire,
    )?)
}

/// What rounding `edge` of `solid` at `radius` cuts away, where it is a
/// convex arc between a plane cap and a cylinder or cone square to it, ending
/// on a plane face at each end. `None` for any other edge, or where the ball
/// under the arc's middle rests off its cap or its wall.
///
/// # Errors
///
/// Returns an error if a topology lookup fails.
pub fn sector_tool(
    topo: &mut Topology,
    solid: SolidId,
    edge: EdgeId,
    radius: f64,
) -> Result<Option<SolidId>, OperationsError> {
    if radius <= 0.0 {
        return Ok(None);
    }
    let Some(sector) = sector(topo, solid, edge, radius)? else {
        return Ok(None);
    };
    if sector.span > PI {
        return Ok(None);
    }
    for (point, face) in [(sector.on_cap, sector.cap), (sector.on_wall, sector.wall)] {
        let point = sector.at(0.5 * sector.span, point);
        if crate::distance::point_to_face(topo, point, face)?.distance > 1e-3 * radius {
            return Ok(None);
        }
    }
    let (start, end) = (topo.edge(edge)?.start(), topo.edge(edge)?.end());
    let ends = [(start, (0.0, -1.0)), (end, (sector.span, 1.0))];
    let mut stops = Vec::with_capacity(2);
    for (vertex, at) in ends {
        let Some((n, past)) = end_plane(topo, solid, &sector, radius, vertex, at)? else {
            return Ok(None);
        };
        stops.push((topo.vertex(vertex)?.point(), n, past));
    }
    let (before, after) = (stops[0].2, stops[1].2);
    let turn = sector.span + before + after;
    if turn > 1.9 * PI {
        return Ok(None);
    }
    let face = section_face(topo, &sector, radius, -before)?;
    let mut tool = crate::revolve::revolve(topo, face, sector.centre, sector.axis, turn)?;
    // The revolve writes its rims as splines. As the circles they are, the cut
    // reads its sections along them as the tool's own edges.
    brepkit_heal::custom::convert_to_elementary::convert_edges_to_elementary(
        topo,
        tool,
        &brepkit_math::tolerance::Tolerance::new(),
    )
    .map_err(|e| OperationsError::InvalidInput {
        reason: format!("reading the round's rims as circles failed: {e}"),
    })?;
    // Each end stopped on its face's plane, by a block past it.
    let widest = sector.corner.0.max(sector.on_cap.0).max(sector.on_wall.0);
    let size = 4.0f64.madd(radius + sector.on_wall.1, 2.0 * widest);
    for (p, n, _) in stops {
        let frame = brepkit_math::frame::Frame3::from_normal(p, n)?;
        let corners = [(1.0, 1.0), (-1.0, 1.0), (-1.0, -1.0), (1.0, -1.0)]
            .map(|(x, y)| p + frame.x * (x * size) + frame.y * (y * size));
        let wire = brepkit_topology::builder::make_polygon_wire(topo, &corners, 1e-7)?;
        let base = brepkit_topology::builder::make_planar_face_from_wire(topo, wire)?;
        let block = crate::extrude::extrude(topo, base, n, size)?;
        match crate::boolean::boolean_with_options(
            topo,
            crate::boolean::BooleanOp::Cut,
            tool,
            block,
            crate::boolean::BooleanOptions {
                mesh_fallback: false,
                ..crate::boolean::BooleanOptions::default()
            },
        ) {
            Ok(kept) => tool = kept,
            Err(e) => {
                log::debug!("fillet arc sector: stopping it on its end face failed: {e}");
                return Ok(None);
            }
        }
    }
    Ok(Some(tool))
}
