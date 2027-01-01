## What

Reading a STEP file could add a stray edge to a face that is a slice of a pointed cone, with a corner at the apex. Written out again, the face was invalid to other readers.

`close_seams` adds the missing seam to a cone bounded by its rim alone. It finds a rim by counting how many times an outline goes round the axis. A slice's outline runs through the apex, where the angle has no value, so the count came out as 0 or 1 depending on rounding. At 1 the slice was taken for a rim, and got a line to a second vertex at the apex, run out and back.

## Fix

An outline that has the apex as a corner, or on one of its straight edges, is not a rim. It closes at the apex and needs no seam.

## Test

`cone_slice_keeps_its_edges.rs` sends slices of 40 to 300 degrees through STEP, on a nearly flat cone and an ordinary one, as built, turned and mirrored. Faces, edges and vertices must be as many as before, and the volume must match the closed form. It fails without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
