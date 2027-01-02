## What

The exact area and volume integral of a cone face gave up in about half of the poses when the face's wire runs through the apex. Such a face, a slice of a cone, was then measured from a mesh, up to 2e-4 off.

## Why

A cone's angle at its apex is whatever rounding makes of it, so a wire through the apex can leave it on another turn than it came on. The face then read as winding round the axis, and the integral refused it. A walk that started at the apex also took its first angle from there.

## Fix

The walk starts at a corner clear of the apex. Where the wire passes through the apex, a whole turn taken there is taken off what follows it, since it is the same wire.

## Tests

`crates/check/tests/cone_slice_face.rs` reads slices from 0.3 to 6 radians wide in 24 poses, with the wire started at each of its corners, against the closed form for area and flux. It fails without the change. A slice is its own mirror image up to a turn, so the turned poses stand for the mirrored ones.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
