## What

`fillet_v2` now rounds edges that run past a corner arc tighter than the round, where the walls stand square to the flat face. It refused them before.

## Why

Take a plate whose outline has corners of radius 1, and round its top at radius 3. The ball cannot roll round such a corner: it touches both straight walls at once and never the arc. The walk stopped there, so the whole fillet failed.

## How

`fillet_tight_corner.rs` runs last, and only where the fillet was not made whole otherwise:

1. It finds each arc between two picked straight edges that is tighter than the radius. It checks that nothing else of the solid lies in the corner.
2. It rounds the straight edges up to where the ball leaves the arc's ends, as separate rounds.
3. Over the corner it carries the two straight rounds on until they meet. They meet in a crease, an ellipse's arc from the flat face down to a point on the arc's axis.
4. Below the crease, the arc's wall is met by a band turned about that axis.

The result is validated. A corner with anything else in it, such as a hole, is still refused.

## Tests

`fillet_past_tight_corners.rs` compares the volume with the closed form to 1e-5, as built, turned and mirrored:

- a block with four square corners;
- a prism with five corners of different turns;
- a run of edges past two corners, the rest left sharp;
- a hole in the corner, which must be refused.

The first three fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
