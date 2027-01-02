## What

A B-spline patch with one side lying in a plane has that side as one branch of its section by the plane, and a second branch can turn off it. The plane/surface tracer got the point where the two part wrong, so the curve it returned followed neither branch.

## Why

The tracer finds the point where the branches part as a self-crossing, and then refines it as it refines any other crossing, by descending the distance to the plane. At a self-crossing that distance has no gradient beyond rounding, so the refined point slid millimetres along the side. The curve fitted through it bowed off both branches by about 0.03.

## Fix

- A self-crossing is kept as it was found.
- It is looked for within the same distance of the plane as the grid's nodes are read, so one a few roundings off is no longer missed.

## Tests

`section_turning_off_a_side_in_the_plane_follows_both_branches` builds a patch with a side in the plane and a ruling that turns off it at a known point, in several poses and turns. It checks that every traced curve lies on the side or on the ruling, which are both known exactly. It fails on main: one curve there stands 3.4 off the ruling. The whole workspace's tests pass on the branch.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
