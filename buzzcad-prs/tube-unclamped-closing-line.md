## What

A boolean of a tube and a block fell back to a mesh. The tube's wall is one B-spline face that closes round u. Its knots across u are unclamped: they start one knot before the clamp (`-1.0133, -1.0 ×5, …` at degree 5), as some STEP writers write them.

#2943's retry splits such a wall in two before trying the boolean again. The split first proves that the wall's seam lies on the line where the surface closes (`seam_on_closing_line`). It read that line as the first row of control points. That row is the surface's boundary only where the knots across it are clamped, so an unclamped wall returned "not proved". The wall was never split, and the intersect fell back to a mesh of 56 planes.

## How

The closing line is now the surface's iso-curve at the start of the closed direction's domain. Each column of control points across that direction is blended, in homogeneous coordinates, with the basis functions there, and gives one control point of the line, with its weight. With clamped knots only the first basis function is non-zero, and the line is the first row, as before. The proof that follows is unchanged: the seam must still meet the line's ends and match it, as one straight segment or the same B-spline.

## Tests

`crates/io/tests/unclamped_tube_intersect.rs` reads the tube and the block from STEP. The files were written by brepkit's own writer, and the surface keeps its unclamped knots. The test intersects them and checks:

- the result keeps its B-spline face, its cylinder face and four planes (the mesh fallback leaves only planes);
- its volume is within 1e-4 of a reference kernel's 3058.5076.

Without the change the test fails with "fell back to a mesh". Operations and io tests pass, and clippy and fmt are clean.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
