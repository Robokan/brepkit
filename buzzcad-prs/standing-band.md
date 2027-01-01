## What

A round that passes a tip tighter than its radius now comes out with its band in three faces instead of one. The solid itself does not change.

## Why

Where the ball cannot roll round the tip, its contact on the flat face crosses itself, and the crossing is cut out. Across the cut, one side of the band stands still at the crossing point while the other side runs on along the wall. As one face, part of that side is a single point, and the edge along it has a stretch of no length.

brepkit reads this correctly. A reference kernel does not when it reads the exported STEP file. It took the stretch for a fault in the curve and moved the edge's corner. On one plate with two bores it then read the solid as invalid, at two thirds of its volume. Leaving the stretch out of the curve alone is no cure: the file is then valid, but part of the band is missing.

## How

`standing_band.rs` runs at the end of `FilletBuilder::build`. It looks for bands that stand still on one side between two joins. It cuts such a band along the two arcs that bound the stretch, and cuts both side edges there for the faces beside it too. The middle face has three sides and meets the flat face in the crossing point. A band whose sides are not one edge each is left whole.

## Tests

`fillet_round_past_a_tip.rs` rounds a nose whose tip bends at 22.5 with radii below and past the bend, as built, turned and mirrored. It checks the volume against the one integrated from the outline, the mesh, the number of faces, and that no edge stands still. Without the change the radii past the bend fail on the number of faces.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
