## What

A hollow straight edge rounded wider than the wall beside it is tall now rolls on to the face above the wall. Before, `fillet_v2` returned a part with a fin standing off that face, and the part passed validation.

## Why

A gear tooth often stands on its root by a short flat wall, and its flank goes on from the top of the wall with a slight kink. A ball wider than the wall is tall touches the root and the flank, never the wall. The walking engine follows the two faces of the picked edge, so it kept the round tangent to the wall's plane, past the wall's top. In the new test's part with a straight flank, a round of 3 over a wall 1.67 tall added 17.14 where 15.96 is right.

## How

- `fillet_swallowed_wall.rs` takes edges where the root, the wall and the face above it all run straight along the edge, between two flat caps square to it. The root may be a plane or a cylinder; the face above may be any surface straight along the edge.
- The circle that touches the root and the face above is found in the cap's plane. The wall goes, the two faces are cut back to where the cylinder touches them, and each cap's outline takes the cylinder's arc. No boolean is involved.
- Where the round fits on the wall, or its contact would lie past the end of the root or the face above, nothing changes and the edge goes to the engine as before.
- It is tried before the walking engine, because the engine reports success on these edges.
- Edges that stand out are not touched.

## Tests

`fillet_over_a_swallowed_wall.rs` rounds a cylindrical root at radii 2 and 3 over a wall 1.67 tall, with a straight, an arc and a spline flank. Each volume is compared with the section's area, worked out separately, times the length, to 1e-5. At radius 2 each part is also turned, and mirrored. Every result must be valid, have a closed mesh, and have as many faces as before the round. Without the change both tests fail.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
