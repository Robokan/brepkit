Two splines of a plate's outline that run on into each other could not be rounded together where they turn by a hair (1e-5 to 1e-3 rad) at their join. The fillet was refused with a trimming failure, or came back with a sliver face a few microns wide between the two rounds.

## Cause

- Each round ends on a section square to its own spline, so the two ends lie up to a radius times the turn apart. The trim matches contacts' ends within 1e-6.
- The hand-over at tangent walls, which puts both rounds' ends on one section, took such a join for exactly smooth. It then gave up where both rounds stop short of the walls' crossing or both run past it, which is what a small turn does.
- Where a contact's end lay between 1e-7 and 1e-6 off the walls' shared edge, that edge was split without giving each piece its own span. One piece could then keep the wrong one, which left an invalid solid.

## Change

- Where two walked rounds end within 2e-3 radii of the crossing, both end sections are put on it. Exact cylinders between planes keep the way they had.
- A spline edge split at a point off it by more than the vertex tolerance gets a curve of its own for each piece.

## Tests

`fillet_outline_turning_by_a_hair.rs` rounds the outline of a plate with leaning walls, a straight edge and two splines that meet at a tip. It rounds the two splines alone and all three edges, at three leans, turns from -1e-3 to 5e-4, and with the edge below the tip exact or bowed by 5e-6, as built, turned and mirrored. The volume taken off at two radii gives the limit for a small round, which is compared with the corner's section integrated along the edges, within 0.1%. All three tests fail without the change.

Not covered: with the walls leaning out, the straight edge and a spline picked together are refused at their corner. That happens with no turn at the tip as well, so it is a separate fault, and the test rounds only the two splines there.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
