## What

A walked round's contact on a B-spline wall gets a pcurve through `pcurve_along`, which fits a cubic within a band of the fit (1000 times it). This change adds a wider retry for two cases that miss that band:

- A contact cut back to a tilted cap ends on the cap's edge. A file's edge stands off the wall by its tolerance, 1.4e-4 on a part 27 long, which is past the band. With no pcurve the fillet failed: "trimming failure".
- A contact cut at its wall's seam leaves pieces that no cubic follows within the fit. The mapped rebuild gave each piece a line in the wall's parameters, read at another rate than the edge. At its middle that line stood 545 off the edge, and validation refused the result.

## How

`pcurve_along_within` is `pcurve_along` with two more inputs:

- `spread`: how far off the fit the curve may stand.
- `image_fallback`: when no cubic follows the curve, it takes the polyline through the curve's image at the densest sampling. The polyline is set at the curve's own parameters, so it is read along the curve at the same rate. A curve crossing a pole does not take it.

`pcurve_along` itself is unchanged: it calls the new function with a spread of 1000 and no fallback.

The fillet builder's walked contacts, and the trimmer's mapped rebuild of a piece, try `pcurve_along` first. Only then do they retry with a spread of 1e4 and the polyline fallback.

## Tests

`crates/io/tests/fillet_walked_rounds_cut_to_caps.rs`, with two parts written by brepkit's own STEP writer:

- A part 27 long, its four B-spline edges along two tilted caps rounded at r = 0.2. Without the change: `TrimmingFailure`.
- A plate 300 thick, its B-spline outline rounded at r = 20 on both rims. Without the change, validation fails: the edge's 3D curve deviates 5.45e2 from its pcurve.

Both pass with the change. Blend and io tests pass, and clippy and fmt are clean.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
