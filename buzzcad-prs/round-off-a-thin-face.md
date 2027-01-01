## What

A round that runs off a thin face could be built wrong and still pass as valid. Two cases, both in the walking engine:

- **Part of the contact is on the face.** On a wedge 100 long and 2.55 wide at its blunt end, one long side rounded at 2 took off 189 instead of 70.8, and the mesh was open.
- **None of the contact is on the face.** At 2.56 and more on the same wedge, the result had a strip of the top's plane lying beside the part.

## Cause

- Where the wall beyond cuts the round off, a piece of the face is left past it. The trim reads that piece's outline backward, and the orientation pass made it agree with its neighbours by turning its side over. Its plane then faced into the part.
- A contact that lies all off its face gives the trim nothing to cut. Contacts of open rounds were only checked against the face's bounding box.

## Change

- A new plane face wound against its normal has its outline and its side both turned, which keeps it matched to its neighbours. Nothing is turned if a face of the input is wound that way itself.
- A round whose contact lies all off its plane face, and off every other face in that plane, is refused with a planning failure. Only a round that ends alone is judged so: where rounds meet at a corner they trim each other, and the whole contact is not what is left.

## Tests

- `fillet_wider_than_a_wedge.rs` rounds each long side of the wedge at four radii, as built, turned and mirrored, and compares the volume taken off with an integral of the round's height over the triangle. Wider than the whole wedge, the round must be right or refused.
- `fillet_round_past_a_tip.rs` changes. Its slab was too shallow for these radii: the contact lay outside the slab, and the accepted result had a strip of the top's plane up to 16 outside it, with 12 to 17% too much taken off. The test compared growth rates only, so it did not show. It now uses a deeper slab, where the rounds past the tip's bend match the known volume, and asks that the shallow one be right or refused.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
