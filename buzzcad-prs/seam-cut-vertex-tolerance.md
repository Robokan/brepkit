When a round's contact crosses its wall's own seam, the trim cuts the contact there, at a vertex on the seam. The contact is a curve fitted through the round's sections, so it passes a little to the side of the seam, and the trim accepts up to 1e-4. The vertex was still given a tolerance of 1e-7.

On a wall 1556 long rounded at r = 30, the contact passed 1.24e-5 from the seam. The result had the right volume and a closed mesh, but the validity check refused it: both pieces of the contact "miss" that vertex.

## The change

The vertex takes the distance to the contact as its tolerance. Which contacts are cut, and where, is unchanged.

## Test

`the_vertex_cut_on_the_seam_reaches_the_contact` in `crates/io/tests/fillet_contact_across_wall_seam.rs` rounds the plate that file already uses, as it is, turned and mirrored. Every edge the fillet makes must end within its vertices' tolerances, and the volume must match its known value. Without the change it fails: an edge ends 1.64e-7 off a vertex with a tolerance of 1e-7.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
