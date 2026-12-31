## What was wrong

Take a lofted plate and round two of its top edges together, leaving the edge between their walls sharp. If one of the walls is a B-spline that leans, even slightly, the fillet was refused with "trimming failure" or "wire crosses itself". Each edge rounded fine alone.

On a leaning wall a round touches lower or higher than on an upright one, so the two rounds reach the sharp edge at different depths. The existing code only handled the walked round reaching farther, and only where the other wall was a plane.

## The change

- **The deeper round notches the other wall.** Whichever round reaches farther down the sharp edge runs on to the other's wall, and the other round ends on it. A straight round can now be the deeper one.
- **Both walls may be curved.** Two walked rounds are each carried on to the other's wall.
- **Rounds that reach the edge at one point** meet along a single crease from there, with no notch.
- **Nearly upright walls.** The crease is fitted to the point where the rounds cross, not to the vertex beside it, which may be up to 1e-7 off.
- **Bulging walls.** A wall can lean out at the top edge and in below it. The straight round is always ended on the wall, run on or back to it.
- **Walls whose patch runs aslant.** Where the patch runs along the edge as it goes down, the walked round does not stand square to the front. Its contact on the shared face may lie past the front, and the crease may run a little back past its end.
- **A sharp edge stored slightly off its walls.** STEP files hold fitted edges with exact ends that bow a few 1e-6 off a wall in between. The rounds end where the walls cross, which is then off the edge. When a fillet fails, `fillet_v2` tries again on a copy where such edges are redrawn where their two faces cross (`redrawn_edges.rs`). This applies to unpicked edges at the ends of the picked ones that stand 1e-7 to 1e-4 off. A fillet that succeeds the first time is not affected.
- **The trim** no longer refuses a contact that ends beside an edge which is itself being rounded.

If a carried round does not meet the other one, the fillet is still built again without the carry, as before.

## Tests

`fillet_line_and_spline_on_leaning_walls.rs` rounds a lofted plate with one straight and two B-spline sides:

- the straight edge and a B-spline one, at 12 leans from 0.0005 to 2 over a height of 5, both ways;
- the two B-spline edges, with their walls leaning alike and differently, and then all three edges;
- the straight edge and a B-spline one whose wall bulges, at nine shapes.

Each runs at two to four radii, as built, turned and mirrored. The volume the two rounds share is compared with an integral over depth: within 1% for the straight edge's corner and 2% at the tip. The bulging walls stay close to upright and are compared with an upright wall's, with room for their slope. `fillet_line_and_spline_on_an_aslant_wall.rs` does the same for five plates whose B-spline wall runs aslant, at four radii.

`fillet_corner_edge_bowed_off_its_walls.rs` bows the sharp edge 2.8e-6 off either wall, four ways, at three leans and three radii. The volume left is compared with the exact plate's rounds, taken one at a time, and the integral for the part they share.

All fifteen tests fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
