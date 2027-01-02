//! Balls joined in a row, as some STEP writers give them: each ball one face
//! in a frame of its own choosing, its seam an edge the loop runs out and
//! back. The rim two balls share is in two pieces, since their seams end on
//! it at different places. On an end ball the seams run to the frame's
//! poles; on a ball between two others one seam joins two rims whose planes
//! lean. Such a face read in the file's frame measured as the small cap past
//! its rim, and its mesh ran over the wrong side.

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used)]

    use std::f64::consts::PI;
    use std::fmt::Write as _;

    use brepkit_io::step::read_step;
    use brepkit_math::mat::Mat4;
    use brepkit_math::vec::{Point3, Vec3};
    use brepkit_operations::boolean::{BooleanOp, boolean};
    use brepkit_operations::measure::solid_volume;
    use brepkit_operations::primitives::make_sphere;
    use brepkit_operations::tessellate::{is_watertight, tessellate_solid};
    use brepkit_operations::transform::transform_solid;
    use brepkit_operations::validate::validate_solid;
    use brepkit_topology::Topology;
    use brepkit_topology::explorer::solid_faces;
    use brepkit_topology::solid::SolidId;

    const R: f64 = 10.0;
    const APART: f64 = 12.0;

    /// Writes STEP entities one at a time, each numbered as it is added.
    #[derive(Default)]
    struct Step {
        body: String,
        last: usize,
    }

    impl Step {
        fn add(&mut self, entity: &str) -> usize {
            self.last += 1;
            writeln!(self.body, "#{} = {entity};", self.last).unwrap();
            self.last
        }

        fn triple(&mut self, kind: &str, v: [f64; 3]) -> usize {
            self.add(&format!(
                "{kind}('',({:.15E},{:.15E},{:.15E}))",
                v[0], v[1], v[2]
            ))
        }

        fn vertex(&mut self, p: Point3) -> usize {
            let p = self.triple("CARTESIAN_POINT", [p.x(), p.y(), p.z()]);
            self.add(&format!("VERTEX_POINT('',#{p})"))
        }

        fn frame(&mut self, at: Point3, axis: Vec3, x: Vec3) -> usize {
            let at = self.triple("CARTESIAN_POINT", [at.x(), at.y(), at.z()]);
            let axis = self.triple("DIRECTION", [axis.x(), axis.y(), axis.z()]);
            let x = self.triple("DIRECTION", [x.x(), x.y(), x.z()]);
            self.add(&format!("AXIS2_PLACEMENT_3D('',#{at},#{axis},#{x})"))
        }

        /// The great circle arc on the ball about `c` from `p` to `q`.
        fn meridian(
            &mut self,
            c: Point3,
            (p, vp): (Point3, usize),
            (q, vq): (Point3, usize),
        ) -> usize {
            let x = (p - c).normalize().unwrap();
            let axis = (p - c).cross(q - c).normalize().unwrap();
            let frame = self.frame(c, axis, x);
            let circle = self.add(&format!("CIRCLE('',#{frame},{R:?})"));
            self.add(&format!("EDGE_CURVE('',#{vp},#{vq},#{circle},.T.)"))
        }

        /// The face of the ball about `c`, in a frame about `axis`.
        fn ball_face(&mut self, c: Point3, axis: Vec3, x: Vec3, uses: &[(usize, bool)]) -> usize {
            let uses: Vec<String> = uses
                .iter()
                .map(|&(edge, forward)| {
                    let sense = if forward { "T" } else { "F" };
                    let id = self.add(&format!("ORIENTED_EDGE('',*,*,#{edge},.{sense}.)"));
                    format!("#{id}")
                })
                .collect();
            let wire = self.add(&format!("EDGE_LOOP('',({}))", uses.join(",")));
            let bound = self.add(&format!("FACE_BOUND('',#{wire},.T.)"));
            let frame = self.frame(c, axis, x);
            let ball = self.add(&format!("SPHERICAL_SURFACE('',#{frame},{R:?})"));
            self.add(&format!("ADVANCED_FACE('',(#{bound}),#{ball},.T.)"))
        }

        fn finish(mut self, faces: &[usize]) -> String {
            let faces: Vec<String> = faces.iter().map(|f| format!("#{f}")).collect();
            let shell = self.add(&format!("CLOSED_SHELL('',({}))", faces.join(",")));
            self.add(&format!("MANIFOLD_SOLID_BREP('',#{shell})"));
            format!(
                "ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\n{}ENDSEC;\nEND-ISO-10303-21;\n",
                self.body
            )
        }
    }

    /// The rim two neighbouring balls share, in two pieces: `a` to `b` and
    /// `b` to `a`, both about the way from the first ball to the second.
    struct Rim {
        a: (Point3, usize),
        b: (Point3, usize),
        ab: usize,
        ba: usize,
    }

    impl Rim {
        fn new(step: &mut Step, from: Point3, to: Point3, up: Vec3, at: [f64; 2]) -> Self {
            let along = (to - from).normalize().unwrap();
            let x = (up - along * up.dot(along)).normalize().unwrap();
            let y = along.cross(x);
            let centre = from + (to - from) * 0.5;
            let r = (R * R - 0.25 * APART * APART).sqrt();
            let point = |t: f64| centre + x * (r * t.cos()) + y * (r * t.sin());
            let [a, b] = at.map(point);
            let (a, b) = ((a, step.vertex(a)), (b, step.vertex(b)));
            let frame = step.frame(centre, along, x);
            let circle = step.add(&format!("CIRCLE('',#{frame},{r:.15E})"));
            let ab = step.add(&format!("EDGE_CURVE('',#{},#{},#{circle},.T.)", a.1, b.1));
            let ba = step.add(&format!("EDGE_CURVE('',#{},#{},#{circle},.T.)", b.1, a.1));
            Self { a, b, ab, ba }
        }
    }

    /// Three centres a step apart, the row turning by `bend` at the second,
    /// all turned by `turn` about a slanted axis.
    fn centres(bend: f64, turn: f64) -> ([Point3; 3], Vec3) {
        let m = Mat4::rotation_z(turn) * Mat4::rotation_x(0.7 * turn);
        let second = Point3::new(APART, 0.0, 0.0);
        let third = second + Vec3::new(bend.cos(), 0.0, bend.sin()) * APART;
        let up = m.mul_point(Point3::new(0.0, 0.0, 1.0)) - m.mul_point(Point3::new(0.0, 0.0, 0.0));
        (
            [Point3::new(0.0, 0.0, 0.0), second, third].map(|p| m.mul_point(p)),
            up,
        )
    }

    /// An end ball's face: its rim, and a seam run out from each end of the
    /// rim's pieces to one pole of a frame across the row.
    fn end_face(
        step: &mut Step,
        c: Point3,
        along: Vec3,
        up: Vec3,
        rim: &Rim,
        forward: bool,
    ) -> usize {
        let pole = (up - along * up.dot(along)).normalize().unwrap();
        let (north, south) = (c + pole * R, c + pole * -R);
        let (vn, vs) = (step.vertex(north), step.vertex(south));
        let to_north = step.meridian(c, rim.a, (north, vn));
        let to_south = step.meridian(c, rim.b, (south, vs));
        let [first, second] = if forward {
            [(rim.ab, true), (rim.ba, true)]
        } else {
            [(rim.ba, false), (rim.ab, false)]
        };
        let uses = [
            first,
            (to_south, true),
            (to_south, false),
            second,
            (to_north, true),
            (to_north, false),
        ];
        step.ball_face(c, pole, along, &uses)
    }

    fn two_balls(bend: f64, turn: f64, at: [f64; 2]) -> String {
        let ([c0, c1, _], up) = centres(bend, turn);
        let along = (c1 - c0).normalize().unwrap();
        let mut step = Step::default();
        let rim = Rim::new(&mut step, c0, c1, up, at);
        let faces = [
            end_face(&mut step, c0, along, up, &rim, false),
            end_face(&mut step, c1, along, up, &rim, true),
        ];
        step.finish(&faces)
    }

    fn three_balls(bend: f64, turn: f64, at: [f64; 2]) -> String {
        let ([c0, c1, c2], up) = centres(bend, turn);
        let mut step = Step::default();
        let one = Rim::new(&mut step, c0, c1, up, at);
        let two = Rim::new(&mut step, c1, c2, up, at);
        let seam = step.meridian(c1, one.b, two.a);
        let across = (one.b.0 - c1).cross(two.a.0 - c1).normalize().unwrap();
        let x = (one.b.0 - c1).normalize().unwrap();
        let faces = [
            end_face(
                &mut step,
                c0,
                (c1 - c0).normalize().unwrap(),
                up,
                &one,
                false,
            ),
            step.ball_face(
                c1,
                across.cross(x),
                x,
                &[
                    (one.ba, true),
                    (one.ab, true),
                    (seam, true),
                    (two.ba, false),
                    (two.ab, false),
                    (seam, false),
                ],
            ),
            end_face(
                &mut step,
                c2,
                (c2 - c1).normalize().unwrap(),
                up,
                &two,
                true,
            ),
        ];
        step.finish(&faces)
    }

    /// `n` balls less the lens each two neighbours share.
    fn row_volume(n: u32) -> f64 {
        let ball = 4.0 / 3.0 * PI * R.powi(3);
        let h = R - 0.5 * APART;
        let lens = 2.0 * PI * h * h * (3.0 * R - h) / 3.0;
        f64::from(n) * ball - f64::from(n - 1) * lens
    }

    fn check(topo: &Topology, solid: SolidId, balls: u32, label: &str) {
        let exact = row_volume(balls);
        assert_eq!(
            solid_faces(topo, solid).unwrap().len(),
            balls as usize,
            "{label}"
        );
        let report = validate_solid(topo, solid).unwrap();
        assert!(report.is_valid(), "{label}: {:?}", report.issues);
        let volume = solid_volume(topo, solid, 0.01).unwrap();
        assert!(
            (volume - exact).abs() < 1e-7 * exact,
            "{label}: {volume} against {exact}"
        );
        let mesh = tessellate_solid(topo, solid, 0.02).unwrap();
        assert!(is_watertight(&mesh), "{label}: the mesh is open");
        let origin = Point3::new(0.0, 0.0, 0.0);
        let drawn: f64 = mesh
            .indices
            .chunks_exact(3)
            .map(|t| {
                let [a, b, c] = [t[0], t[1], t[2]].map(|i| mesh.positions[i as usize] - origin);
                a.dot(b.cross(c)) / 6.0
            })
            .sum();
        assert!(
            (drawn - exact).abs() < 5e-3 * exact,
            "{label}: drawn {drawn} against {exact}"
        );
    }

    /// Bend, turn, and where on each rim its two vertices stand. The second
    /// row is the first's mirror image.
    const ROWS: [(f64, f64, [f64; 2]); 4] = [
        (0.3, 0.0, [0.4, 2.1]),
        (-0.3, 0.0, [PI - 0.4, PI - 2.1]),
        (0.3, 0.9, [0.4, 2.1]),
        (0.8, 2.0, [-1.1, 0.7]),
    ];

    #[test]
    fn two_balls_whose_seams_end_apart_on_their_rim_read_whole() {
        for (bend, turn, at) in ROWS {
            let label = format!("bend {bend}, turned {turn}");
            let mut topo = Topology::new();
            let ids = read_step(&two_balls(bend, turn, at), &mut topo).unwrap();
            check(&topo, ids[0], 2, &label);
        }
    }

    #[test]
    fn a_ball_between_two_others_off_their_line_reads_whole() {
        for (bend, turn, at) in ROWS {
            let label = format!("bend {bend}, turned {turn}");
            let mut topo = Topology::new();
            let ids = read_step(&three_balls(bend, turn, at), &mut topo).unwrap();
            check(&topo, ids[0], 3, &label);
        }
    }

    #[test]
    fn a_third_ball_fuses_onto_two_read_balls() {
        // Past a bend of 0.5 the middle ball is left less two caps that stand
        // on no common axis, which every outline of it winds round.
        let bent = [0.0, 2.0].into_iter().flat_map(|turn| {
            [[0.4, 2.1], [-1.1, 0.7], [PI - 0.4, PI - 2.1]]
                .into_iter()
                .flat_map(move |at| [(0.8, turn, at), (-0.8, turn, at)])
        });
        for (bend, turn, at) in ROWS.into_iter().chain(bent) {
            let label = format!("bend {bend}, turned {turn}, rim at {at:?}");
            let mut topo = Topology::new();
            let ids = read_step(&two_balls(bend, turn, at), &mut topo).unwrap();
            let ball = make_sphere(&mut topo, R, 32).unwrap();
            let c = centres(bend, turn).0[2];
            transform_solid(&mut topo, ball, &Mat4::translation(c.x(), c.y(), c.z())).unwrap();
            let row = boolean(&mut topo, BooleanOp::Fuse, ids[0], ball).unwrap();
            let volume = solid_volume(&topo, row, 0.01).unwrap();
            let exact = row_volume(3);
            assert!(
                (volume - exact).abs() < 1e-7 * exact,
                "{label}: {volume} against {exact}"
            );
            assert_eq!(solid_faces(&topo, row).unwrap().len(), 4, "{label}");
            let report = validate_solid(&topo, row).unwrap();
            assert!(report.is_valid(), "{label}: {:?}", report.issues);
        }
    }
}
