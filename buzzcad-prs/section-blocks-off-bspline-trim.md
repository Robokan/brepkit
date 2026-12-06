Stacked on #2992 (`fix/coplanar-run-along-partner-spline`): on `main` alone this fuse falls back for the reason that PR fixes first.

## What

A bar fused into a mount fell back to a mesh, and so did the cut of the bar by the mount.

The bar's end is one B-spline face. The mount is cut off along a slanted plane past the bar's end. Where that plane leaves a corner of the end standing, the mount carries a small face of the same surface: a triangle at the end's top corner, and its mirror at the bottom. The bar and the mount also share their flat sides.

Phase FF intersects the bar's flat side with the top triangle's whole surface. The section runs the length of the bar's rounded end, though the triangle holds only its top tenth. The piece past the triangle runs along the bar's own end edge, but it is paved only where it leaves the triangle, so it is no block of that edge. The bar's flat side took it as a new edge and split along it. The fuse then lost the side's piece beyond the mount, and was refused for free edges.

A B-spline face's box covers its whole control net, so the box checks keep the section. On a plane or an analytic face the section is bounded by the face's extent, but on a B-spline face nothing trims it.

## How

- **Off-face blocks.** After the blocks are made, `fill_face_info` takes each section's leaf blocks and reads each block's middle against the trim of each B-spline face of the section's pair. A block whose middle lies off one of them is listed in `GfaArena::section_blocks_off_face`. It goes into neither face's sections. The builder's section runs leave it out, as they leave out a piece along the face's own edge, and so do line sections fed block by block.
- **The test.** `NurbsFaceTrim::holds` cannot say "off" where an edge is a B-spline: it bounds how far each pcurve's image stands from its edge, and it reads no such bound for B-spline edges. So `NurbsFaceTrim::lies_clear_of` asks for the same proof with a clearance in place of that bound. A point is off where all of these hold:
  - its parameters lie outside the loops;
  - it lies farther than each edge's reach, the clearance and its distance from the surface from every edge;
  - it lies off the loops' joints;
  - the surface over the loops is proved clear of it (`clear_of`).

  The clearance is a thousand linear tolerances, or 1e-4 of the point's size where that is more. A block is dropped only on a proof, never on a missing one.

## Tests

`crates/io/tests/bar_on_mount_fuse.rs` reads the bar and the mount from STEP. The files were written by brepkit's own writer. The test fuses them, and cuts the bar by the mount, and checks:

- both results are valid, with their B-spline faces (none after a mesh fallback);
- the fuse's volume is the mount's plus what the cut leaves of the bar, within 1e-6.

Without the change, the fuse falls back to a mesh and the face counts fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
