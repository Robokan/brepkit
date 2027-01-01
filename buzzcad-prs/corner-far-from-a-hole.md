Two rounds meeting at a corner were refused when the face they share, or the wall one of them is carried on to, had a hole anywhere in it. For example, a plate with a straight edge and a spline edge rounded together rounds fine, and the same plate with a hole through its middle was refused with a trimming failure or an invalid solid.

## Cause

A walked round meeting another round at a corner is carried on to the other's wall, and the two are then joined along a crease. The function that plans this join stopped at any inner wire on the faces it changes, however far from the corner. The fillet was then made again without the carry, and its contacts missed the edge between the walls.

## Change

- A hole stops the join only where it is not clear of the corner. Clear means that the whole hole lies past everything the join changes by at least a radius, along one of the rounds or across the corner. It uses the existing `holes_clear` test, which reads the hull of the hole's edges.
- The error of the first attempt, which was dropped before the fillet was made again, is now logged at debug level.

## Tests

`fillet_corner_far_from_a_hole.rs` rounds two and three edges of a plate with walls that lean in at three radii, with a blind hole, a through hole and a hole in the wall under the straight edge, as built, turned and mirrored. What each fillet takes off must match what it takes off the same plate without the hole, within 0.01%. All three tests fail without the change.

In `fillet_walked_round_meets_a_round.rs`, a part with a hole in its end face was expected to be refused. It is built now, and the test checks it as it checks the part without the hole: valid, and taking off the volume the rolling balls do.

Not covered: plates whose walls lean out. There the straight edge and a spline are refused at their corner with no hole as well, so it is a separate fault.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
