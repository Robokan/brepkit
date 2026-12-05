## What

A short loft fused onto a long one, flush with it along one end cap, fell back to a mesh.

The two lofts share the end cap: the same plane outline, made of one B-spline edge and one line. Away from the cap, the short loft's wall parts from the long loft's wall and crosses it. That crossing reaches the cap at a point inside the shared B-spline edge.

A section usually ends where an edge of one face crosses the other face, and phase EF paves that edge there. Here each loft's cap edge lies on the other loft's wall, so phase EF finds no crossing on either edge. The section ended at a fresh vertex that no edge was paved at. The long loft's wall could not close its region through it and stood whole, and the build refused it ("cut by sections but split into nothing").

## How

`pave_edges_at_section_ends` runs after phase FF in both pave fillers. For each section, it takes the boundary edges of each of its two faces that lie on the other face's surface. An edge lies on the surface when eight interior points are within its tolerance of it. It runs phase VE's vertex-on-edge test for the section's ends against those edges.

- **Which ends.** Only an end of the section's own is paved: one that is no vertex an edge already ends or is paved at, and is not within 1e-5 of one. An end there belongs to that vertex, and a pave beside it would leave a sliver.
- **Projection.** Phase VE finds a vertex's foot by 32 samples and 20 ternary steps. That leaves the foot up to about 1e-5 of the edge's span off, and on this cap edge it read the end 3e-5 away. `check_vertex_edge_pairs_in` takes the number of steps; this pass uses 80. Phase VE itself keeps 20.

## Tests

`crates/io/tests/flush_loft_fuse.rs` reads the two lofts from STEP. The files were written by brepkit's own writer. The test fuses them and checks:

- the result is valid, with three B-spline faces and five planes;
- its volume is the long loft's plus the short loft cut by the long one, within 1e-6.

Without the change, the fuse falls back to a mesh and the face counts fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
