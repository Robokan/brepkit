## Problem

A bar fused on a flat cut in a ball's side gave a result with the right exact volume that meshed to a tenth of it. The ball's sphere face can run from the flat's rim out to each of its two poles and back, the two cuts it is opened along. The boolean drops edges that run out and straight back, except a sphere's seam to its pole, and it looked for one such seam only. The other was dropped, and the face that was left read as the small cap the flat cut off.

## Fix

`pole_seams` keeps the seam that runs to each pole.

## Test

`crates/operations/tests/bar_on_a_flat_of_a_ball.rs` fuses a square bar on the flat, as built, turned and mirrored, and compares both the exact and the meshed volume with the closed form. Without the change the mesh holds 413 of 4185.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
