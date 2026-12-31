## What was wrong

The march of two B-spline patches keeps a thin margin, 0.1% of the parameter range, from each side of a patch. When a march stops in that margin, its end is moved to the side beside it.

A section can enter the margin beside one side, run along it without reaching it, and leave through the next side. The solve for the side beside it then finds no point, and the section ended where it entered the margin. A shallow approach makes that a long way: in the new test the section lost up to a tenth of its length.

In a boolean, such a section dangles short of the faces' shared edge, the face is not split, and the operation falls back to a mesh.

## The change

When no point on the side beside the end is found, `finish_chain` carries the section on. It steps one parameter toward each of the other sides in turn and solves for the rest at each step. A run is taken only if it stays in the margin and keeps its direction. The shortest one that reaches its side is used, and if none does, the section ends where it did before.

## Tests

`a_curve_beside_a_side_runs_out_through_the_next` crosses two bowed sheets along a known curve, at four slopes and with the patches in either order. It checks that there is one section, that it runs over the whole width, and that every point lies on the known curve within 1e-5. Without the change the section stops at 8.99 of 10.

I also scanned 960 such shapes, varying the slope, bend, distance from the side, crossing angle and step. 888 of them stopped short before, and all reach the side now.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
