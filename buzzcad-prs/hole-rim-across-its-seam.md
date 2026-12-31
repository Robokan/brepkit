The rim of a freeform hole could not be rounded where the hole's wall is one B-spline face closed on itself. The fillet was refused by the incidence audit ("result edge has 1 uses") or with a trimming failure.

## Cause

Three things, each enough to refuse the round:

- The round's contact is cut where it crosses the wall's seam, but only for walls that close in `u`. A B-spline wall that closes in `v` kept its seam whole beside the contact.
- A rim read from a file is an interpolated curve and turns slightly at its vertex. The round's last section then lands a few microns from its first, and the contact was taken for an open one.
- The search for the crossing looked on one side of the contact's start only, and wanted the seam within 1e-4 of the contact. A small round can cross the seam just before the contact's end, and a stored seam can stand a few microns off its own wall.

## Change

- A contact is cut at the seam of a wall that closes in either direction.
- A closed round's last section is made its first where the two are apart by no more than a hundredth of the radius and a twentieth of the step before it.
- The crossing is looked for on both sides of a closed contact's start. The seam may stand off the contact by twice what it stands off its own surface, up to 1e-2.

## Tests

`fillet_hole_rim_across_its_seam.rs` rounds the rim of a freeform hole in the side of a rod, straight and tapered, with the seam in three places and the rim stored exactly or 2e-3 off its faces, as built, turned and mirrored. The volume taken off at two radii gives the limit for a small round, which is compared with the corner's section integrated along the rim. All three tests fail without the change.

Not fixed: a rim that turns by more than about half a degree at its vertex. Most are refused, but on one such rim a round of radius 2 comes back as an invalid solid, as it did before this change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
