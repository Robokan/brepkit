## What was wrong

A round along an arc between a flat top and a cone standing square to it (a tapered bore cut into a block's side) was refused where the arc ends on a flat wall: "the fillet leaves an invalid solid: face 17: wire 17 crosses itself".

The round is an exact torus. `torus_run_on` carries its end on, or back, to the plane of the wall. It did so only where the wall's two edges at the corner were lines, and a cone meets a plane along a hyperbola. The round then stopped square to its arc, and one contact ended outside the part.

## The change

The condition on the two edges is gone. Each contact is already checked to land on one of the corner's edges, whatever its curve, as it is for a curved wall.

## Tests

`fillet_cone_arc_to_flat_walls.rs` rounds the mouth of a bore tapered by 11 and by 25 degrees, cut into two sides of a block. The volume taken off is within 1e-3 of an integral over the distance from the bore's axis. Each runs as built, turned and mirrored, and is checked to be valid and watertight, with one new face. Both fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
