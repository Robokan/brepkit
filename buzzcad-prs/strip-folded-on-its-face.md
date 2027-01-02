## What

Merging coplanar faces could return an invalid solid, or refuse a merge it could make, when one of the faces lies folded back on another.

## Why

A boolean can leave a strip of a plane lying on the face beside it and facing the other way: a fold of no thickness. The merge turned every member's wires to wind the same way round, which is right for faces that face the same way, however their wires were stored. A folded strip faces the other way, so it was turned over, and its edges no longer cancelled those of the face below.

## Fix

Each member is now wound by the way it faces, read from its plane's normal and its flag:

- one that faces as the first member does winds as the first does, as before;
- one that faces the other way winds the other way round, so it cancels with what it covers.

The merged loops keep the way round they come out with. An outer loop that winds against the first member is what is left of a folded strip, and becomes a face that faces the other way. A hole that winds the same way as its outline leaves the faces as they were.

## Tests

- `a_strip_folded_back_on_a_plane_comes_off_it` merges a 3 by 1 rectangle with a 1 by 1 strip folded back on it. The strip is stored on either plane, with its flag set or not, and comes first or second. Each merge gives one face of area 2. It fails without the change.
- `a_plane_stored_facing_away_joins_the_face_beside_it` now also takes a wire left running the wrong way for its face, which the merge has to put right. It passes with and without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
