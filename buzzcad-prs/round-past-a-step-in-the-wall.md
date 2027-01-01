## What

One straight edge can now be rounded past a step in the wall beside it that is narrower than the round.

## Why

Take a block whose front steps back by 0.5 part way along, and round the top edge of the first part at 4. The edge ends on the step's face, which is too narrow to end the round. The round was ended there anyway and closed by a wall left standing across it on the step's plane. The result was valid, but not the round.

## How

The ball rolls on along the top and on the first wall's plane, and takes off what it reaches of the part set back, up to the face both walls end on. That is the edge's prism, as `fillet_prism.rs` cuts it, run on to that face.

What the cut should take off is known: at each place along the run, the section less what lies in front of the wall set back. A cut that differs from that by more than 1e-4 has met something else, and the edge goes to the other engines as before.

This is only for:
- one edge, between two planes;
- a step narrower than the round;
- a wall beyond it turned by less than about 3 degrees and nowhere proud of the first.

## Tests

`fillet_past_a_step_in_the_wall.rs` rounds four such blocks as built, turned and mirrored: set back evenly, closing up to the first wall's plane, drawing away from it, and set back by three quarters of the radius. The volume taken off is checked against the closed form within 1e-5. They fail without the change: for the first block, 68.7 is taken off where the round holds 235.7. A step wider than the round still ends it.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
