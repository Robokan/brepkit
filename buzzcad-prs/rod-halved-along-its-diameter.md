## What was wrong

Take a rod whose rims are two half circles each, as some STEP writers store them, and cut it with a box whose side runs through the rims' vertices. The cut fell back to a mesh.

The section across each end disc is the disc's diameter. It runs between the two vertices that the rim's halves share, so it lies on the chord of each half. A section on an arc's chord was read as the arc itself and dropped, so the discs stayed whole while the rod's wall was split.

## The change

An arc's chord now counts as the edge only in two cases: the section is the cutting solid's own straight edge, or its middle lies on the arc. The first case is the one the rule was written for, a D's flat across a disc's rim, where keeping the section split the disc a second time.

## Tests

`disc_cut_along_its_diameter.rs` halves a rod along its axis, cuts half of it away from one end, and cuts it with a tool flush with both its ends. Each is run as built, turned and mirrored, and compared with the exact volume. The first two fail without the change. The third passes before and after, and guards the case the old rule covers.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
