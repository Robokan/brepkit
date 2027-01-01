## What goes wrong

Cutting a hole whose outline is one closed B-spline does nothing when the cutter is as thick as the part, so that its caps lie in the part's faces. The result is the uncut part, returned as a valid solid with no error.

A 140 x 80 x 20 block less a plate of 82,965.86 cut from a closed cubic outline measures 224,000, where 141,034.14 is right.

## Why

The coplanar phase lays each boundary edge of one face on the other as a section, in runs between the places where it crosses the other's boundary. An outline that crosses nothing has one run, from its start to its end. On a closed edge those two are the same point, so the run was taken for one of no length and dropped. The block's faces got no section, were never split, and the cutter's wall was left over on its own and discarded.

Circles and ellipses take other paths (arcs by angle, half turns), so only a closed B-spline is affected.

## The change

In `phase_ff_coplanar.rs`, a run from a closed edge's start to its end is kept as the whole loop, and `create_curve_section_edge` builds it. A run of no length is still dropped: a whole loop is told from it by the curve's middle standing off its ends.

## Tests

`flush_hole_with_a_closed_spline_outline.rs` cuts the plate out of the block and fuses it back in, as built, turned and mirrored. Both results are checked for volume, face count, validity and a closed mesh, with the mesh fallback off. Without the change the cut measures 224,000.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
