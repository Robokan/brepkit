## What

A pin cut by a tube fell back to a mesh, although the tube only touches it. The tube has a socket of the pin's own radius in its side, on the pin's axis, and the pin's end sits in the socket.

The tube's outer wall crosses the pin's wall right round the pin. That is a closed section winding once round the pin's cylinder, and it touches the pin's seam at one vertex. The splitter walked this ring into the wall's outer wire as a detour, from one copy of the vertex to the other a period along. It also kept the ring as a hole of the same piece, so each of the ring's edges was used twice by one face. The result was refused ("inner wire crosses the outer wire", a bad Euler count), and the cut fell back to a mesh.

## How

After `split_face_2d`, `fill_images_faces` checks each piece for a hole that its outer wire also runs, the other way round, as one run of edges. The run must start and end at different (u, v) points, a period apart, which means it is a ring round the face and not a patch. Such a piece splits into the two bands the ring parts:

- One band takes the outer wire from the ring's end until it reaches the ring's start, then the ring.
- The other takes the rest of the outer wire, then the hole, which runs the ring the other way.

Each band's wire must close up in (u, v). Otherwise, or when the piece has other holes, the piece is left as it was.

## Tests

`crates/io/tests/pin_in_a_socket_cut.rs` reads the pin and the tube from STEP. The files were written by brepkit's own writer. The test cuts the pin by the tube and checks:

- the result is valid, with two planes and two cylinder faces;
- the two bands' area is the pin's wall area, within 1e-6;
- the mesh is watertight, and its volume is the pin's within 1e-3.

Without the change, the cut falls back to a mesh and the face counts fail.

The test reads the volume from the mesh: `solid_volume` reads the two bands 1.6% too large (102255.6 for the pin's 100616.9), although their areas sum to the wall's exactly. That looks like a separate fault in the volume of a cylinder face bounded by a B-spline ring, and it is not touched here.

Algo, operations and io tests pass, and clippy and fmt are clean.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
