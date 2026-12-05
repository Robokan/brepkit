## What

A rod standing in a slot of a part, cut by the part, fell back to a mesh, although the rod only touches the part.

Beside the rod, the part's side wall is one B-spline face. The face is extruded along the rod's axis over both plates' height, and trimmed away where the slot opens between the plates. The rod fills the slot's height, and its wall crosses the wall's surface where the surface runs on through the open slot.

Phase FF's exact rulings of a cylinder against an extruded wall (`extrusion_rulings`) bound each line by the extrusion's height and the cylinder face's span, not by the wall face's trim. So the two rulings through the slot were kept as sections. They split the rod's wall, and split the wall's surface into a strip inside the rod. The strip was kept in the result with six free edges, and the cut fell back to a mesh.

## How

A straight section against a cylinder or cone already drops a line that misses a plane partner's outline (`line_misses_plane_face`). `line_off_nurbs_face` does the same for a B-spline partner. It reads the line at seven interior points, against the face's wires drawn in the surface's (u, v), and drops the line where every point lies outside them.

- **Closed surfaces.** A surface closed round `u` is read about each point's own `u`. Each wire's samples are moved by whole periods to within half a period of the point. A step that then jumps across that window, at a seam crossing half a period away, is left out.
- **Inside or outside.** A point is inside where a ray from it along `+v` crosses the wires an odd number of times.
- **When the line is kept.** The line is kept if any point is inside, or lies within twice the wires' chord sag of them, or lies off the surface. It is also kept if the face cannot be read: a surface closed round `v`, or a wire or point that does not project.

## Tests

`crates/io/tests/rod_in_a_slot_cut.rs` reads the rod and the part from STEP. The files were written by brepkit's own writer. The test cuts the rod by the part and checks:

- the result is valid, with the rod's three faces (one cylinder, two planes);
- its volume is the rod's within 1e-9.

Without the change, the cut falls back to a mesh and the face counts fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
