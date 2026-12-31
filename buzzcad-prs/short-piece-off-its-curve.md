A STEP file can keep an edge that is a very short piece of a longer B-spline curve, with vertices that stand off the curve by more than the edge's tolerance (the file's own vertex tolerance covers the gap). One such edge was 0.07 long on a curve about 10 long, its vertices 1.2e-4 and 2.2e-3 off it.

`EdgeCurve::domain_with_endpoints` takes a piece's ends at the vertices' projections only within 1e-4 of the curve. Past that it returned the whole domain, so this edge ran 3.8 and 5.6 past its two vertices. The validity check then reported "its curve misses its start vertex" on the input, and on the result of every later operation, including a fillet at the far side of the part.

## The change

On an open curve, both ends now also read at their projections when all of these hold:
- the edge is under 1 long;
- the vertices lie within a twentieth of the edge's length of the curve, and within 1e-2;
- the whole curve, run either way, misses one of the vertices by more than a hundred times that distance, and by more than the edge's length;
- the span between the projections is as long as the edge, to a tenth.

Anything else reads as before. The limit on length matters: a boolean's own pieces of a traced intersection, 2 to 50 long, can stand as far off, and reading those so made a fuse of two B-spline bodies fall back to a mesh.

## Test

`a_short_piece_with_both_vertices_off_the_curve_reads_as_the_piece` in `crates/topology/src/edge.rs` takes a piece of a cubic with its ends moved off by those distances, in both directions, as it is, turned and moved, and mirrored. It also checks that a piece whose vertices stand a third of its length off still reads whole, and so does a longer piece. It fails without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
