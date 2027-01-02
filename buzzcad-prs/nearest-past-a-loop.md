## What

Cutting a blind pocket into a part whose side is an end stretch of a closed B-spline wall fell back to a mesh, when the wall leaves a line and comes back to it within one knot span.

## Why

`SpanIndex::closest_point` ran Gauss-Newton once in each knot span, from the span's middle. Seen from the line such a wall closes at, the middle of its one span is the farthest point of the wall, where the distance stands still, so the search stopped where it began and returned the far side. The classifier placed the face's corner there, half the wall away, and the face's outline in the surface's parameters ran across the face. Every sample of the pocket floor's section then read as off the face, and the section was dropped.

## Fix

- A span whose point stands off the one asked for is searched again from the middle of each of its sub-patches, nearest box first, until the boxes left lie farther than the best point found. A point on the surface that the first search reaches costs what it did.
- A step that ends farther from the point than it began is halved. Toward a point off the outside of a tight bend, whole steps swung from side to side and never settled.

## Tests

- Unit tests read points on and off such a wall, turned four ways, and check that each is found as near as a dense sampling finds it; and that each sub-patch's middle lies in its own box.
- `pocket_floor_in_a_spline_stretch.rs` cuts, fuses and intersects boxes with an end stretch of the wall. Volumes are held to closed forms, with the parts as built, turned and mirrored. All three tests fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
