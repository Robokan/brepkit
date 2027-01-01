## What

Where two rounds hand over at a slight kink between their walls, each band now keeps to the rolling ball up to the hand-over.

## Why

The rounds end on one common section at the kink, and a few sections bridge each round's last walked one to it. Those were evenly and closely spaced, next to the walk's long steps, and the one cubic through both swung off the ball among the walked sections. In the test's body, at r = 140, the ball centres read from its two contacts came out 0.7 apart.

Between the bridge's sections there was a second error. Their centres lay on a straight line, which is not the ball's path, so the bridge stood off the walls as well.

## How

- The bridge is made of balls that rest on both faces. Each step is at most twice the one before, starting from the walk's last step.
- At the kink the common section's contact lies past a rolling ball's, by the radius times half the kink. Over the last stretch, twice that long, the arc swings out to it by the square of the way, so neither contact stops or turns back.
- Where the bridge's first step is shorter than the walk's last one, rolled sections are added between the last two walked ones, graded the same way.

The common section, and which rounds hand over, are unchanged.

## Tests

`fillet_spline_top_kinked_walls.rs` now also checks that, more than 45 from its ends, the ball centres read from each walked round's two contacts agree within 0.1 at r = 140. They are at most 0.06 apart now, and were 0.7. Volume and validity are checked as before.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
