## What

A boolean on a part whose side is an end stretch of a closed B-spline wall, up to the point where the spline closes on itself, could come back with a face wound against its neighbours, or with that face not split at all.

## Why

The wall holds its closing point at both ends of its parameter, and projecting the point gives one of them. A face on the last stretch then had its corners there read at the first parameter, so its outline ran back across the whole chart, over stretches it has nothing of. A section on the face lay outside that outline and split nothing. A section on another stretch lay inside it; it was dropped as a dangling line, and the outline, now read as running the wrong way, was turned round.

A second part of the same fault: a rim run against its curve from the closing point was sampled along the curve's other part when it was split.

## Fix

Where the outline touches the closing point from one side alone, the edges and sections that reach it are read on the part of the wall the face lies on, which holds the point once (`closing_point.rs`). An outline that touches it from both sides, or runs across it, is read as before. The split of a rim run against a closed curve reads its span from its far end.

## Tests

- A unit test splits the last stretch of a closed wall at five places and puts one section on another stretch, with the outline run both ways, the face flagged both ways and the section run both ways.
- `stretch_beside_a_spline_closing_point.rs` cuts a drop in two across its tip and fuses it back, and puts boxes to an end stretch by cut, fuse and intersect. Volumes are held to closed forms, with the parts as built, turned and mirrored.

The unit test and the drop's tip fail without the change; the boxes are guards that pass without it too.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
