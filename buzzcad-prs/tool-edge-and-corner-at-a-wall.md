## What was wrong

Two cuts beside a B-spline wall fell back to a mesh. They change the same code, so they are in one PR.

**A tool's corner at an edge held off its faces.** A file may store an edge a little off the faces it bounds and record the distance as the edge's tolerance. When a tool's corner met the wall at such an edge, the section ended at the vertex the edge is split at, which is off the section's own curve. The pieces then did not close.

**A tool's ridge that comes out just past the corner.** The ridge leaves a short run in the plane face beside the wall. That run was left out, because the face's outline was read on sample chords, and the run was shorter than their sag.

## The change

- A section that ends at a vertex off its curve is held to that vertex, and the result's edges take the gap there as their tolerance.
- A tool edge that runs beside a loose edge, within that edge's tolerance, no longer splits the face. A section is not split at its own end.
- The edge/face phase reads a plane face's outline on its own curves, and a run ends only at a cut on the outline.

## Tests

- `tool_corner_on_a_loose_edge.rs` cuts an arch out of a slab with a B-spline top. The arch's corner stands on an edge of the slab stored `1e-3` loose.
- `tool_ridge_out_through_a_wall.rs` cuts the same arch set a little lower, so its ridge leaves through the wall just past the corner.

Both compare the volume with its known value and check the face count and that the mesh is closed, as built, turned and mirrored. All of them fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
