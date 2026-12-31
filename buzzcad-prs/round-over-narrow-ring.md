## What was wrong

The rim of a bore was refused where the flat ring round its mouth is narrower than the round: "the fillet's contact at spine t = 0.000 would land past its face". The walking engine already rolls the ball on the ring's other circle when that circle is one closed edge. It does not when the circle is several edges, as it is where another part of the solid stands against some of it.

## The change

`fillet_narrow_ring.rs` is a fallback, tried after the rim is cut by a ring and before the refusal. It takes one closed circular rim between a flat ring and a wall that turns about the rim's axis (a cylinder, a cone or a B-spline).

- The ball's centre is found in one half-plane through the axis, on the ring's other circle and tangent to the wall.
- The ring goes. A torus patch on each edge of the other circle takes its place.
- The wall is cut back to its contact.

It refuses unless the solid is all material under the ring as deep as the round reaches, and unless the result is valid.

## Tests

`fillet_ring_narrower_than_the_round.rs` builds a sleeve 3 wide with a taller block against its side, so that its outer circle is several edges, and rounds the bore's rim at 5.

- With a straight bore and with a flared B-spline one, the volume taken off is compared with an integral over the depth.
- A ring with a hole under it is refused.
- Both rounds run as built, turned and mirrored, and are checked to be valid and watertight, with one torus face for each edge of the ring's other circle.

The two rounds fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
