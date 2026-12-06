## What

`EdgeCurve::domain_with_endpoints` reads a B-spline piece whose one end lies on the curve, and whose other is a vertex standing off one of the curve's ends past the weld band, as running to that end (#2765). It does so only when the curve runs on past the piece's end on the curve, so that the piece is not the whole curve run either way. That run-on had to pass a hundredth of the piece's chord.

Rounding a boss's outline gives a piece that starts 0.4 short of its curve's far end, on a 670 mm edge, and runs to a vertex 2e-3 off the curve's near end. The run-on fell short of the hundredth, so the piece read as the whole curve, forwards: against the piece. The face whose wire carried it was refused as crossing itself.

## How

The run-on now only has to pass a file's tolerance (`FILE_EPS`, 1e-4). A piece from the curve's own end is still the whole curve, and every other condition of #2765 (the vertex within a hundredth of the chord of that end, nearer it than the other end, its projection on the piece) stands.

## Tests

`edge::tests::nurbs_piece_from_near_its_start_to_a_vertex_off_its_end` (a piece from 0.2% along the curve to a vertex 1e-3 off its end, both ways) fails on main: it reads `(0, 1)`. #2765's own tests pass unchanged.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
