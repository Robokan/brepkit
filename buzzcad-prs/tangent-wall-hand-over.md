Stacked on #2985 (a walked contact's pcurve within a wider band) and #2994 (a B-spline piece ending just short of its curve's end). The corner needs both. This branch carries their commits, and its last commit is this change.

## What

Rounding the whole outline of a boss's top face failed with a corner failure, although every edge of the outline but one meets the next smoothly.

Each edge of the outline lies between the top face and a different wall. Round the boss's foot the walls are B-spline faces tangent to the plate and to each other. So where two edges of the outline meet, the two rounds run on into each other, and their walls meet tangentially along an edge the fillet leaves as it is.

Where that edge does not lie in the corner's cross-section plane, the ball's contact on the walls crosses it off that section, before the corner on one round. Each round was walked alone up to the corner, so one of them carried its contact past its wall, on the B-spline surface's extension beyond the face:

- the stripe's residual check read that contact against the surface's domain, where the projection stops, and refused the stripe;
- read against the extension the stripe builds, but its contact still ends off its wall, and the wall's trim failed.

## How

- **Residual check.** `check_stripe_residuals` reads a contact past a B-spline face's end against the surface's extension, where the walker rolled the ball (`onto_extension`: Gauss-Newton steps from the domain's projection that are not held to the domain).
- **Hand-over.** A new pass, `tangent_hand_over::hand_over_at_tangent_walls`, runs after the stripes are computed. It looks at each corner where two rounds meet with their spines running on into each other, their walls distinct, and the walls tangent along the corner's third edge. There it solves for the section through the crossing: the ball resting on the shared face and on the third edge, tangent to both walls there (a bisection along the edge). The round reaching past that section is cut back to it, and the other is carried on to it through the sections it rolls through past its end (`Stripe::beyond`). Both bands are rebuilt through their new sections.
- Both rounds then end on one section, and the builder shares that cross-section edge between them, as it already does for two rounds meeting tangentially.
- A corner where the crossing lies on the corner's own section, or where either round cannot reach it, is left as it was.

## Tests

`crates/io/tests/fillet_hand_over_at_tangent_walls.rs` reads the boss from STEP, written by brepkit's own writer. It rounds the outline's six edges at r = 10 and checks:

- the result is valid, with 42 faces;
- its volume is a reference kernel's within 3e-5.

Without the change, the fillet fails at the corner.

The outline's one sharp corner leaves a few open edges when the result is tessellated. Those come from the corner patch there, and they appear with that corner's two rounds alone, without this change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
