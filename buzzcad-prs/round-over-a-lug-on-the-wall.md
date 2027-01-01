## What

A closed rim could not be rounded where a lug stands on the wall below it, its top nearer the rim than the round reaches. The round's contact line runs into the lug's foot, and the trim failed.

Underneath that, a boolean could not cut a closed B-spline wall along a line that leaves one rim and comes back to the same rim, as a bar standing across the rim does. A bar fused to an oval post came back with a face too many, and the lug could not be fused back after the rounding.

## Fix

**Booleans.**

- `rim_notch.rs` splits a closed B-spline wall cut from one rim and back to it, into the notch and the piece that keeps the seam.
- A straight or B-spline section on a plane is cut where the wall's rim crosses it, and the pieces past the rim are marked as off the wall. For a wall closed on itself this is read from its outline.
- The classifier unwinds the outline of a closed B-spline wall by the surface's own period.

**Fillets.** `fillet_over_lug.rs` takes a straight-sided lug off the wall, rounds the bare rim, and fuses the lug back with its sides carried inward to meet the round. Any other lug is left to the existing routes.

The two are in one PR because the fillet route needs the boolean.

## Test

- `bar_across_a_closed_spline_rim.rs`: a bar standing across the rim of an oval post, above its top or flush with it, fused, cut and intersected. Volumes are compared with closed forms, and face counts are checked.
- `fillet_over_a_lug.rs`: a round and a square lug under a rounded rim.

Both run as built, turned and mirrored, and all four tests fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
