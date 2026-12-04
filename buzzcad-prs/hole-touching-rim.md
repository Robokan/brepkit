## What

The mesher samples a plane face's outer arc more finely where a hole comes nearer the arc than its chords sag, so the outline clears the hole. When a hole actually touches the arc, no amount of sampling clears it. The mesher asked for the impossible and gave up.

The part that showed it is a plate whose round outline a hole touches: they meet 5e-11 of the radius apart. It asked for about 1.4e6 samples, past the mesher's limit of 1e6, so the part did not mesh at all ("a rim beside a hole would take about 1.4e6 mesh samples").

## How

In `tessellate_solid_core`, the outer-arc refinement now skips a hole whose clearance from the arc is within the linear tolerance. It used to skip only a clearance of zero or less.

## Tests

`crates/io/tests/rim_touching_a_hole_meshes.rs` reads the plate from STEP. The file was written by brepkit's own writer. The test meshes the plate at deflections 0.5, 0.1 and 0.01, and each mesh must be watertight. Without the change it fails at 0.5 with the error above.

Operations and io tests pass, and clippy and fmt are clean.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
