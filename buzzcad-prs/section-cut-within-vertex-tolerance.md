## What

A ring whose side walls are B-spline faces, cut by a round pocket that reaches over one of its walls, fell back to a mesh.

The wall beside the pocket rises to `z = 10`. The pocket's cylinder runs from `z = 0` to `z = 20`, so its two rulings through the wall run on past the wall's top edge. `split_sections_at_boundary_crossings` cuts such a section where a boundary edge of one face crosses the other, here where the wall's top edge crosses the cylinder. The section is cut only where that crossing lies within the linear tolerance of it.

The wall's top edge is a curve fitted apart from the wall. It crosses the cylinder 1.3e-7 and 7.8e-7 off the wall's exact rulings. That is inside the crossing vertices' own tolerance (2.5e-5, taken from the edge), but past the linear one. So both rulings were left whole from `z = 20` to `z = 0`. The wall's split then kept only one of them, and the wall stood whole across the pocket's floor. The build refused it ("cut by sections but split into nothing"), and the cut fell back to a mesh.

## How

A crossing cuts the section when it lies within its vertex's tolerance of the section, or within the linear tolerance if that is larger. The piece ends at that vertex, which already covers both the edge and the section.

## Tests

`crates/io/tests/low_wall_pocket_cut.rs` reads the ring and the pocket from STEP. The files were written by brepkit's own writer. The test cuts the ring by the pocket and checks:

- the result is valid, with one cylinder, nine B-spline faces and three planes;
- the cut's volume plus the common volume of the two equals the ring's, within 1e-6.

Without the change, the cut falls back to a mesh and the face counts fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
