## What

Cutting or fusing a block across a plate fell back to a mesh when the block's edge crossed the mouth of a slot in the plate and the plate's face also had a hole in it.

## Why

The section of two plane faces runs the whole length they can share, so here it also runs over the slot's mouth, where the plate has no face. A face without holes has its outline split where such a section crosses it. A face with holes keeps its outline whole, and came out as one piece lying over the mouth and another running round it backwards.

## Fix

A line section on a plane face with holes is ended where it leaves the face's outline and begun again where it comes back. The new code is in `builder/face_splitter/outline_gaps.rs`, and it reads the crossings with the interval search that the face-face phase already has.

## Tests

`strip_across_a_blind_slot.rs` cuts and fuses a block across the open end of a slot with a round end, beside a drilled hole, with the block flush with the plate or standing out past it. Each case runs as built, turned, mirrored, and both, and its volume is compared with the closed form. It fails on main. The whole workspace's tests pass on the branch.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
