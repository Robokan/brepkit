## What was wrong

A block's side runs from a flat on round an arc, smoothly, with a seam between the two. Round three edges together: the bottom's line and arc, and the top's line alone. The bottom's two rounds meet on one section, which ends on the seam's lower end. The top's round stops at the seam's upper end.

An end like the top's closes with a patch that runs along the seam, so the trim would not split a seam that touches one. That was asked of the whole edge, so the bottom's contacts could not split it either, though they end at its far end. Each made its own vertex there, 2e-13 apart, and its own copy of the arc they share. A face with no area was left between the two.

The result passed validation. The measured volume was wrong, because the empty face is read as a B-spline patch: on one part a round *added* 9 mm³.

## The change

`BoundarySplitPolicy::on_spoke` takes the point of the split, and refuses it only on the half of the edge beside the end that needs it whole.

## Tests

`fillet_rounds_share_a_seam.rs` rounds the three edges at three radii, each as built, turned and mirrored. It checks the faces (10; 11 without the change), the closed mesh, and the volume against its closed form.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
