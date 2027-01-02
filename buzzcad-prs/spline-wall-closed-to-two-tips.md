## What

A wall of one B-spline surface can close round on itself and shrink to a point at both ends, like a whole ball or a fin. Cut an opening across its seam, and STEP writers give the face one outline: along the seam to one tip and back, down one side of the opening, along the seam to the other tip and back, and up the opening's other side. The face is everything but the opening.

We read only part of it, without an error:

- The measured volume and the mesh were short. A ball of radius 10 cut at `x = 2` measured 1587.06, for 2714.34.
- Points inside the solid were classified as outside.
- A boolean kept the pieces of the other solid that lie inside the wall, and dropped the seam from the result's outline.

## Fix

Each place that reads such an outline now knows that the seam goes round the surface once between its two runs:

- **Mesh** (`route_through_poles`): when the outline turns back at both tips, the two copies of the seam are set one period apart. They had been laid on top of each other. A seam run that starts at a tip is no longer split there.
- **Point classifier** (`nurbs_region.rs`): at a tip where the outline comes back on itself, the face lies all the way round. A ray's hits on such a wall are counted by this region (`boundary.rs`), not by the outline drawn as a polygon.
- **Boolean ray cast** (`SpanTrim`): when the face lies round both tips, a ray cannot avoid one of them, so the tip it runs into counts as a crossing.
- **Spur cleanups** (`builder_solid.rs`, `heal.rs`): both kept one seam per face and stripped the other as an out-and-back spur. They now keep one at each tip. The boolean's cleanup also accepts a rim made of several edges. That part is #3205's change, written the same way; whichever lands second drops its copy.
- **Line against surface** (`span_index.rs`): a line that meets a surface exactly on its side, such as a closed surface's seam, could be missed, because a Newton step that went past the side by rounding was dropped. The step is now held on the side.

These are in one PR because the boolean is right only with all of them.

## Test

- `spline_wall_closed_to_two_tips.rs`: a B-spline ball cut at `x = 2` and `x = 8`, plain and stretched to 1.5 times its height, as built, turned and mirrored. Volumes are compared with the closed form, and points are classified on both sides of the wall.
- The same file fuses a block on to the opening at two cuts: the closed-form volume, seven faces, a closed mesh.
- `a_line_through_a_closed_surface_s_seam_meets_it_there`: 95 lines through a ball's seam each meet it twice. Before, the first one met it nowhere.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
