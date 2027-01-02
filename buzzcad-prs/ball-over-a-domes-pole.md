## Problem

A dome whose wall is one B-spline face, closed round its axis and run together to a pole, fused with a ball standing over that pole. The result could be the two solids side by side, valid, with the overlap counted twice. With the wall's parameter round the axis stored second, the sections were all read as lying off the face and dropped, so nothing was cut. The same misreading made an intersection come back empty and a cut change nothing.

With that parameter stored first, the sections were kept, but the cut wall could not be split and the boolean fell back to a mesh.

## Cause

- `SpanTrim` tells whether a point of a B-spline surface lies on its face by counting wire crossings along a ray, and allows for a wall closed in `u`. A wall closed in `v` alone went to the point-in-polygon reading, where a rim winding the wall encloses nothing.
- `band_stack` cuts a wall into bands between two rims, or between a rim and a cone's apex. A B-spline wall that closes to a pole was neither.
- A seam stored as an arc of an ellipse was refused, and an open arc walked backwards was sampled the long way round.
- A rim made of several arcs had its direction turned over twice when its first arc was walked backwards.

## Fix

- `SpanTrim` reads a wall closed in `v` alone with its parameters swapped.
- `band_stack` takes a B-spline wall's pole as it takes a cone's apex.
- A band's seam can be a circle's or ellipse's arc, and the points along a rim's piece are read the way the face walks it, by one helper that both band builders use.

## Tests

`crates/operations/tests/ball_over_a_dome_pole.rs`: half an ellipsoid whose wall is one rational B-spline face, with a ball of four B-spline quarters over its pole. The wall is stored closed in either parameter, with its seam as a spline or an ellipse, running up or down, and its rim whole or in two arcs. Each is fused as built, turned and mirrored, and cut and intersected as built. Volumes are compared with the integral of the discs. A unit test checks that a pointed hood holds the same points whichever parameter runs round it. All of them fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
