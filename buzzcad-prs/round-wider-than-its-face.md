## What

A round wider than a face beside its edge is now built where it can be: the face stays tangent to the round as if it were carried on, and the round is cut off where it meets the faces beyond. It was refused before.

The edges may form a closed rim or an open run, and the face may be too narrow all along or only in places.

Two sides of a face that tapers, both rounded wider than half its thin end, are built too. They meet in a ridge where nothing is left of the face between them.

The rim of a low boss standing out of a rod or a cone is built as well, where the radius is more than the boss's wall is tall in places. The round runs past the wall and ends on the rod. Such rims were refused with "the fillet's wall contact would land past the wall bounding rim".

## Why

Take a plate with a freeform outline and a round pit in its top, the pit's rim passing close to the plate's edge. Rounding the plate's edge at a radius wider than what is left of the top failed, because the round's contact with the top runs off it into the pit. The round itself is well defined there. It is tangent to the plane of the top, and ends where it meets the pit's wall.

## How

- `fillet_builder/cut_off.rs` walks the band with its contacts let past the faces' edges. It finds where the part's edges cross the band's outline, and follows the band's free side from face to face. Crossing an edge passes from one of its two faces to the other, and the route must close.
- Each face met is trimmed along its crossing with the band. No boolean is involved.
- Each of the two sides is tried as the one the round stays on. A try that fails the checks below is rolled back before the next.
- A face beyond that rises out of the narrow one over a concave crease, as a rod does from a boss's wall, is carried in to the round instead of cut back. A seam of it that ends at a corner the round takes off is carried on to the round too.
- `fillet_cut_off.rs` checks the result. It must be a valid solid, the band must run through the part's material all over, and every cavity must stay clear of it. Otherwise the fillet is refused as before.
- A bore can be finer than the places looked at lie apart, and its seam can lie clear of the round, so that no edge tells of it. The band's mesh is therefore held against the mesh of every face it does not meet. Both meshes lie within a thousandth of the radius of their faces, so a graze shallower than about twice that can still go unseen.
- `fillet_by_turns.rs` rounds the sides of a tapering face one after the other. The first round is a face like any other when the second is cut off at it. This is in the same pull request because it builds on the cut-off and changes it.
- It is tried last, after every other way has failed.

## Tests

`fillet_wider_than_the_face_beside.rs` rounds plates whose volume after the round is known, each as built, turned and mirrored:
- a top narrow in two places, and narrow all round;
- a cylindrical top beside a freeform pit;
- an open edge;
- a crease stored slightly off its faces;
- fine bores and cavities that the round breaks into, which are refused, and a bore just under the round, which stays;
- an edge with no angle picked along with the others, which is left alone and named in `failed`.

Each result is also probed inside and out, and its mesh must be closed.

`fillet_two_sides_of_a_tapered_plate.rs` rounds both sides of plates with a blunt and a sharper nose, at radii from 1 to 3.5, and compares the volume taken off with an integral over the plate's outline.

`fillet_rim_rings_refused.rs` has a drum's rim rounded beside a shaft that stands off the drum's axis. That was refused, and is now built with the shaft left whole. The volume taken off is compared with a numeric integral to 1e-4.

`fillet_low_boss_on_a_rod.rs` rounds bosses on straight and tapered rods, as built, turned and mirrored, and compares the volume taken off with a numeric integral to 1e-3.

Some existing tests change, because parts they expected to be refused are now built:
- a rod's top rim is rounded off across a bore in its wall;
- a hole wholly within a curved wall's notch goes with the round, leaving the same part as a plate without the hole, under a torus round as under a walked one. A hole that reaches out of the notch is still refused, and has its own test;
- a small bore wholly in the corner a round takes off goes with it, leaving the same volume as the box without the bore;
- a slot cut into the wall just under a rounded edge ends the round at the slot's ceiling. The test compares it with the plate rounded first and slotted after.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
