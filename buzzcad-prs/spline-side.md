## What

Fusing an arm with the disc its end wraps round left extra faces on the disc, and for some positions of the disc's seam fell back to a mesh, when the arm's sides are B-splines leaving the rim close to its tangent.

## Why

Where two faces lie on one plane, each side of one is clipped to the other, and a B-spline side is clipped by its chords. A side that leaves a round rim close to the tangent passes just outside the disc, but its first chord cuts across it. That chord's middle lies inside the disc, so the chord was kept as a section and divided the disc's cap where no other face meets it.

The edge-edge search has the same weakness. Two edges that leave one vertex close together have sample chords that cross where the curves do not. Where no meeting was found on the curves, the place read from the chords was kept as a crossing, and both edges were split there.

## Fix

- A run of a B-spline side with no known crossing at both its ends is dropped where the curve itself, at the run's middle, lies outside the other face.
- A chord crossing that cannot be refined on the curves is dropped when the curves keep apart there by more than the largest tolerance an edge can take (1e-3). Nearer misses, such as a file's own gaps, are kept as before.

The two go together: `halves_of_a_closed_spline_wall_fuse_exactly` has a false edge-edge crossing that was hidden by the false sections, and it falls back to a mesh with the first change alone.

## Tests

- `arm_round_a_disc.rs` fuses such an arm with its disc, for three angles between the sides and the rim's tangent and four positions of the disc's seam, with and without bores. Each case runs as built, turned, mirrored, and both. The volume is compared with the closed form to 1e-9 and the face count is checked. It fails on main.
- `chords_that_cross_where_the_curves_do_not_are_no_crossing` reads two nested parabolas whose chords cross, in both orders, and a pair that does cross once. It fails on main.
- The whole workspace's tests pass on the branch.

Sides that leave exactly along the tangent still fall back in some turned positions. That is a different fault and is not addressed here.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
