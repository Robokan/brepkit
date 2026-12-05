## What

A bar fused into a plate fell back to a mesh. The bar is flush with the plate on both sides, and its rounded end stands out through the plate's slanted face.

On one of the flush sides, the plate's outline already follows the bar's rounded end. Two of its B-spline edges are spans of the bar's end curve, up to where the slanted face cuts across it.

The coplanar phase reads a B-spline edge by its chords. In `clip_to_region`, a piece of such an edge is kept as a section where its chord's middle lies inside the partner face. The bar's end bulges out, so its chords along those two spans lie inside the plate. Where the two sampled curves nearly coincide, their samples cross each other many times. So the bar's end came out as a run of short lines a hair off both edges. The bar's side split into slivers along them, and the result was refused ("misplaced hole") and fell back to a mesh.

## How

`runs_along_partner_spline` takes the point of the edge's own B-spline nearest the piece's chord middle. It checks whether that point lies on one of the partner's B-spline boundary edges, within the linear tolerance and inside that edge's span. Such a piece is no section: the two edges share it, and the regular phases join them. `clip_to_region` skips it.

## Tests

`crates/io/tests/flush_bar_fuse.rs` reads the plate and the bar from STEP. The files were written by brepkit's own writer. The test fuses them and checks:

- the result is valid, with seven B-spline faces (none after a mesh fallback);
- its volume is the plate's plus the bar's, less their common volume, within 1e-6.

Without the change, the fuse falls back to a mesh and the face counts fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
