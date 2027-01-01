## What

A round wider than a narrow open face beside it is now the same whether that face's straight end edges are stored as lines or as B-splines.

## Why

Where a round is wider than the face beside it, the ball rests on the wall, pivots on the narrow face's far edge, and the face goes. An open face was read as one only where its two end edges were `EdgeCurve::Line`. Some STEP writers store the straight edges of a swept face as B-splines. Such a face was passed over, and the round was built tangent to the face carried on past its far edge. That solid was valid but took off up to twice as much as the ball does.

## How

`open_band_far_run` asks `trimmer::is_straight`, which also takes a B-spline whose control points lie on the line through its ends.

## Tests

`fillet_swallow_with_spline_ends.rs` rounds the top of a thin curved blade (a sector of a ring, its straight edges stored as B-splines) at 0.8, 1.5 and 2.5 on the outer wall and 1.5 on the inner one, as built, turned and mirrored. The volume taken off is checked within 1e-4 against the ball's section turned through the sector's angle. Without the change the first case takes off 3.14 where the ball takes 2.45.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
