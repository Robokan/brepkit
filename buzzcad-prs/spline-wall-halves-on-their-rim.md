## What

Fusing two pieces of one closed B-spline wall, stacked on the rim they were cut along, could not be built exactly and fell back to a mesh.

## Why

The two pieces carry the whole wall's surface and share a closed rim, which files store as a fitted curve a few millionths off the wall. Four steps failed on it:

- The distance of an edge from its surface was never proved on a closed (periodic) surface. The rim therefore kept the default tolerance, which its own fit error exceeds.
- Both ends of a closed curve meet both ends of another, so the comparison of two closed curves could pick the wrong way round and call them two curves.
- The rim of one piece was sampled against the other piece's surface, and the places where its fit error changes sign were read as crossings.
- A section that runs round on a face's own rim was clipped to the samples found inside the face. On the rim, rounding decides each sample, so the section came out in pieces with gaps.

## Fix

- `proved_distance` reads a closed surface as two copies laid end to end, so an edge that runs up to once round never crosses the end of the parameters. An edge that runs round more than once still gets no bound.
- Two closed curves are compared in the direction that keeps them nearer a quarter of the way along. The bound itself is unchanged.
- An edge that also bounds a face on the same B-spline surface makes no crossings with that surface.
- A closed section proved to be one curve with a closed rim of either face is kept whole.

## Tests

- `halves_of_a_plate_on_one_spline_wall_fuse_back` fuses two halves of a plate with one closed spline wall. The rim stands 0, 1e-6 or 4e-6 off the wall and runs either way, and the plate is upright, turned, and turned and mirrored: 18 fuses. Each must be valid, closed, have four faces, and have the volume integrated from the outline. Without the change 14 of the 18 fall back.
- `a_rim_is_bounded_by_its_distance_from_a_closed_wall` checks the proved distance on walls closed in either direction, for rims that start on or cross the seam.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
