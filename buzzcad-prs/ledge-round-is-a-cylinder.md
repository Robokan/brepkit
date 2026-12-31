## What was wrong

A ledge along a plate's edge, 4 wide, its long edge rounded at r = 6. The ball rests on the ledge's side and rolls along its far edge, and the ledge's top goes. Every section of that round is the same arc, so its surface is a cylinder. It came out as a fitted B-spline band.

The solid was right, but a later cut that crosses the band has to work on a spline where a cylinder would do, and a straight edge's round should keep its exact surface.

## The change

`carried_arc` recognises the sections of a pivoted round as one arc moved along a line, square to it, within the linear tolerance. The round is then that cylinder, and its contacts are lines.

This holds only where the round ends on plane faces square to it. A round between end faces that lean keeps the walked band, which is carried on past its ends and cut back to them.

## Tests

`fillet_ledge_round_is_a_cylinder.rs` rounds the ledge at three radii, each as built, turned and mirrored. It checks the surface type, the face count, the closed mesh, and the volume against the arc's own sum. It fails without the change on the surface type. A second test rounds a ledge between leaning end faces, as built and mirrored, against the same sum with the ends' lean: it passes before and after, and guards the walked band.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
