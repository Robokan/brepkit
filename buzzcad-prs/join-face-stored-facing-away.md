## What

`unify_same_domain` now joins coplanar faces when one of them is stored on the opposite plane with its reversed flag set.

## Why

Such a face faces the same way as its neighbours, but its wire is stored round its own plane's normal. In the first face's frame it runs the other way round. The walk over the joined outline then met edges pointing against each other, could not close a loop, and the faces were left apart.

## How

The winding of each member's outer wire is read in the shared frame. Where it disagrees with the first member's, that member's wires are turned before the walk. The joined face takes the first member's surface, flag and winding, as before.

## Tests

- A unit test joins two halves of a square, one stored facing away, with either one first. It fails without the change.
- `stator_stack_fuse.rs` fuses an arm with its pole shoe as built, turned and mirrored. Its result has 10 faces, where the test expected 12: the top and the bottom of the arm and the shoe are now one face each. Volume, validity and mesh are checked as before, against the closed form.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
