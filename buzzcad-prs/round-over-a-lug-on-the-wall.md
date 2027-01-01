## What

A closed rim could not be rounded where a lug stands on the wall below it, its top nearer the rim than the round reaches. The round's contact line runs into the lug's foot, and the trim failed. A pocket sunk in the wall there failed the same way.

The same lugs and pockets failed again where they stand across the edge between the wall and an older, tangent round. Files store that edge a few microns off the wall.

Underneath that, a boolean could not cut a closed B-spline wall along a line that leaves one rim and comes back to the same rim, as a bar standing across the rim does. A bar fused to an oval post came back with a face too many, and the lug could not be fused back after the rounding.

## Fix

**Booleans.**

- `rim_notch.rs` splits a closed B-spline wall cut from one rim and back to it, into the notch and the piece that keeps the seam.
- The same module splits a wall cut from one rim through to the other, into the strip and the piece that keeps the seam.
- A straight or B-spline section on a plane is cut where the wall's rim crosses it, and the pieces past the rim are marked as off the wall. For a wall closed on itself this is read from its outline.
- The classifier unwinds the outline of a closed B-spline wall by the surface's own period.
- Where a cap stands exactly on the round's foot, its section runs along the rim the round left. That rim is a fitted curve, a few microns off the wall. Four places now allow for it, by the tolerance the rim records:
  - the section is kept whole, so it can be linked with the rim;
  - it ends at the corner, not past it;
  - the straight cut beside it is no longer dropped as being off the wall;
  - the face across a closed B-spline rim cut in three or more pieces takes the same pieces. This is decided once every face has been split, and only where a face was really cut across the rim. Otherwise the rim stays whole on both sides.
- A section that ends at a loose edge's vertex may end off the face by the tolerance that vertex records. A section that only touches a wall's rim, running the same way, is not cut there.

**Fillets.** `fillet_over_lug.rs` takes a straight-sided lug off the wall, rounds the bare rim, and fuses the lug back with its sides carried inward to meet the round. A pocket is filled, and cut out again with its sides carried outward. The sides can be planes, cylinders, or B-spline walls swept straight. The rim's measured distance off the wall is recorded as its tolerance. Any other lug is left to the existing routes. A lug across an older round's edge is taken off both faces, and the whole edge is redrawn as the round's own side curve.

The two are in one PR because the fillet route needs the boolean. The small helper `boundary_pave_reach` is the same one that #3178 adds; whichever lands second drops its copy.

## Test

- `bar_across_a_closed_spline_rim.rs`: a bar standing across the rim of an oval post, above its top or flush with it, fused, cut and intersected. Volumes are compared with closed forms, and face counts are checked.
- `fillet_over_a_lug.rs`: round, square and spline-sided lugs and pockets under a rounded rim, with the cap inside the round's reach and exactly at its foot. Each one again standing across the edge of an older round. Volumes are compared with known values.

Both run as built, turned and mirrored, and every test fails without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
