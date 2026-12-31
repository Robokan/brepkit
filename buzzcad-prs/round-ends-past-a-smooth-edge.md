Two rounds of one smooth edge can meet where both walls change. An example is a diamond bar that runs straight and then round a bend: the edge's two planes run on as two cones. When the edge is tangent there only to a file's digits, the two rounds end their contacts the radius times the kink apart, about 2e-7 at r = 5.

Contact ends made on one face already share a vertex within 1e-6. Here the ends lie on two faces, on the edge those faces share. The first face's trim splits that edge, so its vertex is already in the second face's wire, but the second face matched it only within 1e-7 and made its own. The rounds' end sections were then not shared, and a face of no width closed the gap between them. On B-spline walls, the edges of that face, 2e-7 long, also failed the validity check.

## The change

`SplitScope` now records the first vertex the blend can have made. Where the edge shared by the two faces is smooth, a contact's end matches such a vertex on it within 1e-6, as it does one made on its own face.

Two things still match at 1e-7 only:

- The input's own vertices. A round just short of its limit ends that close to a corner it does not reach.
- Ends on a sharp edge. Two rounds whose radii differ by a hair end there at two depths. `rounds_of_nearly_one_radius_meet_along_their_crease` covers this.

## Test

`rounds_with_other_walls_on_each_side_end_at_one_vertex` in `crates/operations/tests/fillet_tangent_kink.rs` rounds the outer edge of the bent bar at r = 1 and 5. The kink is 0 and 4e-8 either way, and the bar is as built, turned, and mirrored. It checks the face count, validity, a watertight mesh, and the volume taken off against its closed form. Without the change it fails with 13 faces for 12.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
