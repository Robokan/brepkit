A straight edge between two planes could not be rounded where its corner on a B-spline wall is stored a few 1e-6 off the planes. STEP files store corners like that. The fillet was refused with "wire crosses itself" or a trimming failure.

## Cause

- The round was drawn along the edge as stored, from corner to corner, so it leaned off both planes and its contacts missed the edges it should end on.
- Where a round ends on a curved wall, each contact had to end within 1e-6 of the corner edge there. An edge that starts at such a corner stands farther off than that. The round was then closed square at the corner instead of run on to the wall.

## Change

- The round between two planes follows the line the planes meet in, where the edge's stored ends are within 1e-4 of it. Two such rounds that share a corner are left where they are and go on meeting at the stored one, so `corner_beside_its_planes.rs` passes as before. A round with a curved side is found on the faces themselves, so a straight one that meets it is moved like one that ends alone.
- A contact may end off the corner edge by as much as that edge stands off the faces it bounds, up to 1e-4, the allowance the trim already has.
- Where the corner edge stands off the curved wall, the contact ends where it crosses the edge, as a torus round's contact does, since the trim splits that edge.

## Tests

`fillet_corner_off_its_planes.rs` rounds a plate's straight edge that ends on a leaning B-spline wall, its corner moved by 2e-6 in five directions, at three radii, as built, turned and mirrored. The volume taken off is compared with an integral over the round's section. All three tests fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
