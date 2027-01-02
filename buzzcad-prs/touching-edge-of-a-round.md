## What

Cutting a plate by a rod that stands flat on it, over the plate's rounded rim, could fall back to a mesh.

## Why

Where a round meets a plane face, their shared edge lies in that plane. A file holds the edge as a fitted curve, so it wavers through the plane by a fraction of a micrometre and crosses it here and there. The rod's base lies in the same plane, and its section with the round follows the edge. The section was cut at each such crossing, and the cut's vertex sat off the section, so the pieces missed their own ends.

## Fix

Two curves that run within 1e-3 rad of each other touch rather than cross. A section between two curved faces was already left whole at such a point. That now holds on a plane face too, for line sections as well as B-splines. The edge of a hole in a plane face still cuts a section at any angle.

## Tests

`rod_standing_over_a_rounded_rim.rs` rounds a plate's B-spline rim, redraws the round's edge the way a file holds it, and stands a rod on the plate over the rim. The two only touch, so each cut by the other is valid and keeps its volume. It runs three plates and rod positions as built, turned and mirrored, and fails in each pose without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
