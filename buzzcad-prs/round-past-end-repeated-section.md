A round along a B-spline edge was left with a patch at its end, or refused, at some radii only: 0.3, for one, but not 0.25.

## Cause

Where such a round stops short of an oblique end face, the ball is rolled on past the end of the edge, in steps of a quarter radius up to four radii. For about a third of radii those steps add up to a hair less than four radii. The walk then took one more step of that hair alone, so its last two sections were the same. No band can be fitted through two equal sections, and the round was not carried on.

It shows only where the end face is met more than three and a half radii past the end, since the last sections are not used otherwise.

## Change

`walk_past_end` stops once what is left is under a millionth of a step.

## Tests

`a_walked_round_runs_on_to_a_far_crossing` rounds a prism's B-spline edge that meets one side about 3.6 radii past its end, at four radii, as built, turned and mirrored. The volume taken off is compared with an integral, within 3e-4. It fails without the change.

The integral now follows the spline's own curve past its ends, as the ball does. It followed the end tangent before, which is 5e-4 off at this distance.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
