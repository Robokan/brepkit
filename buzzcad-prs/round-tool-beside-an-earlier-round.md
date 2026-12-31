## What was wrong

The bar that a round takes off an edge ends tangent to faces the part already has. Cutting it from the part, or intersecting the two, fell back to a mesh or gave an invalid result in these places:

- beside an earlier round of the same radius: "boolean needs the mesh fallback";
- along a cone: the same;
- at the foot of a wall, where an edge of the part grazes the bar's cylinder: "edge 94: its curve misses its start vertex 63: vertex deviates 7.06e-5 from edge curve".

The last also depended on the pose. The edge's crossing with the cylinder is ill-conditioned there and lands 2e-7 to 3e-7 from the vertex just made at the corner, so a part could pass as read and fail when moved by 1e-9.

## The change

All in `algo`. The cuts below need these together, so they are one PR.

- **Touching rounds** (`phase_ff.rs`). A cylinder and a torus of equal tube radius that rest on one plane touch where two branches of their section cross. The section is traced as exact arcs joined at the touches.
- **Rims in a plane** (`phase_ff.rs`). An elliptic or torus rim that lies in the other face's plane is that pair's section, and its end stops on the corner the faces share.
- **Splits** (`face_splitter`). An open B-spline edge of an analytic wall splits where a section ends.
- **Pieces that divide nothing** (`fill_images_faces.rs`). Section pieces left over along a face's own edges, or lying past a plane face's outline, are dropped.
- **Shared edges** (`force_interf_ee.rs`, `make_blocks.rs`, `phase_ee.rs`). Two pieces of one rational curve share an edge whatever their weights, and a block's end takes the pave nearest its vertex.
- **Grazing corners** (`phase_ef.rs`). A grazing crossing takes the corner's own vertex. This was done on lines only; it is now done on any curve. The vertex must lie on the edge as well as on the face.

## Tests

`arc_round_tool_cuts.rs` reads four parts and their bars from STEP. Each is cut and intersected without the mesh fallback, as read, turned and mirrored. The results are checked to be valid, the two volumes to add up to the part, and the bar's share to match a reference kernel's common of the two within 2e-3. The two grazing cases also run under moves of about 1e-9.

All four fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
