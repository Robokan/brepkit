## What

Rounding both long edges of a narrow top that tapers took off too much material, without an error.

On a bar whose top runs from 5.5 wide to 3.4 over a length of 40, a radius of 3 took off 151.5 mm³ where 119.7 is right. For parallel edges the second round already rests on the line where the first one ends on the top. That rule only took edges that are exactly parallel. Edges that lean toward each other fell through to the cutting route, which cut two whole rounds that meet in a ridge.

## Fix

`leaning_pivot.rs` carries the same rule to leaning edges. The second round's ball rests on its own side and on the line the first round ends on. That line leans against the side, so the ball sinks or rises as it rolls, and the band is a B-spline through sections read straight off the line and the plane.

The cutting route now declines a pair of leaning edges that would leave nothing of the face between them. Where the strip narrows to less than one radius, the first round runs out through the second's side, and the fillet is refused.

Strips that are wider than both rounds at one end are not changed here.

## Test

`fillet_leaning_ridge.rs` rounds four tapering bars, picked in either order, as built, turned and mirrored. The volume taken off is compared with a sum over the top of the highest ball at each point, which uses none of the fillet code. A strip that narrows below the radius has to be refused.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
