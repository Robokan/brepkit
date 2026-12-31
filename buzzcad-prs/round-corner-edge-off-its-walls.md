Two edges that meet at a corner could not be rounded together where the edge between their walls is stored a few 1e-6 off one of the walls. STEP files store fitted edges like that, with exact ends and a slight bow between them. The fillet was refused with "trimming failure" or "wire crosses itself", though each edge rounded fine alone.

## Cause

Each of the two rounds ends where the walls cross. The corner solver then looks for that point on the edge between the walls, within about 1e-6, and the bowed edge is farther away.

## Change

Where a fillet fails, `fillet_v2` tries it again on a copy of the solid. On the copy, the unpicked edges at the ends of the picked ones are redrawn where their two faces cross. This is done only for an edge that stands between 1e-7 and 1e-4 off its faces, and only where the redrawn curve lies within 1e-7 of both. A fillet that succeeds today is not affected.

The code is in the new module `redrawn_edges.rs`.

## Tests

`fillet_corner_edge_bowed_off_its_walls.rs` bows the edge between a plate's flat wall and its leaning B-spline wall by 2.8e-6, four ways, at two or more leans and three radii, as built, turned and mirrored. The volume left is compared with the exact plate's rounds taken one at a time, with an integral for the part both rounds share. All three tests fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
