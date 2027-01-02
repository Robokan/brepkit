## What

Fusing a pin into the hollow round end of a bar, so that it fills the hollow, could come back invalid or fall back to a mesh, depending on the angle the parts stand at.

## Why

The pin's rim lies in the plane of the bar's cap. Half of it runs along the cap's own edge and the other half lies off the cap, so the rim meets the cap along that half alone. The bar's sides only touch the circle, at the two corners where it leaves the cap. Whether a touch reads as a crossing depends on the last digits of the coordinates, so the rim was split at both corners, at one, or at neither. Split at neither, the whole circle became a section of the cap, which then covered the hollow twice over.

## Fix

A circle that runs along a plane face's own boundary for part of its turn, and lies off the face for all the rest, is now split where the boundary's own arcs end, if the crossings found with its edges miss one of those corners. Where they have every corner, the split is as before. The rest of the turn is checked stretch by stretch: one that lies inside the face, or cannot be read, leaves the circle to the code that splits it today. So does a face with edges other than lines and circle arcs.

## Tests

`pin_filling_a_bar_end.rs` fuses a pin into the end of a bar at 30 angles far from the origin, every other one mirrored:

- a bar as wide as the pin, with the pin's seam on either corner of the hollow and at five places off them;
- a pin taller than the bar;
- a bar wider than the pin, as a guard: this one passes without the change too.

Each result is valid and watertight, and has the closed form's volume and the expected number of faces. The first two fail without the change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
