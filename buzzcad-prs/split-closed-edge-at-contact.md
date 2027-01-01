## Summary

A round taller than a low boss's wall pivots on the wall's far edge, and the band's seam splits that closed edge in two. Where the edge is a closed spline, both parts kept the whole curve. If the curve also starts away from the edge's vertex, the two parts read as the same arc, so the contact's direction came out backward. The boss was then built inside out with no error: on a rod of radius 10 with a round of 2.5, 123.3 was taken off where 21.7 is right.

Each part now takes its own span. The closed spline is turned to start at the edge's vertex and split exactly there and at the contact. `rotated`, which the chamfer builder already had for this, moves to `builder_utils`.

## Tests

- `crates/operations/tests/fillet_taller_than_a_low_boss.rs` (new): bosses on straight and tapered rods, with the volume taken off compared with a numeric integral of the pivoting ball to 1e-3, and with the part turned and mirrored. It fails on main.
- Every crate's tests pass on this branch.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
