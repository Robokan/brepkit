## What

A boolean whose section runs along part of a B-spline rim could be refused, falling back to a mesh, when the rim has a split point the section does not.

## Why

Such a section is split to match the rim's pieces and joined with them. Two things could stop that:

- The rim's pieces are walked from the section's start vertex. Where the section starts part way along the rim, the rim runs off from that vertex both ways, and only the first piece found was followed. When that was the wrong one, the walk ended at the rim's far end and nothing was joined.
- The proof that a piece of the section and a piece of the rim are one curve cuts each curve at its split points. A split point whose parameter rounds past the curve's domain by one unit in the last place was refused.

The section then stayed one edge beside the rim's pieces, and the two bounded a sliver with no area. No point of it is clear of its edges, so the boolean gave up.

## Fix

The rim is walked each way from the section's start. A cut that rounds past the curve's domain by a few units in the last place ends on the curve's own end; one further past it is still refused.

## Tests

- `a_section_along_the_middle_of_a_split_edge_links_whichever_way_it_runs`: a section along the middle of a split cubic edge, run forward and back, upright, turned and mirrored, joins all three pieces beside it.
- `a_cut_rounded_past_the_domain_ends_on_the_curve_s_end`: both ends of the domain, one unit past and 1e-12 past.

Both fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
