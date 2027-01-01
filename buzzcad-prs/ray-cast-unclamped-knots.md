## Summary

`RaySurface::new` declined a surface whose knot vector is not clamped. The classifier then sampled the surface on a grid, which can step over a crossing. On a turned B-spline end with a periodic knot vector, a ray that crossed 0.25 from the rim was read as not crossing at all, and a point inside the part came back as outside it.

The guard was there because the Bezier decomposition once read the end spans of such a knot vector wrongly. #2506 fixed that, so the guard is no longer needed and the patches are now used for these surfaces too. Surfaces with a weight that is not positive are still declined.

## Tests

- `rays_out_of_a_band_with_periodic_knots_cross_it_once` (new): a turned band of radius 1 on periodic knots. 360 rays from inside each cross it once, on the cylinder to 1e-9. It fails on main, where the band is declined.
- `a_ray_through_a_patch_whose_knots_are_not_clamped_is_sure` (new): one crossing, and a count that is not in doubt. The neighbouring test of the grid reading now uses negative weights, since unclamped knots no longer reach the grid.
- `an_unclamped_surface_is_not_ready` is removed: it asserted the old guard.
- Every crate's tests pass on this branch.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
