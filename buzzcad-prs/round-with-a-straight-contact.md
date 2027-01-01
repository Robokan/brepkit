## What

Rounding the whole top of a tapered block now works when its walls are B-splines and some of the top's edges are straight. `fillet_v2` refused it with a trimming failure.

## Why

Where two rounds meet over leaning walls, one is carried on to the other's wall, or both are moved to a common section where the walls join smoothly. Each needs the walk's parameters at a new contact on the top plane. They were read from an affine frame through three known contacts. The contact of a round along a straight edge is a straight line, and three points in line span no frame. Neither step was made, and the two rounds could not be trimmed together.

## How

Where the known contacts lie in line, the frame is read from the plane itself, facing the ball, as the walk builds it. It is used only if it gives the known contacts their own parameters.

Contacts that span a frame are read as before.

## Tests

`fillet_top_of_a_tapered_d_block.rs` rounds all four top edges of a D-shaped block at radii 4 and 9, as built, turned and mirrored. Its front and sides are straight, its back runs smoothly out of the sides, and every wall leans in and bends with height. So it covers both steps, two corners each. The expected volume is integrated from the block's outline and the ball's rest on each wall. Results agree within 0.1%.

Without the change all three tests fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
