## What

A boolean between a bore and a part with a long B-spline edge now finds every place they meet. Rounding a long plate's rim over a bore near its nose works as a result; before, `fillet_v2` refused it.

## Why

A plate 800 long ending in a half circle of radius 32 can have its whole outline as one B-spline edge. The bore's rim crosses that edge four times within a few hundredths of its length. Three places read such an edge too coarsely:

- **The section.** A plane face was read by sixteen samples of each curved edge, which cut its nose off. The bore's circle was dropped there, or lost one of its arcs.
- **The crossings.** An edge's crossings with a surface were looked for between evenly spaced samples. A bore smaller than the step went in and out unseen.
- **The corner.** Where a cut piece's pcurve sits slightly off its ends, its heading is read from its chord. Round a tight bend that is tens of degrees off, so the loop walk took the edge's own next piece for a turn and passed the section leaving there.

## How

- A plane face with a B-spline edge is read by its exact region when a circle is split into arcs. The test for whether a point lies on a plane face now also accepts a point its exact region holds. The exception is a circle that is the wall's own rim: its cap lies on the plane face, and the coplanar phase already draws that arc whole.
- Between two samples on one side of a surface, the edge's speed bound says whether it can have reached the surface and come back. Where it can, the stretch is halved until it cannot, or until a sample on the other side turns up. The search is capped at 4096 looks for an edge.
- Two boundary pieces cut from one B-spline run straight on through their cut. That does not apply at a knot where the curve may kink.

The three are in one pull request because the same cut needs them together.

#3140 adds a test of its own for a B-spline edge's chords where a circle is split into arcs. The exact region here answers the same question, so whichever of the two lands second drops that test.

## Tests

- `fillet_bore_at_a_rounded_nose.rs` rounds the plate's rim at radii 19 and 20 over a bore at two places, and once turned and once mirrored. The expected volume is the plate rounded without the bore, less the material over the bore's disc, worked out from the distance to the outline. Results agree within 2 cubic units of about 2.9 million.
- `a_long_spline_crosses_a_small_bore_twice` puts a bore of radius 1.5 at 23 places along an edge 1500 long.
- `a_spline_edge_runs_on_through_its_cut_where_a_piece_is_read_by_its_chord` checks the corner.

Each test fails without the change it covers.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
