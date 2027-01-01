## What

A boolean dropped the seam of a B-spline dome whose rim is several edges.

A dome read from a file is one closed B-spline face: its wire runs round the rim, up the seam to the pole and straight back down. The builder's spur clean-up removes an edge run out and back, and spares a dome's seam, but it knew that seam only where the rim was one closed edge. Where the rim is in pieces, as it is when several other faces meet the dome, the seam was removed.

The wall was then bounded by its rim alone. The solid still passed validation and measured right here, but that loop does not say which side of it the face lies on, and another kernel reading the STEP took the other side: 30 mm² of wall for 318.

## Fix

`dome_seam` looks for the edge the wire runs out and back whose far end is one of the surface's poles, however many edges the rim has.

## Test

`dome_rim_in_arcs_fuse.rs`: a dome of known volume (11/15 π R² H) on its disc, its rim stored as 1, 2, 3 or 5 arcs, with a block fused into the disc, as built, turned and mirrored. The wall has to keep its seam, and the volume has to match the closed form. With the rim in two or more arcs the seam is lost without the fix.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
