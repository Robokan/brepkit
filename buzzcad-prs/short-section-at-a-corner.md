## What was wrong

A block has a slope cut across one top corner, and then the two top edges that meet there are rounded, one cut after the other. The rounds' section is an ellipse. Near its top, where the slope's edge grazes it, a stretch a few hundredths long lies on both rounds. The second cut fell back to a mesh ("face is cut by sections but split into nothing") for two reasons:

- **The stretch was dropped.** The section is read at 24 samples, and a stretch between two samples is rescued as a corner crossing. That was done only for the longest stretch, and not at all beside a window of two samples or more. Here the ellipse often comes out again lower down.
- **Its end was off.** The rescue bisects each end against the face's boundary margin. The section crosses the edge at a hair's angle, so that margin puts the end up to 2e-3 along the section from the corner, and no other section meets it there.

## The change

Both are in `phase_ff.rs`:

- `rescue_corner_crossing` takes the stretch to rescue, and is called for every short one of an open section, beside longer windows too.
- An end takes the crossing already found between the edge and the other face where that lies on the section, as `emit_curve_windows` does.

The gates that drop a true graze are unchanged.

## Tests

`rounds_crossing_under_a_slope.rs` builds the block at four slopes and three corner sizes, each as built, turned and mirrored. It cuts without the mesh fallback, checks each result is valid, and compares its volume with the block's height summed over its floor.

The test fails without the change, and with either half of it alone.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
