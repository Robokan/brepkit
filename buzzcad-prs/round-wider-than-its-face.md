## What

A round wider than a face beside its edge is now built where it can be: the face stays tangent to the round as if it were carried on, and the round is cut off where it meets the faces beyond. It was refused before.

The edges may form a closed rim or an open run, and the face may be too narrow all along or only in places.

## Why

Take a plate with a freeform outline and a round pit in its top, the pit's rim passing close to the plate's edge. Rounding the plate's edge at a radius wider than what is left of the top failed, because the round's contact with the top runs off it into the pit. The round itself is well defined there. It is tangent to the plane of the top, and ends where it meets the pit's wall.

## How

- `fillet_builder/cut_off.rs` walks the band with its contacts let past the faces' edges. It finds where the part's edges cross the band's outline, and follows the band's free side from face to face. Crossing an edge passes from one of its two faces to the other, and the route must close.
- Each face met is trimmed along its crossing with the band. No boolean is involved.
- Each of the two sides is tried as the one the round stays on.
- `fillet_cut_off.rs` checks the result. It must be a valid solid, the band must run through the part's material all over, and every cavity must stay clear of it. Otherwise the fillet is refused as before.
- It is tried last, after every other way has failed.

## Tests

`fillet_wider_than_the_face_beside.rs` rounds plates whose volume after the round is known, each as built, turned and mirrored:
- a top narrow in two places, and narrow all round;
- a cylindrical top beside a freeform pit;
- an open edge;
- a crease stored slightly off its faces.

Some existing tests change, because parts they expected to be refused are now built:
- a rod's top rim is rounded off across a bore in its wall;
- a hole wholly within a curved wall's notch goes with the round, leaving the same part as a plate without the hole. A hole that reaches out of the notch is still refused, and has its own test;
- a small bore wholly in the corner a round takes off goes with it, leaving the same volume as the box without the bore;
- a slot cut into the wall just under a rounded edge ends the round at the slot's ceiling. The test compares it with the plate rounded first and slotted after.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
