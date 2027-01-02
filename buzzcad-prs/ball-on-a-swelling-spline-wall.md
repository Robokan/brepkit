## Problem

A ball is fused over the end of a barrel whose wall is one B-spline face closed round its axis, and the wall swells between its rims. The result validates, but its volume is wrong: where the section winds the wall, the wall is cut into bands, and each band's seam was given a straight line between its two rims. The wall's own seam bends, so the line stands up to 1.7 off the face on a barrel 30 long, and the face is measured and meshed out to it.

The splitter's other way of cutting a wall into bands already carried the face's own seam curve over.

With the far rim stored in pieces, one of them ending a few thousandths short of its vertex (as a file's fit can), the same fuse fell back to a mesh. The band code reads each piece's run round the wall, and a piece walked against its curve, with one end off the curve, was read the way it is stored. The rim then did not add up to a turn.

## Fix

- Both ways of cutting a wall into bands now take a band's seam from one helper: a line on an analytic surface, and on a B-spline wall the face's own boundary curve along the seam.
- The pieces of a rim are read the way the face walks them (`traversal_domain_with_endpoints`).

## Tests

`crates/operations/tests/ball_on_a_swelling_spline_wall.rs`: the barrel and the ball fused, cut and intersected, with the ball turned two ways, as built, turned and mirrored. Each volume is compared with the integral of the discs, each edge of the wall is checked to lie on it, and the mesh is checked closed. The second test stores the far rim in two and three pieces, whole and 2.5e-3 short of the vertex. Both tests fail without the change: the first on an edge 1.7 off the wall, the second on the mesh fallback.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
