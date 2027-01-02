window.BENCHMARK_DATA = {
  "lastUpdate": 1798911159708,
  "repoUrl": "https://github.com/Robokan/brepkit",
  "entries": {
    "Boolean perf": [
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f88abfa8e125bc4355deeb5d7b5a0021ed611e8d",
          "message": "fix(algo): drop a closed section lying wholly in a plane face's hole\n\nA bore tilted just off a boss's axis crosses the plate the boss is fused\nto inside the boss's round hole in that face. The exact plane x cylinder\ntrim found no crossings and left the closed ellipse to the sampled\nrestriction, which reads no holes, so it was kept and split the bore's\nwall along a curve no face shared; the wall was dropped and the cut fell\nback to a mesh. A closed section crossing none of the face's edges, holes\nincluded, whose point lies outside the face's exact outline is dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-24T22:35:12-07:00",
          "tree_id": "76df4f9c28832f83aa81df49bf583580b22c5cfe",
          "url": "https://github.com/Robokan/brepkit/commit/f88abfa8e125bc4355deeb5d7b5a0021ed611e8d"
        },
        "date": 1792906704488,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 847878,
            "range": "± 1254",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 925570,
            "range": "± 2309",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11389,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 518232,
            "range": "± 1120",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39476715,
            "range": "± 694937",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "630287eaebf4841187c981993e6c100b1e55be74",
          "message": "chore: point the corpus at the latest replays\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-24T22:35:48-07:00",
          "tree_id": "f71e283d4c6e83f82652f38ca492c85eec6c1f2f",
          "url": "https://github.com/Robokan/brepkit/commit/630287eaebf4841187c981993e6c100b1e55be74"
        },
        "date": 1792906879997,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1015725,
            "range": "± 18150",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1112755,
            "range": "± 3523",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13572,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 649824,
            "range": "± 682",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 45898379,
            "range": "± 95681",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3e2d40694c6a7af6df678b1e565c74f4a69a9507",
          "message": "Merge upstream/main (4.2.8): the fork's fixes as upstream merged them\n\nUpstream merged eleven of the fork's fixes (#2045-#2052, #2054-#2056)\nand released them in 4.2.3-4.2.8, with dependency bumps. Their reviewed\nversions replace the fork's originals: exact planar flux and corner\nshare in the shell orientation readings, the exact ring-face sample,\nthe rim-notch bands, the exact loop areas in the STEP reader and the\nprojection's touching spans. The fork's own work is kept. Workspace\ntests pass; a full corpus replay shows no regressions.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-24T23:29:27-07:00",
          "tree_id": "294bcef2764001a8436bc89252b0fc71beb7fa90",
          "url": "https://github.com/Robokan/brepkit/commit/3e2d40694c6a7af6df678b1e565c74f4a69a9507"
        },
        "date": 1792909908548,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 612814,
            "range": "± 2531",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 683190,
            "range": "± 8136",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8572,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 384496,
            "range": "± 9596",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 31023116,
            "range": "± 211915",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "effd3d8e47829091a99ba611859a25ed579e8529",
          "message": "chore: point the corpus at the merge's replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-24T23:29:50-07:00",
          "tree_id": "12496b6f35265d41a1eae2cd65482bbfd0a798b4",
          "url": "https://github.com/Robokan/brepkit/commit/effd3d8e47829091a99ba611859a25ed579e8529"
        },
        "date": 1792910048007,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 592368,
            "range": "± 5831",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 655960,
            "range": "± 6991",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8214,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 384112,
            "range": "± 3830",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30596328,
            "range": "± 500254",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "41344daef04a5f70af65c88cf6c32c00c7cd4996",
          "message": "feat(operations): two-distance chamfers with a reference face per edge\n\n`chamfer::chamfer_two_on` measures `d1` on each edge's given face and `d2`\non its other face (a distance-and-angle chamfer is `d2 = d1 * tan(angle)`).\nRound rims between a cap and a coaxial wall are cut by the rim chamfer,\nwhich now takes a cap and a wall distance; other edges go to the blend\nengine's chamfer, which takes the reference face per edge\n(`ChamferBuilder::add_edges_asymmetric_on`, `blend_ops::chamfer_v2_on`).\n\nfix(blend): the trimmer keeps a trimmed planar face's holes on the kept\nside; it dropped them, leaving the hole's wall open.\n\nfix(operations): an asymmetric chamfer's ends set each side back by its\nown face's distance; both took the larger, leaving a wedge at each end\n(the volume test had locked that in).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T08:05:14-07:00",
          "tree_id": "821d8d961fd1d9201acface9e9d97fc6cd9dc116",
          "url": "https://github.com/Robokan/brepkit/commit/41344daef04a5f70af65c88cf6c32c00c7cd4996"
        },
        "date": 1792940890636,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1065550,
            "range": "± 2279",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1155239,
            "range": "± 21116",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13417,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 665086,
            "range": "± 6594",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 47814413,
            "range": "± 111198",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "82dc90963e4cb459fcc0fac8738e7bf6aa3127bd",
          "message": "chore: point the corpus at the chamfer replays\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T08:05:19-07:00",
          "tree_id": "8bc67bde918ce65d1108a708c97d0135d6d44a24",
          "url": "https://github.com/Robokan/brepkit/commit/82dc90963e4cb459fcc0fac8738e7bf6aa3127bd"
        },
        "date": 1792941074478,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1059270,
            "range": "± 3434",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1148861,
            "range": "± 3230",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13825,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 668188,
            "range": "± 1151",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 48252314,
            "range": "± 763053",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "602ab705a07be8ea202527d93139beb6e860d03c",
          "message": "docs: the third engine is the main reference for the corpus replay\n\nA case is judged against the third engine's answer where it has one, and\nagainst Open CASCADE's only as the fallback; neither is the truth, and\nthe independent judge (sample points, volume formulas, validity) still\nbreaks ties. The first replay after the switch shifts statuses for that\nreason alone.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T10:11:05-07:00",
          "tree_id": "fa7b2a2509d12fc08215a9bbb8f0cd6caf291d7d",
          "url": "https://github.com/Robokan/brepkit/commit/602ab705a07be8ea202527d93139beb6e860d03c"
        },
        "date": 1792948418975,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 896674,
            "range": "± 1257",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 934593,
            "range": "± 909",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11564,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 529358,
            "range": "± 1558",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39888073,
            "range": "± 219261",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "652cd7af78358c885fcc26c2f22be51718d6b787",
          "message": "docs: judge corpus cases against their stored reference answer\n\nA case is judged against the reference answer stored with it where there\nis one, else Open CASCADE's result; the reference is not the truth, and\nthe independent judge still breaks ties.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T10:33:46-07:00",
          "tree_id": "d10a84d8d915d91d5ca923df24b5f5391415ae81",
          "url": "https://github.com/Robokan/brepkit/commit/652cd7af78358c885fcc26c2f22be51718d6b787"
        },
        "date": 1792949784309,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 856073,
            "range": "± 1094",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 933016,
            "range": "± 18088",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11520,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 527011,
            "range": "± 3067",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39309808,
            "range": "± 95073",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "95150b631a47d1b7c31e21c4ad14df1950bd5b65",
          "message": "docs: judge corpus cases against their stored reference answer\n\nA case is judged against the reference answer stored with it where there\nis one, else Open CASCADE's result; the reference is not the truth, and\nthe independent judge still breaks ties.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T10:11:05-07:00",
          "tree_id": "d10a84d8d915d91d5ca923df24b5f5391415ae81",
          "url": "https://github.com/Robokan/brepkit/commit/95150b631a47d1b7c31e21c4ad14df1950bd5b65"
        },
        "date": 1792950268198,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1066015,
            "range": "± 31681",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1153718,
            "range": "± 23378",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13440,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 668523,
            "range": "± 2334",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 48089951,
            "range": "± 148489",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "91e5f56a750870277265eb8e835d8aed78039f2e",
          "message": "chore: check PR branches and text against a private word list\n\nscripts/check-pr-text.sh (fork-only) checks a branch's added lines, file\nnames, commit messages and PR text against the word list kept in the\nprivate corpus submodule, and fails when the list is missing. BUZZCAD.md\nasks for it before every push of a PR branch and every PR edit.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T10:57:57-07:00",
          "tree_id": "35de7072d269897ff1c779ab631ec5d8c7481542",
          "url": "https://github.com/Robokan/brepkit/commit/91e5f56a750870277265eb8e835d8aed78039f2e"
        },
        "date": 1792951251621,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1061926,
            "range": "± 2913",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1154073,
            "range": "± 2393",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13440,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 665015,
            "range": "± 2568",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 47800501,
            "range": "± 177621",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "45195ddba701a22ab417329016340f3b26355481",
          "message": "docs: shorten the PR text check note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T10:58:30-07:00",
          "tree_id": "36eebe445d04cb03541485837f7ff418580194a5",
          "url": "https://github.com/Robokan/brepkit/commit/45195ddba701a22ab417329016340f3b26355481"
        },
        "date": 1792951403724,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 862886,
            "range": "± 2020",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 936282,
            "range": "± 1327",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11695,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 529689,
            "range": "± 916",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39413234,
            "range": "± 129831",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "56285fdc4d88bc1035d05daa2516785d8d33734a",
          "message": "fix(heal): join straight edges a fuse leaves in pieces across the whole solid\n\nunify_same_domain merged collinear edges one wire at a time, giving each\nmerged face its own copy of the joined edge; the face across the edge\nthen no longer shared it, the unpaired-edge check undid the merge, and\nthe pieces stayed (a block fused onto the end of a thinner one kept its\nlong side and bottom edges split where the blocks met). Picking such an\nedge picked one piece, and a chamfer along the pieces failed.\n\nA new solid-level pass joins two line edges that meet at a vertex, run\non in one direction and are used by the same two planar faces, replacing\nthe pair with one edge in every wire that uses it, so both faces keep\nsharing it. It is reverted if unpaired edges would rise.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T12:37:08-07:00",
          "tree_id": "2e464a79f339b12a0bb16f6847b8e383917fb5bb",
          "url": "https://github.com/Robokan/brepkit/commit/56285fdc4d88bc1035d05daa2516785d8d33734a"
        },
        "date": 1792957196584,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 856480,
            "range": "± 1210",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 933927,
            "range": "± 16953",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11470,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 527683,
            "range": "± 851",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39470400,
            "range": "± 81545",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "41727a12d186b0422f8255ba8a68a96cec9c8dd4",
          "message": "chore: point the corpus at the latest replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T14:17:21-07:00",
          "tree_id": "95dd1ac5db66769b89412e03bfce0b8059fb52e6",
          "url": "https://github.com/Robokan/brepkit/commit/41727a12d186b0422f8255ba8a68a96cec9c8dd4"
        },
        "date": 1792963225275,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1064314,
            "range": "± 3605",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1157151,
            "range": "± 14679",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13639,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 665461,
            "range": "± 9255",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 48244572,
            "range": "± 705450",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6db305dbd364015780c7e34658ba34b09882bd1c",
          "message": "chore: point the corpus at the latest replays\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T17:11:07-07:00",
          "tree_id": "dfe568e2d16d615b9ffbf76f61f8c3cbfef5783a",
          "url": "https://github.com/Robokan/brepkit/commit/6db305dbd364015780c7e34658ba34b09882bd1c"
        },
        "date": 1792973634339,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1059180,
            "range": "± 1232",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1150186,
            "range": "± 1453",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13699,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 666698,
            "range": "± 514",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 47723838,
            "range": "± 134944",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3cdd9a69b486c503bea6ddf06b46c394bd51ef66",
          "message": "docs: the profile chords fix; point the corpus at the 16003-case replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T19:36:21-07:00",
          "tree_id": "4a3406e44b1de5aab430648757dc2b9b5f987bef",
          "url": "https://github.com/Robokan/brepkit/commit/3cdd9a69b486c503bea6ddf06b46c394bd51ef66"
        },
        "date": 1792982333156,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 854053,
            "range": "± 2076",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 933941,
            "range": "± 2720",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11405,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 525727,
            "range": "± 11130",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39317342,
            "range": "± 55329",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e590babd0b8e053f5ceef64931135e080640bf3a",
          "message": "docs: take the next problem from the corpus's work queue\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-25T20:48:21-07:00",
          "tree_id": "1178c6eccdb9bf69723acbd710aa66f8f014dffc",
          "url": "https://github.com/Robokan/brepkit/commit/e590babd0b8e053f5ceef64931135e080640bf3a"
        },
        "date": 1792986658946,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 859054,
            "range": "± 1122",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 938374,
            "range": "± 5881",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11664,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 533383,
            "range": "± 808",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 39464212,
            "range": "± 116511",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c99b33609998185cfbf0f1b80f76dfe77e48ead1",
          "message": "docs: imported bodies measured on their surfaces; point the corpus at replay 20261026-020152\n\nProgress row for PRIORITIES #2, the batch-three PR bodies, and the\ncorpus with the pulled work queue and the latest replay.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T07:32:22-07:00",
          "tree_id": "09e87322abefe45b843da86ddd4b53fc52c751a9",
          "url": "https://github.com/Robokan/brepkit/commit/c99b33609998185cfbf0f1b80f76dfe77e48ead1"
        },
        "date": 1793025331606,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1059675,
            "range": "± 13274",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1147195,
            "range": "± 1494",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13487,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 662446,
            "range": "± 650",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 48021682,
            "range": "± 1291816",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a25ffe10c556cda390856ad73e14fa6e61716c99",
          "message": "chore(examples): corpus_case fuses multi-solid inputs group by group\n\nAs the BuzzCAD bridge does: the solids whose boxes meet are fused in\nturn, each step reported, and STEP=<i> writes the i-th pair out.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T08:10:09-07:00",
          "tree_id": "bcf9f909296648b0eb9102e8988256aa6874a743",
          "url": "https://github.com/Robokan/brepkit/commit/a25ffe10c556cda390856ad73e14fa6e61716c99"
        },
        "date": 1793027589356,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 622488,
            "range": "± 12885",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 679059,
            "range": "± 4036",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8779,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 400647,
            "range": "± 12141",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 31578184,
            "range": "± 357681",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a011c0d45ffcaa55fcbb2cea379fd0619319fcc5",
          "message": "chore: point the corpus at the #5 note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T08:10:45-07:00",
          "tree_id": "559864ff972cbc62cfc345b476a460d1bf3dd56e",
          "url": "https://github.com/Robokan/brepkit/commit/a011c0d45ffcaa55fcbb2cea379fd0619319fcc5"
        },
        "date": 1793027734141,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 646502,
            "range": "± 3594",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 650973,
            "range": "± 20051",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8322,
            "range": "± 340",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 408578,
            "range": "± 1581",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 31936694,
            "range": "± 1183831",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "755f7ab36b7be38c361ab6502157a461b962fdb7",
          "message": "fix(measure): keep the old anchor for solids with torus faces\n\nThe torus closed forms read wrong about a point off the torus's axis:\na torus cut by planes, measured about its pieces' centres, summed short\n(torus_plane_cut's three piece-sum tests). Solids with torus faces keep\nthe old anchor until those forms are fixed.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T08:37:29-07:00",
          "tree_id": "cd782e4ebca2e2c809522d15896cb6be7e0e1b34",
          "url": "https://github.com/Robokan/brepkit/commit/755f7ab36b7be38c361ab6502157a461b962fdb7"
        },
        "date": 1793035164132,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 613403,
            "range": "± 11276",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 663295,
            "range": "± 8430",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8730,
            "range": "± 1906",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 375989,
            "range": "± 6746",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30627500,
            "range": "± 305840",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2f7a83efa34c9747785d88e70f098449410285f7",
          "message": "chore(scripts): corpus sync skips the cases thinned out of the corpus\n\nThe corpus repo lists the near-repeat cases and unused shapes it removed in\nthinned.txt (its tools/thin_corpus.py).  The sync copies a machine's own\nrecordings into the repo, so without this every machine would bring them\nback on its next sync.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T09:55:43-08:00",
          "tree_id": "7aaeca7c3f33061e1678fb35fd3ed761d80981f9",
          "url": "https://github.com/Robokan/brepkit/commit/2f7a83efa34c9747785d88e70f098449410285f7"
        },
        "date": 1793901619548,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1108788,
            "range": "± 22242",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1203072,
            "range": "± 18736",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14448,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 702278,
            "range": "± 8197",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 51426563,
            "range": "± 577277",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "409e265ecfe4d12dfa37a59cb70d6ddf3b2befed",
          "message": "docs(buzzcad): progress for 2026-11-05, PR bodies, corpus pointer\n\nToday's row (thinned corpus, replay 20261105-123124, the algo fixes and\n#15's fillet fixes), the open PRs #2289, #2290 and #2295 with their\nbodies, and the corpus at its latest sync.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T15:28:51-08:00",
          "tree_id": "d4f52f775f8bfc49e4ec13de0c55011fa1ef3811",
          "url": "https://github.com/Robokan/brepkit/commit/409e265ecfe4d12dfa37a59cb70d6ddf3b2befed"
        },
        "date": 1793922367823,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1142439,
            "range": "± 6957",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1246248,
            "range": "± 9527",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13455,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 740306,
            "range": "± 745",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29560288,
            "range": "± 38710",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1af64dc312446f8f53485bbfe9d5a244f9ef95ef",
          "message": "fix(blend): closed contacts cut their face's seam; refuse crossing rim rounds\n\nA closed contact's vertex now cuts the face's own seam whatever the split\npolicy, so both rims of a wall can be rounded at once; the walker's\nfinite-difference probes wrap at a closed surface's seam; a curved face's\nextent includes its surface's own bound; and rounds on both rims of a wall\nthat cross are refused. corpus_fillet gains face, edge, tessellation and\nvolume-timing modes. Progress and PR body updated.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T17:27:06-08:00",
          "tree_id": "4828af0df2adb87a4150c8667b9b866ad18c2f87",
          "url": "https://github.com/Robokan/brepkit/commit/1af64dc312446f8f53485bbfe9d5a244f9ef95ef"
        },
        "date": 1793928618630,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1134413,
            "range": "± 4808",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1219827,
            "range": "± 6128",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13566,
            "range": "± 290",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 733616,
            "range": "± 1292",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29449926,
            "range": "± 55317",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e78ba6cf7675064831d85efbf0e6c6332a982073",
          "message": "fix(blend): crossing check projects onto the contacts, scales its loop test\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T19:07:23-08:00",
          "tree_id": "7ae545998ba85b4cf5dea46a16449971392dbe37",
          "url": "https://github.com/Robokan/brepkit/commit/e78ba6cf7675064831d85efbf0e6c6332a982073"
        },
        "date": 1793934632947,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1140345,
            "range": "± 4633",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1227437,
            "range": "± 2198",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13471,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 736935,
            "range": "± 1260",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29446097,
            "range": "± 37439",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "97f73b471b3ce93b96a04fef7884e47966c3e0c5",
          "message": "docs(buzzcad): the edge matching is BuzzCAD e6ad9f4\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T19:07:49-08:00",
          "tree_id": "ddf7f43a0142f980c19db627bcd5e5af0156aea9",
          "url": "https://github.com/Robokan/brepkit/commit/97f73b471b3ce93b96a04fef7884e47966c3e0c5"
        },
        "date": 1793934828098,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1146383,
            "range": "± 3042",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1233203,
            "range": "± 10240",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13570,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 734841,
            "range": "± 1959",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29448610,
            "range": "± 62663",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "cf5ae289dceb2367270ad8e1dac25c76280ee75b",
          "message": "fix(blend): a closed fillet band's seam is its round's arc, not a chord\n\nBoth closed-band paths minted the band's seam as a straight line between\nits contact points, standing off the band by up to r(1 - cos(θ/2)); a\nreader meshing the band out to its edges read it short. The seam is now\nthe torus band's tube circle, or the walked band's section arc, through\nboth points. The round-rim and spline-rim tests check every edge lies on\nits faces. Progress and the PR body for #2296.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T20:10:37-08:00",
          "tree_id": "d06f9176b219c372ce67a8c2fbff6e20ae263834",
          "url": "https://github.com/Robokan/brepkit/commit/cf5ae289dceb2367270ad8e1dac25c76280ee75b"
        },
        "date": 1793938439212,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1144630,
            "range": "± 3506",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1232808,
            "range": "± 4593",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13476,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 737021,
            "range": "± 1860",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29800146,
            "range": "± 124501",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f5e7f56285626fa39fa8437697c92bf316df6b67",
          "message": "fix(blend): refuse a closed contact on a plane face that a hole crosses\n\nA closed contact on a plane face kept every hole of the face whole. A hole\nthe contact runs through, or one between the contact and the rim, then\ncrosses the trimmed outline or lies outside it, its wall standing through\nthe band; the result validated and brepkit's own volume read right, but\nanother reader read the solid 6% light. Each hole other than the rounded\nrim must now lie wholly on the kept side, or the trim is refused.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T21:01:49-08:00",
          "tree_id": "089947461377cc4b134b580071bc29972cbdc08f",
          "url": "https://github.com/Robokan/brepkit/commit/f5e7f56285626fa39fa8437697c92bf316df6b67"
        },
        "date": 1793941502342,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1146237,
            "range": "± 2712",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1235139,
            "range": "± 3463",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13564,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 742969,
            "range": "± 1709",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29759870,
            "range": "± 73871",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "34c6a2627770ea5d6734b7597945c6e9349eb456",
          "message": "docs(buzzcad): progress, PR #2297 body, corpus pointer\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T21:16:19-08:00",
          "tree_id": "bdb0a082eb3407821e5f5f505289526f3e248395",
          "url": "https://github.com/Robokan/brepkit/commit/34c6a2627770ea5d6734b7597945c6e9349eb456"
        },
        "date": 1793942373515,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1144042,
            "range": "± 8336",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1234888,
            "range": "± 30716",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13673,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 757674,
            "range": "± 5747",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30536633,
            "range": "± 1064999",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8b7b627a9f6e115a465948eee67577b3a4649618",
          "message": "test(blend): unit tests for a closed band's seam curve\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T21:27:52-08:00",
          "tree_id": "11820bd6bf42690933424ca982db560119361bd3",
          "url": "https://github.com/Robokan/brepkit/commit/8b7b627a9f6e115a465948eee67577b3a4649618"
        },
        "date": 1793943047833,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 944212,
            "range": "± 23242",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1028197,
            "range": "± 8329",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10949,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 629086,
            "range": "± 3533",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24015247,
            "range": "± 123021",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2b1e92870994a1e56b771fca159dc9416100538f",
          "message": "docs(buzzcad): progress, PR #2298 body, #2297 review fixes, corpus pointer\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T22:29:03-08:00",
          "tree_id": "f816a3c97ba1462b3d329a38e1b20c6a20ad4f49",
          "url": "https://github.com/Robokan/brepkit/commit/2b1e92870994a1e56b771fca159dc9416100538f"
        },
        "date": 1793946736396,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1143143,
            "range": "± 1864",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1234313,
            "range": "± 4500",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13481,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 740121,
            "range": "± 3197",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29651392,
            "range": "± 1520470",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f50abb4befd3b295987df70e3e7a867ce718960f",
          "message": "docs(buzzcad): progress, PR #2299 body, corpus pointer\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T23:12:16-08:00",
          "tree_id": "449f7634a096716bc3f76e7f08e58a8dc573d3fb",
          "url": "https://github.com/Robokan/brepkit/commit/f50abb4befd3b295987df70e3e7a867ce718960f"
        },
        "date": 1793949299425,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 692501,
            "range": "± 29447",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 753459,
            "range": "± 45280",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8695,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 451346,
            "range": "± 2520",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19038574,
            "range": "± 82964",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "18020fc518d4a88edb6d1ec70499968ab72c1aa6",
          "message": "docs(buzzcad): self-crossing trimmed plane faces found; gate tried and reverted\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T00:14:46-08:00",
          "tree_id": "374cabc9045be8c9205bfbd282961b109e443234",
          "url": "https://github.com/Robokan/brepkit/commit/18020fc518d4a88edb6d1ec70499968ab72c1aa6"
        },
        "date": 1793953080194,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1143565,
            "range": "± 2411",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1231358,
            "range": "± 13676",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13469,
            "range": "± 392",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 741868,
            "range": "± 1990",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29599795,
            "range": "± 81256",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "534e746494bbd698663e4cac14cc7695a4d752bc",
          "message": "docs(buzzcad): progress, review fixes for #2297-#2299\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T00:53:47-08:00",
          "tree_id": "06c60c8522a1c9822b5d53d5e8cd9c210e94882c",
          "url": "https://github.com/Robokan/brepkit/commit/534e746494bbd698663e4cac14cc7695a4d752bc"
        },
        "date": 1793955424094,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1151802,
            "range": "± 12128",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1235286,
            "range": "± 10913",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13381,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 736927,
            "range": "± 2433",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29863424,
            "range": "± 75392",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9ce3c86a7e1379c2b8665bb2b76a972f762ac210",
          "message": "docs(buzzcad): progress, tilted end faces and spoke spurs (#15)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T14:42:54-08:00",
          "tree_id": "2a7dfbdf700c5b4132bce954853d7e96c9b14c11",
          "url": "https://github.com/Robokan/brepkit/commit/9ce3c86a7e1379c2b8665bb2b76a972f762ac210"
        },
        "date": 1794005170491,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1141663,
            "range": "± 36752",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1229538,
            "range": "± 2735",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13600,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 733118,
            "range": "± 2624",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29658451,
            "range": "± 83035",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "311f22a8ac7f28d66a56c6aa199f028124786f79",
          "message": "docs(buzzcad): PR #2300, tilted end faces\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T15:06:04-08:00",
          "tree_id": "e4a28e3b1f2cc6e6d45c1e17822b1a92cbc4f7f6",
          "url": "https://github.com/Robokan/brepkit/commit/311f22a8ac7f28d66a56c6aa199f028124786f79"
        },
        "date": 1794006550570,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 988565,
            "range": "± 12889",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1077377,
            "range": "± 25760",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11310,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 655872,
            "range": "± 7125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24544258,
            "range": "± 207161",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "778b50cc4a810c82f1a74b6eaf66469a3a2ed8d1",
          "message": "docs(buzzcad): progress, curved end faces (#15)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T18:09:32-08:00",
          "tree_id": "6b277144a095f32e9b6d6da451696702ad4fe3e8",
          "url": "https://github.com/Robokan/brepkit/commit/778b50cc4a810c82f1a74b6eaf66469a3a2ed8d1"
        },
        "date": 1794017574941,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1150248,
            "range": "± 2089",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1238790,
            "range": "± 3789",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13515,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 743441,
            "range": "± 16621",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29649507,
            "range": "± 45827",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6268fb420623dc8152fa10e3156082a8e0cb4ecb",
          "message": "docs(buzzcad): corpus pointer, PRIORITIES #15 curved end faces\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T18:10:17-08:00",
          "tree_id": "dc60f50a545e7e5154afa641a10d759580021945",
          "url": "https://github.com/Robokan/brepkit/commit/6268fb420623dc8152fa10e3156082a8e0cb4ecb"
        },
        "date": 1794017776737,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1114110,
            "range": "± 8647",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1208791,
            "range": "± 10477",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13782,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 724376,
            "range": "± 9157",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29295107,
            "range": "± 77277",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0bdca767189bf01419261de695e71d58136eb32d",
          "message": "docs(buzzcad): progress, unequal-stripe set-backs (#15), PR #2301\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T19:22:44-08:00",
          "tree_id": "d116e82410af984fb583a344d121d67480555c2c",
          "url": "https://github.com/Robokan/brepkit/commit/0bdca767189bf01419261de695e71d58136eb32d"
        },
        "date": 1794021961268,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1145787,
            "range": "± 979",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1238758,
            "range": "± 8043",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13666,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 745207,
            "range": "± 2034",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29502655,
            "range": "± 37146",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6ed7ea89c1bdd93f12b016f884800ef08a6e64d4",
          "message": "docs(buzzcad): progress, tangent kinks, ruling rounds, mitre limit, spline cap notch (#15)\n\nAlso corpus_fillet: a PICK filter and a VERTS switch.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T22:22:44-08:00",
          "tree_id": "90f8900a9167454c7deed89d804d859bd9e14d71",
          "url": "https://github.com/Robokan/brepkit/commit/6ed7ea89c1bdd93f12b016f884800ef08a6e64d4"
        },
        "date": 1794032747326,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 922196,
            "range": "± 1089",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 997091,
            "range": "± 1485",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11632,
            "range": "± 300",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 587313,
            "range": "± 1029",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24098221,
            "range": "± 199072",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6dd821ebd652bf798e8609656246e17815439f8c",
          "message": "docs(buzzcad): PRs #2303 review fixes and #2304\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T22:27:55-08:00",
          "tree_id": "22bc710a40e8ed83946dc7e8d88f14ac3735a4b4",
          "url": "https://github.com/Robokan/brepkit/commit/6dd821ebd652bf798e8609656246e17815439f8c"
        },
        "date": 1794033083995,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1193425,
            "range": "± 2918",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1293907,
            "range": "± 6693",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14712,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 762680,
            "range": "± 1328",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30626440,
            "range": "± 326011",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b4f123a403eec8e709556bb71d4d53d495be8617",
          "message": "docs(buzzcad): progress, extruded mitre, torus run-on, #2304 review fixes (#15)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T00:19:40-08:00",
          "tree_id": "48b270427373643285c060f86f163bcd28a252c6",
          "url": "https://github.com/Robokan/brepkit/commit/b4f123a403eec8e709556bb71d4d53d495be8617"
        },
        "date": 1794039760832,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 925816,
            "range": "± 909",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1002516,
            "range": "± 1036",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11696,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 589904,
            "range": "± 1227",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23739428,
            "range": "± 32683",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d54b59d90cf99ff9b45ffdb0fdec3be63ded5c51",
          "message": "docs(buzzcad): progress, torus run-on to curved caps (#15)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T01:46:22-08:00",
          "tree_id": "c71272984466de2d97cbfff60fe67243373c1beb",
          "url": "https://github.com/Robokan/brepkit/commit/d54b59d90cf99ff9b45ffdb0fdec3be63ded5c51"
        },
        "date": 1794044986414,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1096623,
            "range": "± 2888",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1193848,
            "range": "± 2852",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12797,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 738176,
            "range": "± 3471",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27977646,
            "range": "± 136267",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6484bc0c46b43f7aa347058b106af3ef03717315",
          "message": "chore(corpus): PRIORITIES #15 update\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T01:46:29-08:00",
          "tree_id": "10269b79416dbbf96b262cf20cef3666f09a6fe9",
          "url": "https://github.com/Robokan/brepkit/commit/6484bc0c46b43f7aa347058b106af3ef03717315"
        },
        "date": 1794045179824,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1148425,
            "range": "± 22742",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1234538,
            "range": "± 1772",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13649,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 738713,
            "range": "± 1345",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29450109,
            "range": "± 524860",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c6c055f8d9a2877dab2647b33edcea386110883d",
          "message": "chore(corpus): PRIORITIES #15 update\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T04:49:30-08:00",
          "tree_id": "fbbd8f6c9d1841351f64498c9d5fdb8bb09dab16",
          "url": "https://github.com/Robokan/brepkit/commit/c6c055f8d9a2877dab2647b33edcea386110883d"
        },
        "date": 1794055970607,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1094021,
            "range": "± 2949",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1185270,
            "range": "± 2294",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13320,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 701709,
            "range": "± 1171",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28931270,
            "range": "± 266799",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "59911ac8850bb8b17ed8f234be2571d14635a71b",
          "message": "chore(corpus): PRIORITIES #15 update\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T04:49:30-08:00",
          "tree_id": "f90329fc649f6b3217f7239580fa9cf3ea414a67",
          "url": "https://github.com/Robokan/brepkit/commit/59911ac8850bb8b17ed8f234be2571d14635a71b"
        },
        "date": 1794072097762,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1050087,
            "range": "± 6710",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1164869,
            "range": "± 12626",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12262,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 701918,
            "range": "± 10454",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27270522,
            "range": "± 82885",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "65cd4e70a029c91efc4e71c91a4dde2757091430",
          "message": "chore(fork): commit hooks keep private names out of main\n\nRobokan/brepkit is public, main and BUZZCAD.md included. The fork's\npre-commit and commit-msg hooks now run scripts/check-commit-words.sh on\nevery commit: staged lines, file names and the message, against the\nnames above the marker in the corpus's private word list (a missing list\nfails). BUZZCAD.md states the engine naming rule.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T09:22:23-08:00",
          "tree_id": "3029a75f3e2bb3f891886ece4bf266d1f51ae7b3",
          "url": "https://github.com/Robokan/brepkit/commit/65cd4e70a029c91efc4e71c91a4dde2757091430"
        },
        "date": 1794072352777,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1099250,
            "range": "± 1518",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1191752,
            "range": "± 3946",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13309,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 711371,
            "range": "± 1699",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29178129,
            "range": "± 262268",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7227a6d50a89d49894a3c2ff47780b2037e0a6bc",
          "message": "fix(blend): refuse a walk step whose contact leaps along its face\n\nA ball too big for a hollow of a face, wedged where it cannot roll on,\ndrives its contact away along the face, and one step can then land on\nanother solution far along it. The band built through such sections\nstands off the face. A step whose contact moves more than 100 times the\nspine's step is now treated as a failed solve: the step halves, and the\nwalk fails if it never settles.\n\nSeen on a plate 100 thick with a drafted B-spline wall, its top rim\nrounded at r = 100: the contact ran 68 times the rim's speed, then\njumped 520 in one step; the band stood 36 off the wall and meshing the\nresult ran for minutes. The fillet now fails at once.\n\nAlso: BUZZCAD.md names each engine where \"the reference engine\" was\nambiguous; corpus_fillet times each face's mesh (TESSF).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T12:08:59-08:00",
          "tree_id": "17540334682fcaad147df9402810a3658e050a9f",
          "url": "https://github.com/Robokan/brepkit/commit/7227a6d50a89d49894a3c2ff47780b2037e0a6bc"
        },
        "date": 1794082341234,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 652125,
            "range": "± 4931",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 722845,
            "range": "± 3902",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8428,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 433988,
            "range": "± 12869",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18918816,
            "range": "± 375582",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a7833b9aa6e11e5499746baea403f24ff79791c7",
          "message": "chore(corpus): full replay 20261107-131300, PRIORITIES #15 update\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T17:11:29-08:00",
          "tree_id": "73b8b15d5fd7c9fbe79747f724f5802fcba897f2",
          "url": "https://github.com/Robokan/brepkit/commit/a7833b9aa6e11e5499746baea403f24ff79791c7"
        },
        "date": 1794100490839,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1115548,
            "range": "± 4339",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1214335,
            "range": "± 2085",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13229,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 908410,
            "range": "± 14144",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29162136,
            "range": "± 42542",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "14e2e1b133c8ecde3c6055efe279171453011fc0",
          "message": "docs(buzzcad): a closed contact cut on its face's seam (#15)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T16:29:49-08:00",
          "tree_id": "0c8bbebe3a63008d573b2730ea3c444c0e80efc3",
          "url": "https://github.com/Robokan/brepkit/commit/14e2e1b133c8ecde3c6055efe279171453011fc0"
        },
        "date": 1794190753414,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 931391,
            "range": "± 19893",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1019432,
            "range": "± 21476",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10456,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 772147,
            "range": "± 7776",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24099358,
            "range": "± 347428",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "894a3e7031dd9753777f03cd5aac0f53cb4e92ed",
          "message": "fix(operations): revolved bands hold their volume exactly\n\nA circle arc whose centre is a millionth of its radius off the revolve axis\nnow sweeps a sphere centred on the axis, not a NURBS band (sketch round-off\nfar from the origin left a bite 9.6e-7 off a tilted axis).  A NURBS face that\ncovers its whole surface is integrated over the surface's parameters rather\nthan its mesh, so a revolved half ellipse measures exact instead of 1.2e-6\nshort.  The STEP writer was already right; a regression test checks both\ncases in brepkit and through write_step / read_step.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T18:17:45-08:00",
          "tree_id": "6eb4bc23cdecbc6d237dc332025c81840da4f0bd",
          "url": "https://github.com/Robokan/brepkit/commit/894a3e7031dd9753777f03cd5aac0f53cb4e92ed"
        },
        "date": 1794191656717,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 696612,
            "range": "± 5435",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 765165,
            "range": "± 4690",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9027,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 577259,
            "range": "± 4594",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18975558,
            "range": "± 143971",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8b85ab25a5bf1eb8aba574972a0347047e4b119a",
          "message": "docs(buzzcad): #15 full round, fillet replays 20261110\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T11:45:36-08:00",
          "tree_id": "05a3ec64f12ef18379d294c3052d0c0642ea718f",
          "url": "https://github.com/Robokan/brepkit/commit/8b85ab25a5bf1eb8aba574972a0347047e4b119a"
        },
        "date": 1794340148793,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 909220,
            "range": "± 1441",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 991844,
            "range": "± 12853",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11376,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 761773,
            "range": "± 1709",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23576493,
            "range": "± 176804",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fd6f5e976b72b2d66e7c129b70984faf05caa9e0",
          "message": "fix(blend): an edge picked twice in one fillet set is rounded once\n\nTwo picks landing on the same edge ask for the same round; the builder\nrefused every such edge as \"requested more than once\", and with it the\nwhole fillet. Within one set a repeated edge is now taken once; an edge\nasked for in two sets, with two laws, is still refused.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T13:11:26-08:00",
          "tree_id": "7390ce2fb26360e605243464ab3870b7f34aabf6",
          "url": "https://github.com/Robokan/brepkit/commit/fd6f5e976b72b2d66e7c129b70984faf05caa9e0"
        },
        "date": 1794345261775,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 687622,
            "range": "± 5619",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 754127,
            "range": "± 10089",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8763,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 589297,
            "range": "± 13492",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18532806,
            "range": "± 503270",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f6009b426a5bccd12e14de1511b4b34e4bf3990e",
          "message": "docs(buzzcad): #15 pivot round, fillet replay 20261110-140058\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T14:12:46-08:00",
          "tree_id": "cc37fdf6048a4b63282c83c7affc01e1b36479eb",
          "url": "https://github.com/Robokan/brepkit/commit/f6009b426a5bccd12e14de1511b4b34e4bf3990e"
        },
        "date": 1794348963439,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 952485,
            "range": "± 10586",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 989784,
            "range": "± 4155",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11321,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 761439,
            "range": "± 7548",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23471681,
            "range": "± 235116",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "924483fdff43e28d37bfce31247d350710c1819c",
          "message": "docs(buzzcad): #15 crossing rounds pivot, fillet replay 20261110-144528\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T14:54:58-08:00",
          "tree_id": "7811a0bb13b35e0b190c4e3e6af7b93ac9eafae2",
          "url": "https://github.com/Robokan/brepkit/commit/924483fdff43e28d37bfce31247d350710c1819c"
        },
        "date": 1794351478978,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 904819,
            "range": "± 7373",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 987028,
            "range": "± 24340",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11241,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 757828,
            "range": "± 2626",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23501750,
            "range": "± 49548",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3d6947643867ed9490e64eb50d957c2afb3d692a",
          "message": "docs(buzzcad): #15 walked rounds pivot, fillet replay 20261110-162837\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T16:49:49-08:00",
          "tree_id": "f431c95ed865ae4c2ea5adbbebbbca801a65dfae",
          "url": "https://github.com/Robokan/brepkit/commit/3d6947643867ed9490e64eb50d957c2afb3d692a"
        },
        "date": 1794358367282,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 698668,
            "range": "± 2532",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 759345,
            "range": "± 5361",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8917,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 608884,
            "range": "± 30426",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18740546,
            "range": "± 161918",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0f3bc08373fe466377a0a064833a4f703c6321ae",
          "message": "docs(buzzcad): #15 walked rounds run on over a kinked round end, fillet replay 20261110-183247\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T18:54:20-08:00",
          "tree_id": "ae323e71a4a51db0a3341244aaffd5bdbe5a3750",
          "url": "https://github.com/Robokan/brepkit/commit/0f3bc08373fe466377a0a064833a4f703c6321ae"
        },
        "date": 1794365854204,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 694279,
            "range": "± 3295",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 763403,
            "range": "± 10793",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9065,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 599309,
            "range": "± 2236",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19805751,
            "range": "± 126134",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5ac72e9f967548355b3d1a8d6f47ce2283d0cae5",
          "message": "docs(buzzcad): #15 closed annuli meet along the first round's contact, fillet replay 20261110-200914\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T20:29:38-08:00",
          "tree_id": "0895c4472fb8df6043fa4abfb0176c7f4be31a88",
          "url": "https://github.com/Robokan/brepkit/commit/5ac72e9f967548355b3d1a8d6f47ce2283d0cae5"
        },
        "date": 1794371605460,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1227384,
            "range": "± 20137",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1274967,
            "range": "± 16022",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14447,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 980806,
            "range": "± 1682",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30199775,
            "range": "± 54163",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d656ff4f1ed735e2c4afd4c827aeab0a7a53e9f4",
          "message": "docs(buzzcad): #15 thin walls and ledges pivot, root-cause triage, fillet replay 20261110-224320\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T23:00:57-08:00",
          "tree_id": "9dd5a009d863cb92a68fd00eaa57450a577c0a06",
          "url": "https://github.com/Robokan/brepkit/commit/d656ff4f1ed735e2c4afd4c827aeab0a7a53e9f4"
        },
        "date": 1794380687133,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1115135,
            "range": "± 6367",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1219230,
            "range": "± 14214",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12729,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 948423,
            "range": "± 2657",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28686175,
            "range": "± 75589",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "519e20b01d6a027a354189899f96d0f61cc8060e",
          "message": "chore(buzzcad): corpus with INHERITED.md\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T23:33:30-08:00",
          "tree_id": "e61b66b137839b5dfabff01d1452825984d97768",
          "url": "https://github.com/Robokan/brepkit/commit/519e20b01d6a027a354189899f96d0f61cc8060e"
        },
        "date": 1794382584433,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 675490,
            "range": "± 29496",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 729153,
            "range": "± 4196",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8794,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 579982,
            "range": "± 2619",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18684403,
            "range": "± 161954",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "01415860280a61793ed49b1eaf096ce080b72e46",
          "message": "docs(buzzcad): #15 tangent chain over split faces, triage, fillet replay 20261110-235728\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T00:19:00-08:00",
          "tree_id": "ad9a90cd470fe55e67f4d6b0cc70889d91b10045",
          "url": "https://github.com/Robokan/brepkit/commit/01415860280a61793ed49b1eaf096ce080b72e46"
        },
        "date": 1794385349833,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 910203,
            "range": "± 3226",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 992085,
            "range": "± 4390",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11265,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 758989,
            "range": "± 2069",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24203657,
            "range": "± 141017",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b01ca8f6608996ea70b44b87c73dfc1ace8ae1f2",
          "message": "chore(buzzcad): corpus with the 20261111-114938 fillet replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T11:55:07-08:00",
          "tree_id": "10a4f210ea28ecf3d69fd810fdb2726f70765d63",
          "url": "https://github.com/Robokan/brepkit/commit/b01ca8f6608996ea70b44b87c73dfc1ace8ae1f2"
        },
        "date": 1794427128624,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 989621,
            "range": "± 24963",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1065580,
            "range": "± 25541",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11212,
            "range": "± 307",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 836533,
            "range": "± 16128",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25147428,
            "range": "± 2135300",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a366790bb970455328dca530e8a6caa5e612be0e",
          "message": "docs(buzzcad): #15 open-band pivot and open-round hole guard, fillet replay 20261111-131808\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T13:42:02-08:00",
          "tree_id": "9ddee1ecad2e577bbe60964e2e4d2cff42bc2ecb",
          "url": "https://github.com/Robokan/brepkit/commit/a366790bb970455328dca530e8a6caa5e612be0e"
        },
        "date": 1794433568609,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1114515,
            "range": "± 3333",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1219741,
            "range": "± 4752",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12980,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 953355,
            "range": "± 9112",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29031953,
            "range": "± 193101",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "be72e8bfb53f4907f1ac54c36e85b97517d85e02",
          "message": "docs(buzzcad): SPEED.md, the brief for an agent speeding brepkit up\n\nTargets from replay 20261111-150832 (boolean timeouts, mesh-fallback\ntime, measure timeouts), what counts as a speedup (no case changes\nstatus), how to measure, and the rules for working beside the fix agent.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T17:23:54-08:00",
          "tree_id": "47ea423766e61f8316e456417d2638e5a40b380d",
          "url": "https://github.com/Robokan/brepkit/commit/be72e8bfb53f4907f1ac54c36e85b97517d85e02"
        },
        "date": 1794446826022,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 921518,
            "range": "± 22230",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 993414,
            "range": "± 1694",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11309,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 774778,
            "range": "± 10662",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23583833,
            "range": "± 44590",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "4a89c5605b6e0a0eb95de58980244ea5e106f07f",
          "message": "fix(io): a sphere keeps its file's frame, read and written\n\nThe STEP reader built every SPHERICAL_SURFACE about +Z, whatever its\nplacement said, so a turned sphere's latitude circles and meridian seams\ncame in off the (u, v) grid: sections with them were windowed wrong, and\na lens (two balls' common part) fused with a collar touching its rim had\nits caps cut along circles they do not hold, the result a whole ball and\nmore, ten times too big, and valid. The sphere is now read in the file's\nframe (falling back to +Z only where the frame is degenerate), and the\nwriter writes the sphere's own frame, so its latitudes read back as such.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T17:43:20-08:00",
          "tree_id": "c2582411e58e027ad1b6812b17b8ff6aa2301886",
          "url": "https://github.com/Robokan/brepkit/commit/4a89c5605b6e0a0eb95de58980244ea5e106f07f"
        },
        "date": 1794448100387,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1119759,
            "range": "± 63408",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1212601,
            "range": "± 38534",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13435,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 938667,
            "range": "± 10514",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29282360,
            "range": "± 55876",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "dcdbf8b7e1aefbfed106ff29805a2eb95aecd3c6",
          "message": "docs(buzzcad): SPEED.md points at the corpus's speed queue and profiler\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T18:28:50-08:00",
          "tree_id": "6b5742729a75101036fc92f8dc55c7343a7fdd7e",
          "url": "https://github.com/Robokan/brepkit/commit/dcdbf8b7e1aefbfed106ff29805a2eb95aecd3c6"
        },
        "date": 1794450710471,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 681436,
            "range": "± 14537",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 754428,
            "range": "± 14651",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8875,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 604235,
            "range": "± 10818",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19246183,
            "range": "± 193715",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "87b130ad2f71aca08553a5d3fabcef4c23af6257",
          "message": "docs(buzzcad): SPEED.md records the first speed changes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T22:07:30-08:00",
          "tree_id": "de5ef42cac0ba0f8babc8a1d2d32320f0aacf92b",
          "url": "https://github.com/Robokan/brepkit/commit/87b130ad2f71aca08553a5d3fabcef4c23af6257"
        },
        "date": 1794463873317,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1125441,
            "range": "± 5027",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1216699,
            "range": "± 3731",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13241,
            "range": "± 1112",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 938684,
            "range": "± 15934",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29171837,
            "range": "± 132600",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ac7a9424e61bb4c21168d565f468244a4fd30911",
          "message": "docs(buzzcad): progress on booleans, B-spline coincidence and elliptic extrusions\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T06:46:02-08:00",
          "tree_id": "f0e59e13aba61979e3538564d1d290bd334db9a1",
          "url": "https://github.com/Robokan/brepkit/commit/ac7a9424e61bb4c21168d565f468244a4fd30911"
        },
        "date": 1794494936448,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 648008,
            "range": "± 34555",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 717567,
            "range": "± 12335",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8275,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 562037,
            "range": "± 8829",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17706971,
            "range": "± 1118172",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5ec2cf9cc507e0d52a0895cb2ea78b575efeff94",
          "message": "Merge remote-tracking branch 'origin/main'\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T07:30:10-08:00",
          "tree_id": "268f21fb9d4bbaa452a1949d119a8c2bbcd7adfd",
          "url": "https://github.com/Robokan/brepkit/commit/5ec2cf9cc507e0d52a0895cb2ea78b575efeff94"
        },
        "date": 1794498686559,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1130422,
            "range": "± 2741",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1220605,
            "range": "± 4474",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13298,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 936316,
            "range": "± 2266",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29804605,
            "range": "± 370360",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c08284074405f6e3f1dadea763c4b72bef649137",
          "message": "Merge remote-tracking branch 'origin/main'",
          "timestamp": "2026-11-12T07:56:14-08:00",
          "tree_id": "1c00fd77b4a42557496b6cf9338590786d4e47bc",
          "url": "https://github.com/Robokan/brepkit/commit/c08284074405f6e3f1dadea763c4b72bef649137"
        },
        "date": 1794500227226,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 950706,
            "range": "± 6279",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 990161,
            "range": "± 1916",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11518,
            "range": "± 352",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 758065,
            "range": "± 3757",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23546125,
            "range": "± 97178",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e63e24ab499b5290f04e72f978f41761ca0a4fc4",
          "message": "docs(buzzcad): progress on the ball and dome, the speed batch measured\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T09:15:40-08:00",
          "tree_id": "0d9fdba24c7c6fcbecafac72e4daa45932fc64cd",
          "url": "https://github.com/Robokan/brepkit/commit/e63e24ab499b5290f04e72f978f41761ca0a4fc4"
        },
        "date": 1794503960241,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1120076,
            "range": "± 1693",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1213517,
            "range": "± 2806",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13234,
            "range": "± 1250",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 929859,
            "range": "± 2550",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29202054,
            "range": "± 101951",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8a1bbd924bbf77e945970243f97c575fdb22a8d4",
          "message": "docs(buzzcad): progress on the pinched side face and the notch hull\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T10:29:40-08:00",
          "tree_id": "fbafef99f3a4b458304a7d4989850e572bb43c60",
          "url": "https://github.com/Robokan/brepkit/commit/8a1bbd924bbf77e945970243f97c575fdb22a8d4"
        },
        "date": 1794508353504,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 628182,
            "range": "± 1612",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 702870,
            "range": "± 33054",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8259,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 556116,
            "range": "± 19443",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17306268,
            "range": "± 150494",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "efd1403d9324a5e9326e77e1c6a21d5b9597d270",
          "message": "docs(buzzcad): #2373 in flight\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T10:49:20-08:00",
          "tree_id": "ba323d7892c47dd482be104ed6035c2d8ec5fb3b",
          "url": "https://github.com/Robokan/brepkit/commit/efd1403d9324a5e9326e77e1c6a21d5b9597d270"
        },
        "date": 1794509586369,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 665161,
            "range": "± 11508",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 738006,
            "range": "± 19491",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8825,
            "range": "± 677",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 572979,
            "range": "± 8046",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17775223,
            "range": "± 601361",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6b86238ba350d931cd1edeb36b42a1283e6ed94f",
          "message": "docs(buzzcad): the chamfer past its face, #2378 in flight\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T12:02:46-08:00",
          "tree_id": "1bbbe70e7db27af1e0c2490a89c25565949f91f4",
          "url": "https://github.com/Robokan/brepkit/commit/6b86238ba350d931cd1edeb36b42a1283e6ed94f"
        },
        "date": 1794513947122,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 679044,
            "range": "± 2810",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 738191,
            "range": "± 44918",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8854,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 583682,
            "range": "± 11821",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18326215,
            "range": "± 625857",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9c399e8f606cf2b1e2a62ad6963b4d57fb1bdd5a",
          "message": "docs(buzzcad): chamfers through the blend engine and whole rims, #2379 and #2380 in flight\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T13:25:52-08:00",
          "tree_id": "015523600f50b0844c5abc07e7a7b06b8818a9a6",
          "url": "https://github.com/Robokan/brepkit/commit/9c399e8f606cf2b1e2a62ad6963b4d57fb1bdd5a"
        },
        "date": 1794518935496,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 665363,
            "range": "± 3090",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 738745,
            "range": "± 29386",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8616,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 573974,
            "range": "± 25120",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18379391,
            "range": "± 607890",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ea9fa527fa54415a8daf75d7eb76063bcc2f2ded",
          "message": "docs(buzzcad): SPEED.md records the parallel volume, the projection caches and the fair timing\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T13:56:45-08:00",
          "tree_id": "be49bb2f6d5192903d3ea042c5a03a2cb0ad701e",
          "url": "https://github.com/Robokan/brepkit/commit/ea9fa527fa54415a8daf75d7eb76063bcc2f2ded"
        },
        "date": 1794520878290,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1132903,
            "range": "± 3426",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1228353,
            "range": "± 39916",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13611,
            "range": "± 424",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 942780,
            "range": "± 2727",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29388505,
            "range": "± 40633",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ebe9398db4e64a2fec4f568e09526f045df65ff3",
          "message": "chore(io): corpus_fillet runs two-distance chamfers with the bridge's reference faces\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T14:37:52-08:00",
          "tree_id": "9dc421ddf50af34cb1bb1f18584788170909756a",
          "url": "https://github.com/Robokan/brepkit/commit/ebe9398db4e64a2fec4f568e09526f045df65ff3"
        },
        "date": 1794523277260,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 835837,
            "range": "± 3062",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 904681,
            "range": "± 2317",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9581,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 704976,
            "range": "± 1830",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21988851,
            "range": "± 52005",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ba73527ddca1987f03f76855853f38245a527e2a",
          "message": "docs(buzzcad): chamfers into inside corners, onto slanted ends, across whole faces and two-distance flat bevels; #2381-#2384 in flight\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T15:41:09-08:00",
          "tree_id": "78f6c60f2741012f9823b8ad31c95c0fc3da0554",
          "url": "https://github.com/Robokan/brepkit/commit/ba73527ddca1987f03f76855853f38245a527e2a"
        },
        "date": 1794527072962,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1120269,
            "range": "± 1427",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1217125,
            "range": "± 5551",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13498,
            "range": "± 1278",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 937407,
            "range": "± 39931",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29203710,
            "range": "± 366223",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b13af9e277b370da85d9789f3cabb92a19adb7ea",
          "message": "docs(buzzcad): SPEED.md records the ray patches and section ranges kept\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T18:32:48-08:00",
          "tree_id": "2f92bafe8259039097949499c3a9e66439d08b29",
          "url": "https://github.com/Robokan/brepkit/commit/b13af9e277b370da85d9789f3cabb92a19adb7ea"
        },
        "date": 1794537394554,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1127682,
            "range": "± 19820",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1216000,
            "range": "± 8574",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12779,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 929005,
            "range": "± 13213",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29188292,
            "range": "± 156228",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "4cb2048f12996a4e5dd8a0bb2e9697ed23d6a403",
          "message": "docs(buzzcad): SPEED.md records the one-pass point and partials\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T20:07:15-08:00",
          "tree_id": "40f6594dff31479590703ff094791bea2b3d8ef2",
          "url": "https://github.com/Robokan/brepkit/commit/4cb2048f12996a4e5dd8a0bb2e9697ed23d6a403"
        },
        "date": 1794543034971,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 921193,
            "range": "± 5071",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1001053,
            "range": "± 868",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11104,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 764562,
            "range": "± 2495",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23733460,
            "range": "± 31589",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9ab80c3715cf4c9d3959f50c39fabf000ed7af90",
          "message": "docs(buzzcad): rounds along faces whose edges stand off their surface; the trimming failures triaged\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T22:14:56-08:00",
          "tree_id": "90c551d718468fd95d269522cd5e3956bceb2959",
          "url": "https://github.com/Robokan/brepkit/commit/9ab80c3715cf4c9d3959f50c39fabf000ed7af90"
        },
        "date": 1794550718234,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1129487,
            "range": "± 12359",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1220567,
            "range": "± 18947",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13090,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 929696,
            "range": "± 2667",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29256511,
            "range": "± 128916",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6c76425fbd7e9bcc50efd7a5808438b7e00407b7",
          "message": "docs(buzzcad): rounds over through-bores cut back; torus bands split at coaxial circles\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T00:25:07-08:00",
          "tree_id": "5869fae4601c0f8de569f08c50cbb345d01c10ed",
          "url": "https://github.com/Robokan/brepkit/commit/6c76425fbd7e9bcc50efd7a5808438b7e00407b7"
        },
        "date": 1794558529882,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1137237,
            "range": "± 4492",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1229493,
            "range": "± 1103",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13406,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 954900,
            "range": "± 4724",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29870808,
            "range": "± 122172",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9fc4b874d0865b93c52ea03886dcffd9eeff51d3",
          "message": "Merge origin/main\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T00:44:13-08:00",
          "tree_id": "b57d3bc700256ab778e6d94c0489ba0bc503bdf2",
          "url": "https://github.com/Robokan/brepkit/commit/9fc4b874d0865b93c52ea03886dcffd9eeff51d3"
        },
        "date": 1794560881839,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 833821,
            "range": "± 770",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 910181,
            "range": "± 2037",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9416,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 698505,
            "range": "± 2915",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21899696,
            "range": "± 44927",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1ddad1defb84cc2baac041aa51da4c6e770e12dc",
          "message": "docs(buzzcad): SPEED.md records the kept sections, the parallel seeds and survey, and the Bezier split's rows\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T09:43:16-08:00",
          "tree_id": "f0d6020d755afcc2a422883c72ded0d10335f9c3",
          "url": "https://github.com/Robokan/brepkit/commit/1ddad1defb84cc2baac041aa51da4c6e770e12dc"
        },
        "date": 1794592005404,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 751403,
            "range": "± 8648",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 816837,
            "range": "± 13610",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8195,
            "range": "± 571",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 667141,
            "range": "± 23810",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18511830,
            "range": "± 396152",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e6ff0ce68ed5ed26377c04d35645a32ce67d0325",
          "message": "Merge remote-tracking branch 'origin/main'\n\n# Conflicts:\n#\tbuzzcad-corpus\n#\tcrates/algo/src/pave_filler/phase_ef.rs",
          "timestamp": "2026-11-13T11:53:06-08:00",
          "tree_id": "c8c2ca9a759011ecebcc7cade381f19d16be6e26",
          "url": "https://github.com/Robokan/brepkit/commit/e6ff0ce68ed5ed26377c04d35645a32ce67d0325"
        },
        "date": 1794599825514,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 907878,
            "range": "± 4207",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 956142,
            "range": "± 19433",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10003,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 593531,
            "range": "± 3325",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21099013,
            "range": "± 270053",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b15136bfb9cd62d0e6982246302a3e877f318868",
          "message": "Merge remote-tracking branch 'upstream/main'\n\n# Conflicts:\n#\tcrates/math/src/nurbs/intersection/surface_marching.rs\n#\tcrates/math/src/nurbs/projection.rs\n#\tcrates/math/src/nurbs/surface.rs",
          "timestamp": "2026-11-13T12:12:48-08:00",
          "tree_id": "b33e68e7f1493024f1ae0e92e6439e9c69a7fb37",
          "url": "https://github.com/Robokan/brepkit/commit/b15136bfb9cd62d0e6982246302a3e877f318868"
        },
        "date": 1794603979313,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 914453,
            "range": "± 2241",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 965317,
            "range": "± 103825",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10199,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 600078,
            "range": "± 4582",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20560349,
            "range": "± 90541",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b794bf9846b2c9049d801038d6bc3333ce73b20a",
          "message": "docs(buzzcad): upstream 4.11.13 merged; three fix PRs opened\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T13:47:21-08:00",
          "tree_id": "450f89b72c82882359af284b29b682ea9a4a63e0",
          "url": "https://github.com/Robokan/brepkit/commit/b794bf9846b2c9049d801038d6bc3333ce73b20a"
        },
        "date": 1794606641974,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 806773,
            "range": "± 22756",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 864329,
            "range": "± 24132",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8417,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 544279,
            "range": "± 31014",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18579828,
            "range": "± 80119",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a2b2ab50f60a986202961ae0cd4476ede73ed3c8",
          "message": "docs(buzzcad): SPEED.md records the upstream 4.11.13 merge, the arrangement's chord tie and the replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T15:02:55-08:00",
          "tree_id": "6d4cf17ec59b2592f92ba3e2f70f9ad26a7e78d7",
          "url": "https://github.com/Robokan/brepkit/commit/a2b2ab50f60a986202961ae0cd4476ede73ed3c8"
        },
        "date": 1794611155081,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 637717,
            "range": "± 1856",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 677265,
            "range": "± 6125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 6913,
            "range": "± 595",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 432947,
            "range": "± 6938",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 14384445,
            "range": "± 121817",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "cb96687af05dc8b67fdd1d209f34cf886d0162b7",
          "message": "Merge remote-tracking branch 'origin/main'\n\n# Conflicts:\n#\tbuzzcad-corpus",
          "timestamp": "2026-11-13T16:46:33-08:00",
          "tree_id": "c2a8520b26f4fdf253261e2f2dc4d264f237c4f1",
          "url": "https://github.com/Robokan/brepkit/commit/cb96687af05dc8b67fdd1d209f34cf886d0162b7"
        },
        "date": 1794617441520,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1138860,
            "range": "± 40399",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1204593,
            "range": "± 74821",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12118,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 756866,
            "range": "± 2299",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25509504,
            "range": "± 75919",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3fd8163049d5a9da33ad2a6a5c1dc46e7084b2c8",
          "message": "docs(buzzcad): the four measures and the B-spline side edges fixed; replay 20261114-003322\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T01:35:35-08:00",
          "tree_id": "7f3a4021f37784077cb1069a5f11a27c792b235b",
          "url": "https://github.com/Robokan/brepkit/commit/3fd8163049d5a9da33ad2a6a5c1dc46e7084b2c8"
        },
        "date": 1794649161720,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1112110,
            "range": "± 6146",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1183349,
            "range": "± 15427",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10658,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 748854,
            "range": "± 5458",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23875190,
            "range": "± 126842",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "bf638c0dc93b6d9a0ae4a066e1300bce1f23aa07",
          "message": "docs(buzzcad): #2433 and #2434 opened\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T07:17:46-08:00",
          "tree_id": "c2cad7da6737e5409dd97268c73dd72512c0ffc0",
          "url": "https://github.com/Robokan/brepkit/commit/bf638c0dc93b6d9a0ae4a066e1300bce1f23aa07"
        },
        "date": 1794669687185,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1132321,
            "range": "± 75211",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1189010,
            "range": "± 34789",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11846,
            "range": "± 573",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 755705,
            "range": "± 3755",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25421589,
            "range": "± 250878",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "eb62ac79a63a8e2f6db1ffcc8e5a8a2fb8a0cb72",
          "message": "docs(speed): span bound, grid rows and lie-on early exit; replay 20261114-090830\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T09:44:14-08:00",
          "tree_id": "777bb2722759dbc6dff4771a912dd889107df1dd",
          "url": "https://github.com/Robokan/brepkit/commit/eb62ac79a63a8e2f6db1ffcc8e5a8a2fb8a0cb72"
        },
        "date": 1794678446388,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 909142,
            "range": "± 9075",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 956240,
            "range": "± 6819",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9966,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 594808,
            "range": "± 2440",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20413146,
            "range": "± 90152",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "acc6aceb6288f5c91f95a47f03220ffff87142cd",
          "message": "docs(speed): upstream 4.11.14 and the spline mesh fix; replay 20261114-185906\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T23:01:59-08:00",
          "tree_id": "150880767f280d533d20c721f84fe9bc93d6e489",
          "url": "https://github.com/Robokan/brepkit/commit/acc6aceb6288f5c91f95a47f03220ffff87142cd"
        },
        "date": 1794726332337,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1123581,
            "range": "± 36571",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1181705,
            "range": "± 2929",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11935,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 745865,
            "range": "± 21346",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25188471,
            "range": "± 50816",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5e21d2355dc7a6084b169ee9b2b9360053313f53",
          "message": "docs(speed): the 30 worst boolean losers; replay 20261115-015237\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T02:21:01-08:00",
          "tree_id": "af363b22b4d07e1fd57e96e496bed4582d6a91e1",
          "url": "https://github.com/Robokan/brepkit/commit/5e21d2355dc7a6084b169ee9b2b9360053313f53"
        },
        "date": 1794738237036,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 636621,
            "range": "± 6934",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 676136,
            "range": "± 4606",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 6995,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 426687,
            "range": "± 142218",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 14443003,
            "range": "± 261076",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "79788faa369aa86496bb9b733d507ec84ce34924",
          "message": "docs(speed): booleans past Open CASCADE's total time; replay 20261115-122809\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T13:05:32-08:00",
          "tree_id": "6036e8b2cf5b47120e8a75a4848bbcc15c454952",
          "url": "https://github.com/Robokan/brepkit/commit/79788faa369aa86496bb9b733d507ec84ce34924"
        },
        "date": 1794776909699,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 632164,
            "range": "± 6040",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 678735,
            "range": "± 29490",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 6957,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 422352,
            "range": "± 3608",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 14518131,
            "range": "± 132710",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "092baeb7a5ac8194a0ab8fd2162b2d35d02437fc",
          "message": "docs(speed): valley walk cycles and seed grid roots; replay 20261115-160737\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T16:34:55-08:00",
          "tree_id": "2799d62609c05eb1e90bd27711ae017e768b379e",
          "url": "https://github.com/Robokan/brepkit/commit/092baeb7a5ac8194a0ab8fd2162b2d35d02437fc"
        },
        "date": 1794789524045,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1100804,
            "range": "± 4505",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1161619,
            "range": "± 7472",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11621,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 739210,
            "range": "± 5586",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25100353,
            "range": "± 56828",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8a8c7b0c15568c6aa96941873894d1f01965c96c",
          "message": "docs(speed): bodies of PRs #2478 and #2496\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T17:51:42-08:00",
          "tree_id": "8f6436e0109d120fe14af6bfd14b11fa43d1b539",
          "url": "https://github.com/Robokan/brepkit/commit/8a8c7b0c15568c6aa96941873894d1f01965c96c"
        },
        "date": 1794794120584,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1152169,
            "range": "± 7095",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1218174,
            "range": "± 9982",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12119,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 768634,
            "range": "± 5491",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25742698,
            "range": "± 130002",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "505df9b92c84aca7cf0deead89311ba49f7825a7",
          "message": "docs(speed): the span index sent upstream as PR #2517\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T18:59:24-08:00",
          "tree_id": "7a1d53af5c8bac04c51f8b5991c43e408d16068c",
          "url": "https://github.com/Robokan/brepkit/commit/505df9b92c84aca7cf0deead89311ba49f7825a7"
        },
        "date": 1794798159342,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 825955,
            "range": "± 11886",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 845203,
            "range": "± 26932",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8303,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 536767,
            "range": "± 10724",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18232705,
            "range": "± 81153",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7ca2f2a563115785349fe5f04fff8ba34d055982",
          "message": "Merge remote-tracking branch 'origin/main'\n\n# Conflicts:\n#\tbuzzcad-corpus",
          "timestamp": "2026-11-15T20:22:43-08:00",
          "tree_id": "8080cbde7903f76a011cb80afa49170a1ad24c03",
          "url": "https://github.com/Robokan/brepkit/commit/7ca2f2a563115785349fe5f04fff8ba34d055982"
        },
        "date": 1794803160363,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 666075,
            "range": "± 5748",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 709305,
            "range": "± 43015",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8148,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 449364,
            "range": "± 5400",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 15371838,
            "range": "± 263766",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "510a201437324150474443ea0745a29ee6ce497c",
          "message": "docs(buzzcad): progress row for ten both-fail fillets\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T22:01:14-08:00",
          "tree_id": "7b9f19c0a48c52405c6748257b9bcc87125b63a6",
          "url": "https://github.com/Robokan/brepkit/commit/510a201437324150474443ea0745a29ee6ce497c"
        },
        "date": 1794809084404,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 911102,
            "range": "± 2102",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 968750,
            "range": "± 2375",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10795,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 596195,
            "range": "± 12089",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20626783,
            "range": "± 164883",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6135b0553a8f5f07c7bcfd9b43f93a35fdd4c45f",
          "message": "Merge upstream 4.11.28\n\nUpstream landed the speed PRs #2496 and #2537 (the span index and the\nclear-edge skip, with the maintainer's review fixes and a projection\nthat proves its foot nearest), and its own fixes since 4.11.25.\n\nResolutions:\n\n- math: the span index is upstream's, with the fork's line hits and\n  nearest-point lookups the classifier still reads; the fork's own\n  closest-point search goes, upstream's proven projection replaces it.\n- algo (face splitter): upstream's holes in a winding-chain band are\n  carried into the fork's split band builder, which the touching-saddle\n  split shares; a cylinder piece and a torus piece both read their\n  winding.\n- algo (builder_solid): upstream's new pass splits a curve that shares\n  its ends with another path. A coplanar face's section along a curved\n  edge reaches assembly as the edge's chord, on a plane the curve lies\n  in and on no face a curve of its group bounds; it stands for the\n  curve, as a ball's chord does for its arc, and joins its path\n  (`spline_cap_flush_fuse` fell back without it).\n- blend: upstream's plane/cylinder side round is tried first, the\n  fork's ruling round after it; the notch check reads a B-spline cap\n  edge piece by piece within upstream's convex region.\n- tessellate: upstream's chord splitting and edge breaks; the fork's\n  snap of curve ends to vertices a file's tolerance off stays.\n\nPose sweep and truth audit match upstream line for line. Tests: 4,588\npass; `rod_lying_on_a_plate_into_a_block_fuses_exactly` fails at pose 1,\nturn 0 as it does on main before this merge.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T12:34:23-08:00",
          "tree_id": "4aa035b5f00b99349c5e0a70501c72be5fbada1d",
          "url": "https://github.com/Robokan/brepkit/commit/6135b0553a8f5f07c7bcfd9b43f93a35fdd4c45f"
        },
        "date": 1794861493117,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 941844,
            "range": "± 1587",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 999781,
            "range": "± 10171",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11423,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 616717,
            "range": "± 3027",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21599394,
            "range": "± 162277",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3630d0d182ed75030970085198d36707e6c0d3aa",
          "message": "Merge remote-tracking branch 'origin/main'",
          "timestamp": "2026-11-16T16:40:14-08:00",
          "tree_id": "a7263491d70cc6fb267a1f775ab09521e7592203",
          "url": "https://github.com/Robokan/brepkit/commit/3630d0d182ed75030970085198d36707e6c0d3aa"
        },
        "date": 1794878522308,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1182051,
            "range": "± 4813",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1251248,
            "range": "± 18632",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13313,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 778970,
            "range": "± 13168",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27319107,
            "range": "± 182760",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c919c69ea9f73a7bb0206fa7603fa6899ff80e53",
          "message": "Merge remote-tracking branch 'origin/main'",
          "timestamp": "2026-11-16T17:24:22-08:00",
          "tree_id": "5321428d050ee263f0cbaaa1857360208f49d3e5",
          "url": "https://github.com/Robokan/brepkit/commit/c919c69ea9f73a7bb0206fa7603fa6899ff80e53"
        },
        "date": 1794878944011,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 942287,
            "range": "± 6769",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 998432,
            "range": "± 1441",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11549,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 611053,
            "range": "± 58832",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21007529,
            "range": "± 228874",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a8d35f152765a36a1d825105a021b6388732c014",
          "message": "chore: corpus with the 4.11.28 merge's replays and notes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T17:28:58-08:00",
          "tree_id": "07ed49488073208615739a0b4f3cd6403236f904",
          "url": "https://github.com/Robokan/brepkit/commit/a8d35f152765a36a1d825105a021b6388732c014"
        },
        "date": 1794879170313,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1167685,
            "range": "± 3038",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1238039,
            "range": "± 262376",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13199,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 765792,
            "range": "± 1729",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26154527,
            "range": "± 355909",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7a4cb65e490912ff5951dea5d9317b4357b6a1d9",
          "message": "docs(buzzcad): progress row for the merge's regressions; the fixes not yet sent upstream\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T18:27:02-08:00",
          "tree_id": "f8f6f9ec1a5ce45d6207ef11483eafd85129935c",
          "url": "https://github.com/Robokan/brepkit/commit/7a4cb65e490912ff5951dea5d9317b4357b6a1d9"
        },
        "date": 1794882629768,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 941424,
            "range": "± 3990",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000026,
            "range": "± 2186",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11948,
            "range": "± 243",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 615417,
            "range": "± 2682",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21064565,
            "range": "± 78265",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f134834cd77d3fad1b97b44cda98bcc972c01bef",
          "message": "chore: corpus with the speed tools\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T18:40:38-08:00",
          "tree_id": "4f24435fc129c152d6554ef15c450b9f787b7b87",
          "url": "https://github.com/Robokan/brepkit/commit/f134834cd77d3fad1b97b44cda98bcc972c01bef"
        },
        "date": 1794883463990,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 938210,
            "range": "± 63457",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 998206,
            "range": "± 2406",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11384,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 622386,
            "range": "± 7984",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20925294,
            "range": "± 58051",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fd556197ab5b07d11862e477353a580b2f952539",
          "message": "docs(speed): where the speed tools and case sets live\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T18:41:03-08:00",
          "tree_id": "8f703561c085dcdfdb7fdf9a515d5c313f32c38b",
          "url": "https://github.com/Robokan/brepkit/commit/fd556197ab5b07d11862e477353a580b2f952539"
        },
        "date": 1794883680761,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1005209,
            "range": "± 10193",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1060092,
            "range": "± 24029",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10806,
            "range": "± 268",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 675048,
            "range": "± 5046",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21268559,
            "range": "± 54197",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b47b7aa11583b197f8aabba9a446f388669f9439",
          "message": "chore: corpus with the volume replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-16T23:39:00-08:00",
          "tree_id": "27662ac457447bfe18d94d1e55cf1f82ff3c8b20",
          "url": "https://github.com/Robokan/brepkit/commit/b47b7aa11583b197f8aabba9a446f388669f9439"
        },
        "date": 1794901325709,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 783958,
            "range": "± 86560",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 891016,
            "range": "± 103792",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8370,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 539943,
            "range": "± 54525",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16116161,
            "range": "± 1439709",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "bd5c1ab51babbcafaa7e8436fde0f7024d9cad49",
          "message": "docs(speed): S6, display data side by side; S5 looked at\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T01:09:25-08:00",
          "tree_id": "8fbc7db3c91c1f540225d3c922f7eeda5a31013f",
          "url": "https://github.com/Robokan/brepkit/commit/bd5c1ab51babbcafaa7e8436fde0f7024d9cad49"
        },
        "date": 1794906763681,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 942558,
            "range": "± 18455",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000019,
            "range": "± 1536",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11703,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 611254,
            "range": "± 2289",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20994703,
            "range": "± 47108",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b55aacc949ac7b50d70f2f5494c6199bd5348fd3",
          "message": "docs(speed): S5, a big body's query mesh scales with it, creases exact\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T08:08:52-08:00",
          "tree_id": "aed01be099145052ee59a0c9a169339d836f2e46",
          "url": "https://github.com/Robokan/brepkit/commit/b55aacc949ac7b50d70f2f5494c6199bd5348fd3"
        },
        "date": 1794931968112,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1281848,
            "range": "± 185496",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1238216,
            "range": "± 4094",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13578,
            "range": "± 315",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 770026,
            "range": "± 3169",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26345143,
            "range": "± 242814",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b66960dd37b767053709e913dfe2c514de14d8e0",
          "message": "fix(blend): swallow a curved narrow face between tilted end faces\n\nAn open round wider than the narrow face beside it pivots on the face's\nfar edge, and the face goes. That was taken only where the far edge's\nends lay in the round's end sections, so a fan blade's tip (a strip\nrounded past its width, its ends leaning) failed.\n\n- The far edge is carried straight on past its free ends, so the end\n  sections still find their pivot; only the inner sections are held to\n  lie on the faces.\n- The band is carried past its ends and cut back to the end faces. The\n  pivoted contact ends exactly on the far edge's corner (it stopped\n  1e-5 off, leaving sliver edges the incidence audit refused), and the\n  other contacts are snapped onto the cap's corner edges.\n- The residual check reads the contact only on tangent sides, and skips\n  pivoted end sections clamped to a B-spline's domain.\n- An open round whose narrow face cannot be swallowed keeps its walked\n  contacts, as before.\n\nTest `fillet_swallow_with_tilted_ends.rs`: a leaning strip rounded at\nr 0.8 to 2, the removed sweep integrated. Below r 1.25 the solid is\nexact but the end face's mesh doubles a triangle over its shallow\nnotch, so the mesh is checked from 1.25.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T09:14:33-08:00",
          "tree_id": "e266559f831481db8780c73bb7927d11dde285f4",
          "url": "https://github.com/Robokan/brepkit/commit/b66960dd37b767053709e913dfe2c514de14d8e0"
        },
        "date": 1795022352705,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1212089,
            "range": "± 8229",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1284360,
            "range": "± 70358",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14273,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 789016,
            "range": "± 3542",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27575060,
            "range": "± 247524",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c6a04316fd9d454ecc2d97a05d38d075f071e81d",
          "message": "docs(buzzcad): work autonomously, sending each fix upstream as it lands\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T11:27:56-08:00",
          "tree_id": "619d05b16d67a5e8756da626794612dc965e5168",
          "url": "https://github.com/Robokan/brepkit/commit/c6a04316fd9d454ecc2d97a05d38d075f071e81d"
        },
        "date": 1795030960442,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 942164,
            "range": "± 10206",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1001281,
            "range": "± 4513",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11140,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 618966,
            "range": "± 22447",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21463372,
            "range": "± 548665",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "30cc0128fc78af5de81236c0ef10dd8b1b57834f",
          "message": "fix(blend): cut out the crossing of a round's contact past a tight tip\n\nA round a little wider than the bend at its outline's tip cannot roll\nround the tip: its contact on the plane runs back past it, loops and\ncrosses itself. It was refused (\"turns back on itself\").\n\nThe crossing is cut out. The two sections through the crossing point,\npinned by a Newton solve on the walker, bound the cut: both are arcs of\none ball, centred where the ball's path crosses itself. Between them the\ncontact on the plane stands still at the crossing point, the contact on\nthe wall runs on as walked, and each section is the arc from the point\nto the wall contact, tangent to the wall there. The band is three\ninterpolated pieces joined C0. The run-on check reads each piece apart,\nand the residual check skips tangency where a contact stands still.\n\nThe repro tool gains FACES (each face's area) and FLIPFACE takes a list.\n\nTest `fillet_round_past_a_tip.rs`: a B-spline nose bending 22.5,\nrounded at r 21 to 26, the removed volume against its rate below the\nbend; refused without the change.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T13:09:03-08:00",
          "tree_id": "7413cd1ac0669a4148a7699854e647569aeadfb3",
          "url": "https://github.com/Robokan/brepkit/commit/30cc0128fc78af5de81236c0ef10dd8b1b57834f"
        },
        "date": 1795036383223,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1175060,
            "range": "± 2972",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1244693,
            "range": "± 3723",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13653,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 768938,
            "range": "± 2326",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27039955,
            "range": "± 406682",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "48b567c7570244cc2535463fcd162a1f9f7e74ef",
          "message": "docs(buzzcad): the fillet backlog sent upstream as #2639\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T14:17:05-08:00",
          "tree_id": "4019795900e40ef81251919c8b23820d1c03c99e",
          "url": "https://github.com/Robokan/brepkit/commit/48b567c7570244cc2535463fcd162a1f9f7e74ef"
        },
        "date": 1795040405188,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 705082,
            "range": "± 5164",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 748229,
            "range": "± 7603",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8366,
            "range": "± 517",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 471071,
            "range": "± 8958",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 15908623,
            "range": "± 66996",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9a28fe1cd2d4d5d729279c60313fa2c38172b6fc",
          "message": "chore: ignore extra cargo target directories\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T14:17:36-08:00",
          "tree_id": "2e4ea7c48bf3e83c4caa2698d850d99cd4bf9bba",
          "url": "https://github.com/Robokan/brepkit/commit/9a28fe1cd2d4d5d729279c60313fa2c38172b6fc"
        },
        "date": 1795040618314,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 821210,
            "range": "± 22240",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 910535,
            "range": "± 14197",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9787,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 546247,
            "range": "± 7745",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18850587,
            "range": "± 21436",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a6572fa8d75d6fdd95ad3ae3711b80efe0176765",
          "message": "docs(buzzcad): the spindle torus read-back and the held 4.11.32 merge; corpus_fillet FACES checks orientation\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T15:11:40-08:00",
          "tree_id": "b2ce7d628864b54fee837a1d5115a80033bb076e",
          "url": "https://github.com/Robokan/brepkit/commit/a6572fa8d75d6fdd95ad3ae3711b80efe0176765"
        },
        "date": 1795043752094,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1174638,
            "range": "± 18352",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1256787,
            "range": "± 39240",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12470,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 786556,
            "range": "± 8669",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25232575,
            "range": "± 69101",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a9e43f8d21ba11cd539265f1dece9844630f3b2a",
          "message": "fix(topology): with no seed, face normals follow the readings' convention\n\n`normalize_face_normals` reads each face's boundary winding about its\neffective normal and turns the faces that disagree with the solid's\nconvention. With no seed to read that convention from (a round that\nrebuilt every face of its input, both outlines of a plate rounded), the\nrebuilt faces voted on it. Where more bands were built backwards than\ninput faces were trimmed right, the vote went backwards and every face\nwas turned to match: each loop then ran clockwise about a normal facing\nout. brepkit's own measures take a loop's region either way, but a STEP\nreader on a closed surface takes such a loop as a hole: a spindle torus\nband read back as the whole torus less the face.\n\nThe readings are all taken in one convention, a boundary running\ncounterclockwise about its face's effective normal, so with no seed\nthat convention holds and the faces built backwards are the ones turned.\n\nTest `fillet_rounded_both_outlines_wound_out.rs`: a plate read from STEP\nrounded round both outlines; its caps' loops run counterclockwise about\ntheir normals (clockwise without the change). The orientation unit tests\nnow expect turned faces turned back however many there are.\n\n`corpus_fillet` FACES=1 prints each face's orientation, loop winding and\nan off-normal classification; FACES=loops, FACES=surfaces, FACESIN.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T17:15:06-08:00",
          "tree_id": "49f9fe8ed2b4fdf8b785c451243e3b7cba386d1f",
          "url": "https://github.com/Robokan/brepkit/commit/a9e43f8d21ba11cd539265f1dece9844630f3b2a"
        },
        "date": 1795051100908,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 944942,
            "range": "± 22702",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000552,
            "range": "± 5246",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11221,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 615955,
            "range": "± 4782",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20968871,
            "range": "± 27924",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0ad0295407b64ba7e49289be5d12a8f1a8a4a025",
          "message": "chore: corpus with the tip, orientation and measure fixes' replays\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T18:01:57-08:00",
          "tree_id": "aa8a3ecac97359fe5bbdc7703705aa8d02bed366",
          "url": "https://github.com/Robokan/brepkit/commit/0ad0295407b64ba7e49289be5d12a8f1a8a4a025"
        },
        "date": 1795053928261,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 985714,
            "range": "± 11818",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1036328,
            "range": "± 9296",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10629,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 659300,
            "range": "± 6499",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20755284,
            "range": "± 55100",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f804d2b6e279363d8a9b172cb75854dd89065e04",
          "message": "docs(buzzcad): 4.11.32 held on its branch for the trimmer's crossing loops\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T00:55:12-08:00",
          "tree_id": "fd5aa55d31d7644f4155ebccf547f13b44dafef8",
          "url": "https://github.com/Robokan/brepkit/commit/f804d2b6e279363d8a9b172cb75854dd89065e04"
        },
        "date": 1795078708648,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 944823,
            "range": "± 68173",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000759,
            "range": "± 16869",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11161,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 614197,
            "range": "± 2693",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21105167,
            "range": "± 89448",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "658ef96776ae8e86e55e9791174814c8b5c489da",
          "message": "chore: corpus with the ledge run-up replay and note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T16:51:14-08:00",
          "tree_id": "7403e1360ea64bba8c29ba675fb440165d81f2a0",
          "url": "https://github.com/Robokan/brepkit/commit/658ef96776ae8e86e55e9791174814c8b5c489da"
        },
        "date": 1795136122328,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1162247,
            "range": "± 3296",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1228907,
            "range": "± 43408",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13545,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 761541,
            "range": "± 2355",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26303606,
            "range": "± 100464",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8c55984235513512e54ce89bbdc4420f6e549c50",
          "message": "docs(buzzcad): the ledge run-up sent upstream as #2641\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T17:40:03-08:00",
          "tree_id": "9e69a95f944fe770642c48a695a423f3d69cc27e",
          "url": "https://github.com/Robokan/brepkit/commit/8c55984235513512e54ce89bbdc4420f6e549c50"
        },
        "date": 1795139038475,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1170418,
            "range": "± 3237",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1235694,
            "range": "± 1655",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13365,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 766906,
            "range": "± 2497",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26613328,
            "range": "± 91196",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "11620e938bd496074f786079122def6eaddce496",
          "message": "chore: corpus with the convex run-off replay and note\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-19T19:42:54-08:00",
          "tree_id": "c3727e540e94bcdbedd9f62148842e207308bd8b",
          "url": "https://github.com/Robokan/brepkit/commit/11620e938bd496074f786079122def6eaddce496"
        },
        "date": 1795146395296,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1171972,
            "range": "± 4042",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1237541,
            "range": "± 1994",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13349,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 766829,
            "range": "± 3832",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26212485,
            "range": "± 33475",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "02f6948a6faf2bd9d67e67786baaa3450fcc9e5d",
          "message": "chore: corpus with the 4.11.32 merge's replays\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T01:31:22-08:00",
          "tree_id": "d495ba11fb9559b2b1838ca1b776b0c44000f694",
          "url": "https://github.com/Robokan/brepkit/commit/02f6948a6faf2bd9d67e67786baaa3450fcc9e5d"
        },
        "date": 1795167271890,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 719718,
            "range": "± 15412",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 778977,
            "range": "± 12703",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8875,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 494073,
            "range": "± 4682",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16796599,
            "range": "± 216896",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f0b5d8a6f9994406ff777e3d8384d4a6e7b9b9ea",
          "message": "docs(buzzcad): the backlog sent upstream as #2642-#2645\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T16:17:23-08:00",
          "tree_id": "7f2a97f5628c381b57e9f7a9bb6f0b5e620fb227",
          "url": "https://github.com/Robokan/brepkit/commit/f0b5d8a6f9994406ff777e3d8384d4a6e7b9b9ea"
        },
        "date": 1795220474965,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1178103,
            "range": "± 3905",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1240006,
            "range": "± 1597",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13436,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 779930,
            "range": "± 1490",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26508391,
            "range": "± 35180",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "156c37fd402bc2eb840b64f6181f81342583fcc7",
          "message": "fix(blend): run a round's own end wall up first, and run a short band on\n\nA concave round at a ledge whose end wall runs on under the ledge ran\nthe walls up past that end wall and left the ledge's loop crossing\nitself. The end wall is now the first wall run up, its runout edge\ndropped from the wire. A NURBS band ending short of the wall it must\nreach is run on past its end section (its last span extrapolated)\nbefore the run-up is planned.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T10:07:08-08:00",
          "tree_id": "9933ca4eb8c6c99f14504d02343b3f086f54ff7f",
          "url": "https://github.com/Robokan/brepkit/commit/156c37fd402bc2eb840b64f6181f81342583fcc7"
        },
        "date": 1795284615961,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 698486,
            "range": "± 13644",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 761602,
            "range": "± 2901",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8604,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 454596,
            "range": "± 10111",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 15759283,
            "range": "± 257789",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c648c23154c98f588923bbfa7f24ad9393bef65f",
          "message": "docs(buzzcad): the 84157 fix sent up in #2641\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T11:00:32-08:00",
          "tree_id": "5d5b6e5f733ead00ff227d66331d772902a1096e",
          "url": "https://github.com/Robokan/brepkit/commit/c648c23154c98f588923bbfa7f24ad9393bef65f"
        },
        "date": 1795287827644,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 999983,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1008172,
            "range": "± 3655",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11410,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 639440,
            "range": "± 5359",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21388968,
            "range": "± 62252",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "53ff1a31d027c7711c85b04baffb9957ff6083a2",
          "message": "chore: bump the corpus to its lobe notes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T11:22:57-08:00",
          "tree_id": "dc29c623793b10a321db6b965aa29505a9bfc1da",
          "url": "https://github.com/Robokan/brepkit/commit/53ff1a31d027c7711c85b04baffb9957ff6083a2"
        },
        "date": 1795289196088,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 950234,
            "range": "± 28535",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1001864,
            "range": "± 5398",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11429,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 623732,
            "range": "± 3974",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22340656,
            "range": "± 519771",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6180acb91d483483ed24e7accfedaf595d6e00ff",
          "message": "fix(blend): a walked end on a curved cap allows the cap's stand-off too\n\nA walked round cut back to a curved cap ends each contact on the cap's\ncorner edge with its face, within as far as that edge stands off the\nface. The contact is cut on the cap's surface, so a file's skin edge\nstanding off the cap as well moves the cut by both: the allowance now\nadds the edge's stand-off from the cap. A wing's top rounded to its tip\nhad its wall contact cut 1.24e-3 from the skins' shared edge, 1.08e-3\noff the side and 1.03e-3 off the cap; the end was left to a runout\npatch whose line crossed the top's outline.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T13:35:14-08:00",
          "tree_id": "1d8cefb2f6adfa1cc3aa9814555d831bcd659b3f",
          "url": "https://github.com/Robokan/brepkit/commit/6180acb91d483483ed24e7accfedaf595d6e00ff"
        },
        "date": 1795297146941,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1179740,
            "range": "± 4749",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1242721,
            "range": "± 3519",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13595,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 792564,
            "range": "± 6654",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26547384,
            "range": "± 758525",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1336d277a2127138fe241e8634b77e4a19299130",
          "message": "docs(buzzcad): the walked cap fix sent up in #2641\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T14:20:44-08:00",
          "tree_id": "f1d4b945397705c1655ad411366bdc4d43b489d7",
          "url": "https://github.com/Robokan/brepkit/commit/1336d277a2127138fe241e8634b77e4a19299130"
        },
        "date": 1795299902415,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1195808,
            "range": "± 8662",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1257663,
            "range": "± 7660",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13097,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 810163,
            "range": "± 7845",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25916406,
            "range": "± 309638",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "bfc45a16ee38e4cb3b6fff3b72c533fab64d1f45",
          "message": "fix(blend): split off a ledge's corner a runout line cuts across\n\nA round closed by a runout patch has the patch's line on the ledge run\nfrom the contact's end to the ledge's corner. Where the ledge's outline\nfirst steps a little the round's way along a short edge and then\ncrosses that line, the ledge's loop ran out past the crossing and back,\ncrossing itself. The line is now cut at the crossing: the ledge keeps\nit to there and its outline on from there, the corner cut off becomes\na face of its own on the ledge's surface, and the patch takes the line\nin two pieces.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T16:34:40-08:00",
          "tree_id": "dbe189cd2431083e7f651d03c910c1b5ddb2bf35",
          "url": "https://github.com/Robokan/brepkit/commit/bfc45a16ee38e4cb3b6fff3b72c533fab64d1f45"
        },
        "date": 1795307882427,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 994675,
            "range": "± 11376",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1035733,
            "range": "± 10775",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11818,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 633322,
            "range": "± 6600",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21991048,
            "range": "± 245218",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ab6a2eaf019de36c5e73d96e9553d6dee44952f8",
          "message": "docs(buzzcad): the runout notch fix sent up in #2641\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T17:21:10-08:00",
          "tree_id": "9f671078960de4a04358ba6b937df335055a0520",
          "url": "https://github.com/Robokan/brepkit/commit/ab6a2eaf019de36c5e73d96e9553d6dee44952f8"
        },
        "date": 1795310674821,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 877866,
            "range": "± 27910",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 905857,
            "range": "± 35404",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10045,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 578960,
            "range": "± 6328",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19382294,
            "range": "± 75923",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "70d342365fc658913affebf4c8e1944e7a6656ab",
          "message": "docs(buzzcad): the Tuner corner fix, corpus bumped to its notes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T23:44:34-08:00",
          "tree_id": "b00f23f0f219066c9408ee6d3a44744b70d58d5f",
          "url": "https://github.com/Robokan/brepkit/commit/70d342365fc658913affebf4c8e1944e7a6656ab"
        },
        "date": 1795333682942,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 951359,
            "range": "± 2902",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1003878,
            "range": "± 11618",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11337,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 626756,
            "range": "± 26738",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21250521,
            "range": "± 334466",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "04872741e89bfd98726708886d2be0af72fc47a0",
          "message": "docs(buzzcad): #2646 landed the stack; the rest of #2641 is #2685\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T01:31:38-08:00",
          "tree_id": "cabfa1859744d5476a650d0d1e459d29305e8516",
          "url": "https://github.com/Robokan/brepkit/commit/04872741e89bfd98726708886d2be0af72fc47a0"
        },
        "date": 1795340109165,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 958914,
            "range": "± 14407",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1018582,
            "range": "± 7207",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11566,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 625618,
            "range": "± 3431",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21996810,
            "range": "± 129942",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f3ed140ec4f4dedd4b327f725fd3c1ae24a76af7",
          "message": "chore(buzzcad): corpus with the 4.11.36 merge's replays\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T13:40:34-08:00",
          "tree_id": "8868926879d97ee3c85098a96f00e365dbae460a",
          "url": "https://github.com/Robokan/brepkit/commit/f3ed140ec4f4dedd4b327f725fd3c1ae24a76af7"
        },
        "date": 1795383877971,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1179679,
            "range": "± 30896",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1249560,
            "range": "± 5850",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13462,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 795297,
            "range": "± 2544",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26642914,
            "range": "± 101823",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a5fff15840bd5bce4e1789f1b65e165eb7cacdc3",
          "message": "docs(buzzcad): the 4.11.36 merge's fixes are #2718 and #2724\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T15:36:42-08:00",
          "tree_id": "4d9cc15a69936f0ffc7cab3d9d3ebfeafc0d5206",
          "url": "https://github.com/Robokan/brepkit/commit/a5fff15840bd5bce4e1789f1b65e165eb7cacdc3"
        },
        "date": 1795390802350,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 949224,
            "range": "± 6814",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1003011,
            "range": "± 19626",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11407,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 625735,
            "range": "± 1888",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21503361,
            "range": "± 73827",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "817b52b89fc4fa54136da0b3dd1055624e767668",
          "message": "docs(buzzcad): 7 of the merge's lost booleans back\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T01:33:51-08:00",
          "tree_id": "53019fe6003996e955ea7a21d538bd55cb212e62",
          "url": "https://github.com/Robokan/brepkit/commit/817b52b89fc4fa54136da0b3dd1055624e767668"
        },
        "date": 1795426637763,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 948187,
            "range": "± 19812",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1002545,
            "range": "± 2228",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11663,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 625923,
            "range": "± 2455",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21328677,
            "range": "± 38021",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2810a53bca6212630e3914f1a5471d00cc3ddfc1",
          "message": "docs(buzzcad): the one-step designs, and the near-flat cone cutoff\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T08:20:37-08:00",
          "tree_id": "b01f62a20a0c65d8a6dbd00a9bc53c5dc409945f",
          "url": "https://github.com/Robokan/brepkit/commit/2810a53bca6212630e3914f1a5471d00cc3ddfc1"
        },
        "date": 1795451073032,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1222093,
            "range": "± 6083",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1294376,
            "range": "± 4946",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14712,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 809086,
            "range": "± 4029",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27298178,
            "range": "± 43711",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9b3eeba0c3e8186772eae03b7846ae59a6f70812",
          "message": "docs(buzzcad): the long-chord sag fix and replay 20261123-134249\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T15:21:33-08:00",
          "tree_id": "d6d6d0713dd4d0fb47bb3dac0db5b034fd8e2de4",
          "url": "https://github.com/Robokan/brepkit/commit/9b3eeba0c3e8186772eae03b7846ae59a6f70812"
        },
        "date": 1795476291659,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 857637,
            "range": "± 21284",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 908676,
            "range": "± 19506",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9850,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 570876,
            "range": "± 4712",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19221593,
            "range": "± 75397",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "eb1e5d978cc48e016446fb520c8238a59e9d9219",
          "message": "docs(buzzcad): the rim-arc chamfer and the walked ball corner\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T21:10:33-08:00",
          "tree_id": "0983405abce3144505eb1d99574ea97d1aff366e",
          "url": "https://github.com/Robokan/brepkit/commit/eb1e5d978cc48e016446fb520c8238a59e9d9219"
        },
        "date": 1795497284296,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1168378,
            "range": "± 2371",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1237103,
            "range": "± 2322",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13650,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 776046,
            "range": "± 5232",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26428419,
            "range": "± 74746",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d17441e1c69a14c5d21f3578213a91618d1b27d3",
          "message": "fix(blend): merge a chamfer end's two coplanar faces at an inside corner\n\nA chamfer whose edge ends at an inside corner of two end faces in one\nplane (a strip's top running into a post rising above it, its wall into a\nslab beside the post) bares a triangle between them. The triangle was\nspliced into one end face and the other was left beside it in the same\nplane, a face too many. The two are now merged into one.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T23:40:36-08:00",
          "tree_id": "0d1d57f48c911586dc620ead1bd771f904bec708",
          "url": "https://github.com/Robokan/brepkit/commit/d17441e1c69a14c5d21f3578213a91618d1b27d3"
        },
        "date": 1795506283205,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1168572,
            "range": "± 4271",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1236391,
            "range": "± 4299",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13777,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 783279,
            "range": "± 2803",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26614994,
            "range": "± 328259",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "bf1eae653ce1d9e968f87b9cb4819e6e62c5259e",
          "message": "chore: corpus with replay 20261124-095909\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T11:57:47-08:00",
          "tree_id": "769354d5608a89bc4f42325edc6c6aa1c478be74",
          "url": "https://github.com/Robokan/brepkit/commit/bf1eae653ce1d9e968f87b9cb4819e6e62c5259e"
        },
        "date": 1795550494131,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1176426,
            "range": "± 14650",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1245513,
            "range": "± 40373",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13645,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 782108,
            "range": "± 4920",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26506948,
            "range": "± 100493",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "698584849ab402a7147c7d89919ade6a6427020b",
          "message": "chore: corpus with fillet replay 20261124-171439\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T17:21:00-08:00",
          "tree_id": "b40333296aac3d3dea2d069316fdee1e6825d9ac",
          "url": "https://github.com/Robokan/brepkit/commit/698584849ab402a7147c7d89919ade6a6427020b"
        },
        "date": 1795569901114,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1170096,
            "range": "± 3505",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1236285,
            "range": "± 3205",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13560,
            "range": "± 455",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 784418,
            "range": "± 4535",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26471117,
            "range": "± 31462",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "316e571bae28604e8b5f0081874c4c1c387fea51",
          "message": "chore: corpus with fillet replay 20261124-213005\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T21:40:09-08:00",
          "tree_id": "544febf338d3c4dd2a18f795b6355117f70f515a",
          "url": "https://github.com/Robokan/brepkit/commit/316e571bae28604e8b5f0081874c4c1c387fea51"
        },
        "date": 1795585432000,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 940072,
            "range": "± 28974",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 938366,
            "range": "± 50672",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9497,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 633746,
            "range": "± 35868",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19587873,
            "range": "± 1125869",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f48847268dd99c01f1ec2cd0ef77d2d10138f629",
          "message": "fix(blend): a kinked rim's pre-pass leaves an unreadable edge to fail alone\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T22:34:23-08:00",
          "tree_id": "5feab8dc2bce5f9d0f7a7e71101c3894ecb28384",
          "url": "https://github.com/Robokan/brepkit/commit/f48847268dd99c01f1ec2cd0ef77d2d10138f629"
        },
        "date": 1795588675117,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 820919,
            "range": "± 15370",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 908818,
            "range": "± 20296",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9989,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 566297,
            "range": "± 7097",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19367682,
            "range": "± 34007",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d21402d85bd7ffcab2e10d4271eb63384f2ddf35",
          "message": "refactor(blend): closure_kink returns an Option\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T23:42:26-08:00",
          "tree_id": "cb9972860fe6a05baf84b70fdeb94cea6048b4c3",
          "url": "https://github.com/Robokan/brepkit/commit/d21402d85bd7ffcab2e10d4271eb63384f2ddf35"
        },
        "date": 1795592750316,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 950610,
            "range": "± 57308",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000324,
            "range": "± 13117",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11417,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 626304,
            "range": "± 3494",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21670288,
            "range": "± 173594",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f15bd3ec84cdea2b0f9156d24e186ddd9d36c493",
          "message": "fix(blend): round a closed rim past its outline's tightest bend\n\nA plane cap's closed rim on a wall square to it, rounded at a radius\nlarger than the outline's tightest convex bend, was refused: the cap\ncontact, the outline inset by the radius, crosses itself at each tip.\nThe rim is now split at each crossing's feet before the build and only\nthe pieces between the tips are rounded; after it, each tip is rounded\non by two faces meeting along the crease where the round folds over\nitself, and below it along the section through the tightest bend.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T01:35:05-08:00",
          "tree_id": "3ddffdd45c0ca6cf63a38911775e1ae6d2bc8ea3",
          "url": "https://github.com/Robokan/brepkit/commit/f15bd3ec84cdea2b0f9156d24e186ddd9d36c493"
        },
        "date": 1795599539668,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1184231,
            "range": "± 31942",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1249331,
            "range": "± 6270",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13680,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 794477,
            "range": "± 6671",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26514670,
            "range": "± 263615",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "757d41f185097e0c41291af63a1c2452747f4117",
          "message": "chore: corpus after the 4.11.56 merge replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T11:19:31-08:00",
          "tree_id": "b8b98503fa89eb2ac059ddd53f6466ac38f2c2f4",
          "url": "https://github.com/Robokan/brepkit/commit/757d41f185097e0c41291af63a1c2452747f4117"
        },
        "date": 1795634669794,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1178258,
            "range": "± 10445",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1239061,
            "range": "± 18196",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12292,
            "range": "± 551",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 746405,
            "range": "± 10140",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25192657,
            "range": "± 118539",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9ffaa75442b8cd38a04068aaa2ec9fa2124349f3",
          "message": "docs: note #2914 and the ellipse revolve fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T21:26:22-08:00",
          "tree_id": "e40e6662af16d8ca8d643074fa994f425fc20c70",
          "url": "https://github.com/Robokan/brepkit/commit/9ffaa75442b8cd38a04068aaa2ec9fa2124349f3"
        },
        "date": 1795671049250,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1201468,
            "range": "± 2155",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1270825,
            "range": "± 3288",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14009,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 752220,
            "range": "± 3412",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27479972,
            "range": "± 125910",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ceea342fc104e2f510eb131be7e8f3b2bd45ce65",
          "message": "fix(operations): a part turn of an ellipse or spline edge sweeps one wall\n\nA part turn built the wall of a curved profile edge other than a circle\none face per quarter turn, while its line and circle neighbours' bands\nmerged into one face each: a half turn of an ellipse arc gave two wall\nfaces, three quarters three. The wall is now one rational surface with a\nspan per quarter turn, bounded by the edge at each end and the rim arcs\nof every quarter. An edge with an end on the axis keeps its wedges.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-26T13:43:37-08:00",
          "tree_id": "094854f0a7391213734fa00282cc4293499fb01b",
          "url": "https://github.com/Robokan/brepkit/commit/ceea342fc104e2f510eb131be7e8f3b2bd45ce65"
        },
        "date": 1795730833828,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 878890,
            "range": "± 16810",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 941296,
            "range": "± 15870",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9941,
            "range": "± 188",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 551944,
            "range": "± 3146",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19800924,
            "range": "± 95155",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "24259a925beb6095a6039c7776939156b9d4cbe4",
          "message": "perf(check): integrate a wall closed along u over its domain\n\nA full turn of an ellipse or spline profile edge sweeps one rational\nB-spline wall with the turn along u. The whole-domain integral took walls\nclosed along v only, so this one fell to Green's theorem along its\nboundary, which projects every boundary point: 15 ms for one wall. It is\nnow read as its transpose, u and v swapped and the sign negated, and its\nsolid's volume takes 2.65 ms rather than 24.8 ms, the same value to 3e-15.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-26T18:41:43-08:00",
          "tree_id": "7a9e83012fc69b565749c8a137a6cfb0fdc8012a",
          "url": "https://github.com/Robokan/brepkit/commit/24259a925beb6095a6039c7776939156b9d4cbe4"
        },
        "date": 1795747520295,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 892162,
            "range": "± 12486",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 950028,
            "range": "± 20094",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9679,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 554959,
            "range": "± 30175",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19877142,
            "range": "± 74119",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f0312e25b43cb36b13ea2461a557746d514d2346",
          "message": "fix(operations,check): revolve a dome or an egg as one wall, full or part turn\n\nA profile's ellipse or spline edge with an end on the axis (a dome's\nmeridian) or both (an egg's) was swept a quarter turn at a time, and a full\nturn left every face four times. It now sweeps one wall, as an edge clear of\nthe axis does: a full turn closes the wall to a point at each end on the\naxis, its wire the rim and seam (a dome) or the seam alone (an egg), and a\npart turn builds the wall whole, its quarters closing at the axis, and\nmerges the line bands beside it. An edge meeting the axis between its ends\nkeeps its wedges.\n\nTwo readers took such a wall wrong. The ray cast's inside test drew the\nwall's wire in (u, v), where the pole projects to any u, and read the\ndome's wall as a sliver, so every point classified inside out: a wall\nbounded by its rims and seam is now the whole surface. And the egg, closed\nround u with a pole at each end of v, went to the adaptive mesher, which\nleft T-junctions by the poles: it now takes the structured grid, each pole\none vertex.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-26T20:08:32-08:00",
          "tree_id": "820f080985941ec5e4d7ec0fa5839da2a4c4deb1",
          "url": "https://github.com/Robokan/brepkit/commit/f0312e25b43cb36b13ea2461a557746d514d2346"
        },
        "date": 1795752779663,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1211803,
            "range": "± 3437",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1280062,
            "range": "± 5525",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13805,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 759430,
            "range": "± 6171",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27906933,
            "range": "± 74927",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5b13a663719872da102370b47cab41d7fbeb2584",
          "message": "fix(operations): retry a boolean with B-spline walls closed round a turn split in two\n\nA wall closed round a turn as one B-spline (a tube, or a prism's side on a\nclosed profile, as files write them) splits into nothing in a boolean: the\nface splitter reads every B-spline surface as an open patch, so its rims\nclose to points in (u, v) and its seam's two runs lie on one line. When the\nexact boolean fails, each such wall is split along its middle into two open\nhalves, its rims cut where the middle line meets them and the other faces on\nthose rims (a prism's caps) given the two pieces, and the boolean is tried\nagain. The retry is kept only where it stays exact; otherwise the boolean\ngoes on as before with the inputs as they came.\n\nOf 116 failing corpus steps whose first fault is such a wall, 12 now come\nout exact at Open CASCADE's volume, and one where Open CASCADE's own result\nis wrong; most of the rest fail next on another face.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-26T22:29:16-08:00",
          "tree_id": "5c7d3e2ac008ffec1049acd916435529bf824eee",
          "url": "https://github.com/Robokan/brepkit/commit/5b13a663719872da102370b47cab41d7fbeb2584"
        },
        "date": 1795761199304,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1199437,
            "range": "± 1888",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1264665,
            "range": "± 10773",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13727,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 741552,
            "range": "± 3221",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27064638,
            "range": "± 42595",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b5463e121178e56597294a7836be6d1fe284e81d",
          "message": "fix(check,operations): a closed B-spline wall is whole only where its rims are its surface's ends\n\nThe whole-surface reading of a closed B-spline face (its wire the seam\nboth ways plus closed rims) also caught a band cut from the middle of a\ntaller wall, whose rims are closed curves round the surface away from\nits ends. The containment pre-check then read the band as the whole\nsurface and dropped a piece of a boolean, which fell back to a mesh.\nEach closed rim must now lie on an end of the surface (sampled at three\npoints, projected and evaluated back), and the egg mesher takes only a\nseam-only wire.\n\nTest: a band of a longer closed wall classifies points past its caps\noutside.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T01:21:19-08:00",
          "tree_id": "c4bb817823e5c9226bb65dec4c4c2eeb1ef69cd7",
          "url": "https://github.com/Robokan/brepkit/commit/b5463e121178e56597294a7836be6d1fe284e81d"
        },
        "date": 1795771486295,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 679634,
            "range": "± 10274",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 741014,
            "range": "± 9369",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8869,
            "range": "± 533",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 441579,
            "range": "± 5321",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 15505612,
            "range": "± 309040",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e08e1321fb6331f5e6bdf9c3346bede19ac06d04",
          "message": "perf(check): settle a B-spline face's volume at its partials' noise, and match its sides through their knots' rounding\n\nA degree-5 wall whose 48-pole curve ends in a knot span about 4000 times\nnarrower than its domain took seconds to measure, for two reasons.\n\nThe adaptive quadrature asked for 1e-12 of the integral, but in that span\nthe de Boor partials carry rounding noise of about 1e-11, so the halving\nnever settled and ran to its depth limit. It now stops once a halving\nshrinks the gap by less than eight times, provided the gap is already\nwithin 1e-9 of the integral: past that the gap is the samples' noise.\n\nThe whole-domain path needs the face's edges to be its surface's sides,\nand their knots had to match exactly forward or to 4 ulps of the span\nreversed. A file's edges differ from the surface's knots by the domain's\nrounding (one mirrored, one in the last digit), so the face fell to the\nslower integral that projects every boundary point. Knot spans now match\neither way within that rounding, so long as it also stays within 1e-9 of\nthe span.\n\nOn two such parts the volume takes 0.017 s and 0.13 s, from 10 s and 78 s (on a loaded machine),\nunchanged to the digits shown (38.8308, 1885.7562).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T14:09:06-08:00",
          "tree_id": "6fc75bb6eab0eb3c4f4d07e424105037ca840ef1",
          "url": "https://github.com/Robokan/brepkit/commit/e08e1321fb6331f5e6bdf9c3346bede19ac06d04"
        },
        "date": 1795817576961,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 864399,
            "range": "± 24947",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 937657,
            "range": "± 19689",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9864,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 549459,
            "range": "± 8021",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19773450,
            "range": "± 66727",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "cd77f2ff514863fe1bfa14fc5b9ed376ac2703c2",
          "message": "docs: note the closed B-spline wall retry, the band fix and the slow-volume fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T14:10:36-08:00",
          "tree_id": "f800ce2fcfd885e0e015aab78118391e1322866d",
          "url": "https://github.com/Robokan/brepkit/commit/cd77f2ff514863fe1bfa14fc5b9ed376ac2703c2"
        },
        "date": 1795817824004,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1196695,
            "range": "± 5871",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1262828,
            "range": "± 1989",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14326,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 738304,
            "range": "± 17955",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27332546,
            "range": "± 459600",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c04fdb10e17390f938ddb6f232203c2345b9e7a9",
          "message": "fix(algo): split a plane face's B-spline boundary edges where sections end on them\n\nA plane face with a hole reaches the splitter with its outer wire whole,\nand `split_plane_boundary_arcs_at_points` split its lines, circles and\nellipses where a section ends on them, but never a B-spline edge. A\nsection ending on a B-spline edge (a pocket cut from below across a\nplate's arched outline) then dangled, was pruned as a pendant, and the\nface stood whole, so the boolean fell back to a mesh.\n\nA B-spline boundary piece is now split at each section end within the\ntolerance of its curve and strictly inside its own span. A piece of a\nsplit edge keeps the whole curve, so its span is read from its own two\nends projected on the curve, not from the curve's domain (which reads as\nthe whole curve and split each piece at every end on it). A closed curve,\nwhose parameter wraps, is left alone, and points off the piece's control\nbox are not projected. A section whose other end lies on the curve too\nruns along the boundary (a coplanar face's outline lying on the edge,\ncut at its own vertices) rather than crossing into the face, and does not\nsplit it: splitting there let a fuse fall back and a cut come out valid\nwith too much volume.\n\nTest `pocket_across_a_spline_rim.rs`: a drilled plate with a B-spline\narch, pocketed from below across the arch; the cut is exact and valid,\nand with the intersection makes up the plate. It falls back to a mesh\nwithout the change.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T02:54:05-08:00",
          "tree_id": "9854d937f4f7cc2ffd8a07312f09f5c4ee408d6a",
          "url": "https://github.com/Robokan/brepkit/commit/c04fdb10e17390f938ddb6f232203c2345b9e7a9"
        },
        "date": 1795863453094,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 730411,
            "range": "± 9069",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 782936,
            "range": "± 3960",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9113,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 471972,
            "range": "± 3856",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17544726,
            "range": "± 257253",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "acf1c47c18273509fe4d24762c14d46b1c9fdd44",
          "message": "docs(buzzcad): record the B-spline boundary split and the volume sample budget\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T04:04:38-08:00",
          "tree_id": "ecc38824c9144fc96d009cd99fce20a20e6a0103",
          "url": "https://github.com/Robokan/brepkit/commit/acf1c47c18273509fe4d24762c14d46b1c9fdd44"
        },
        "date": 1795867712862,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 879477,
            "range": "± 14079",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 931974,
            "range": "± 22569",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9449,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 559999,
            "range": "± 11010",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19644497,
            "range": "± 989380",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5ff2b41697c6bc0159dac660b3596b86f29d6adf",
          "message": "docs(buzzcad): record the holed-plane section fix and the regression its first draft caused\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T17:51:33-08:00",
          "tree_id": "4699b447da8bd3fd86bcf9af20216256af7b7f0b",
          "url": "https://github.com/Robokan/brepkit/commit/5ff2b41697c6bc0159dac660b3596b86f29d6adf"
        },
        "date": 1795917301116,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 964215,
            "range": "± 2820",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1023567,
            "range": "± 4227",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11914,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 586965,
            "range": "± 1723",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21826773,
            "range": "± 49561",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f19801fe5a0a9443b9bc07daefd50755b8dbc8f4",
          "message": "docs(buzzcad): record the STEP hyperbola and parabola fix and the families left\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T01:03:45-08:00",
          "tree_id": "459b5943cbe283c2bc02fc2ab0733cd16c5156b7",
          "url": "https://github.com/Robokan/brepkit/commit/f19801fe5a0a9443b9bc07daefd50755b8dbc8f4"
        },
        "date": 1795943279281,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1200145,
            "range": "± 2790",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1262917,
            "range": "± 63958",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13980,
            "range": "± 697",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 749592,
            "range": "± 4406",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27351811,
            "range": "± 39872",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6e9bfec8a038b545fc86f70c2df01e8a55040f5e",
          "message": "fix(algo): split only a curved face's conic B-spline edges at their paves\n\nA loft's free-form spline walls split at their paves went non-manifold\n(a fuse that was exact fell back to a mesh), as the image expansion's\ncircle-likeness gate already records for marched free-form edges. The\npave splits now take degree-two B-spline edges only: the exact conics a\nplane cuts from a cone.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T05:30:52-08:00",
          "tree_id": "29a144b8fbafb340527ccfcaf50742d456e18b49",
          "url": "https://github.com/Robokan/brepkit/commit/6e9bfec8a038b545fc86f70c2df01e8a55040f5e"
        },
        "date": 1795967764388,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1199217,
            "range": "± 1947",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1269694,
            "range": "± 2528",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13864,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 828486,
            "range": "± 4090",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27481967,
            "range": "± 444474",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "90469a69288f32cf0b649e955e6757e325323bb3",
          "message": "docs(buzzcad): record the seamed-outline and cone-slice fixes and the replay cache\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T08:20:52-08:00",
          "tree_id": "cff1d4fb54c80b4226a2f535cba364670174589f",
          "url": "https://github.com/Robokan/brepkit/commit/90469a69288f32cf0b649e955e6757e325323bb3"
        },
        "date": 1795969466501,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 962413,
            "range": "± 2586",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1025247,
            "range": "± 5805",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11868,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 668261,
            "range": "± 2147",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21878842,
            "range": "± 52717",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b95d1b7b2ee33309950e32c275fb5f430ce85d6c",
          "message": "docs(buzzcad): record the upstream 4.11.61 merge, its fixes and the regressions left\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T19:29:06-08:00",
          "tree_id": "533f8a6593c524581a6101523be287cf0dc9b964",
          "url": "https://github.com/Robokan/brepkit/commit/b95d1b7b2ee33309950e32c275fb5f430ce85d6c"
        },
        "date": 1796009581990,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 924607,
            "range": "± 26316",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1006364,
            "range": "± 11303",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10704,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 646091,
            "range": "± 13010",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20913997,
            "range": "± 66705",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c32a9e0aa5a3deac3bc5ff9b12d0c010abf806de",
          "message": "Merge upstream/main (4.11.62) into the BuzzCAD fork\n\nBrings in the revised versions of our #2905, #2914, #2945, #2947,\n#2949 and #2950, plus #2951. Conflicts take upstream's side wherever\nour original fix met its landed revision; hunks only the fork added\nkeep ours.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-30T01:52:09-08:00",
          "tree_id": "f382b783148763a71f3670b41fd9ee1bb48966a1",
          "url": "https://github.com/Robokan/brepkit/commit/c32a9e0aa5a3deac3bc5ff9b12d0c010abf806de"
        },
        "date": 1796032631710,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1265634,
            "range": "± 11377",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1332277,
            "range": "± 8771",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13518,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 801840,
            "range": "± 10988",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26888657,
            "range": "± 86580",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "dc980bedb812ab2c5dd828c9b84705e222534122",
          "message": "docs(buzzcad): record the upstream 4.11.62 merge and PRs #2953-#2956\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-30T02:57:18-08:00",
          "tree_id": "dff83c174e396ebf22c48abca508cad4b5788053",
          "url": "https://github.com/Robokan/brepkit/commit/dc980bedb812ab2c5dd828c9b84705e222534122"
        },
        "date": 1796036515237,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1260923,
            "range": "± 15573",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1328527,
            "range": "± 24657",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13227,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 777971,
            "range": "± 9183",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26532400,
            "range": "± 69206",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3caaa80cf7d30f9e2d0783e018932e4ccc8a1200",
          "message": "Merge upstream/main (4.12.6) into the BuzzCAD fork\n\nConflicts take upstream's landed revisions of the fork's fixes. The fork's\nwider-band and polyline fallback for a walked contact's pcurve, which\nupstream's fillet builder dropped, is kept\n(fillet_walked_rounds_cut_to_caps.rs).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-02T14:35:30-08:00",
          "tree_id": "750b90f2fe9901dd93b06498f8e076babaecd65f",
          "url": "https://github.com/Robokan/brepkit/commit/3caaa80cf7d30f9e2d0783e018932e4ccc8a1200"
        },
        "date": 1796251144418,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 709756,
            "range": "± 2676",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 753441,
            "range": "± 7407",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 8553,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 444053,
            "range": "± 1461",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16018147,
            "range": "± 40490",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f2572e2a28695e4fdfa84f5bb795dc68c17e3deb",
          "message": "Merge upstream/main (4.12.7) into the BuzzCAD fork\n\nUpstream's #2983 rolls a rim's round over the edge where a low wall ends,\nreplacing the fork's ledge corner split: wall_run_up.rs and its test are\ntaken from upstream. The check crate's two merge leftovers (conditions\nupstream already has) go too.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T13:29:43-08:00",
          "tree_id": "9fbf8a867b0427b73c4001962fdc268b4166c61d",
          "url": "https://github.com/Robokan/brepkit/commit/f2572e2a28695e4fdfa84f5bb795dc68c17e3deb"
        },
        "date": 1796420057888,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1290979,
            "range": "± 2455",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1368558,
            "range": "± 25160",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15449,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 783618,
            "range": "± 3669",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29014657,
            "range": "± 269592",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9393cd622126967fc413c2e817ffad19c0a1f35d",
          "message": "fix: a tube's unclamped closing line, and a ring through a seam vertex\n\nheal reads a tube's closing line from its surface when its knots are\nunclamped (#2987); the face splitter parts a piece whose outer wire runs\na ring round the face that it also keeps as a hole into the two bands\nthe ring separates (#2988). Progress row in BUZZCAD.md.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T19:43:13-08:00",
          "tree_id": "5a2e5dfbe18f95a472b1ce07f4c15953b1f7bd47",
          "url": "https://github.com/Robokan/brepkit/commit/9393cd622126967fc413c2e817ffad19c0a1f35d"
        },
        "date": 1796442461762,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1253150,
            "range": "± 4086",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1323620,
            "range": "± 4465",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15274,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 765684,
            "range": "± 6170",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28609044,
            "range": "± 142240",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "45d6b7a194c7a6d35c2123b2d0393fa19387d597",
          "message": "fix(algo): drop a ruling that crosses a B-spline wall where its face is trimmed away\n\nA cylinder's exact rulings against an extruded B-spline wall were bounded\nby the extrusion's height, not the wall face's trim, so a line through a\nslot cut in the wall split the rod and left a strip of the wall inside it.\nDrop a straight section whose interior samples all lie outside the\nB-spline partner's wires in (u, v).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T21:49:42-08:00",
          "tree_id": "cb34b67ded124a449c17c6f597e9e933c5258961",
          "url": "https://github.com/Robokan/brepkit/commit/45d6b7a194c7a6d35c2123b2d0393fa19387d597"
        },
        "date": 1796450009297,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1000021,
            "range": "± 1456",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1061907,
            "range": "± 11823",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12203,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 614961,
            "range": "± 17628",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22654559,
            "range": "± 67288",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2d480488ef32c36961969456a10c09108be0e767",
          "message": "fix(algo): leave a section along a face's edge out of the section-end pave\n\nThe section-end pave took every vertex of a section's blocks, joints\nincluded, and paved them onto the faces' edges lying on the other face.\nWhere a box's flat bottom meets a ring sector's inner wall along the\nsector's own rim, the section is that rim, and its joints cut the rim\ninto pieces the section's own blocks no longer matched: the fuse fell\nback. Now only a section's ends are paved (vertices one block ends at),\nand a section whose blocks' middles lie on one of those edges is left\nto the regular phases.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T00:44:20-08:00",
          "tree_id": "d042c0240829b68d29cf2b3eba89518910f11890",
          "url": "https://github.com/Robokan/brepkit/commit/2d480488ef32c36961969456a10c09108be0e767"
        },
        "date": 1796468177144,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1000295,
            "range": "± 2407",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1062068,
            "range": "± 1647",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12316,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 609401,
            "range": "± 3395",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22864121,
            "range": "± 91607",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "85de1143e5180bc1aa0a1defdf16573e34580687",
          "message": "docs(buzzcad): record the 2026-12-05 merge-regression fixes and the fillet survey\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T11:09:28-08:00",
          "tree_id": "13305b635ac80504affcabc2d0d73f0d1da6b024",
          "url": "https://github.com/Robokan/brepkit/commit/85de1143e5180bc1aa0a1defdf16573e34580687"
        },
        "date": 1796497999722,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 773434,
            "range": "± 35356",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 826171,
            "range": "± 44526",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9227,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 486987,
            "range": "± 5281",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18686473,
            "range": "± 169012",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "66281732+Robokan@users.noreply.github.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9644505879a39b1b308e37f5eae6c3cb220cd07e",
          "message": "docs(buzzcad): record the tangent-wall hand-over and the B-spline end guard\n\nThe corner cluster of #15 builds; upstream #2994 and #2995 opened.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T22:35:59-08:00",
          "tree_id": "d9eb454e55e04941457a364b6b74a8f6b661cd3f",
          "url": "https://github.com/Robokan/brepkit/commit/9644505879a39b1b308e37f5eae6c3cb220cd07e"
        },
        "date": 1796539200724,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 778414,
            "range": "± 10566",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 814627,
            "range": "± 5662",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9124,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 482251,
            "range": "± 5275",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18025418,
            "range": "± 129383",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a9532eac1b750384035026e2f26e56e6c9597071",
          "message": "fix(blend): pass over the pieces of a cap edge beyond a curved cap's notch slab\n\nAn edge of a curved cap meets the notch only by crossing the end curve,\nwhich lies within the slab of the end curve's hull along the band's axis.\nThe notch check passed over only edges lying wholly beyond the slab, so a\ncap's long ellipse that leaves the slab near the corner and comes back\nacross the triangle, seen along the axis, far past the end curve was\ntaken to cross the notch and the corner was refused. Now only the pieces\nof an edge within the slab are checked against the notch's regions.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T18:05:09-08:00",
          "tree_id": "9ebaec349c475d1d08394cc03ccc3c03dceccc2c",
          "url": "https://github.com/Robokan/brepkit/commit/a9532eac1b750384035026e2f26e56e6c9597071"
        },
        "date": 1796611256808,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1302732,
            "range": "± 2247",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1377475,
            "range": "± 9341",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15456,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 790529,
            "range": "± 2584",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29135828,
            "range": "± 91399",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "900a8ab2c6aac0fb529f1bcaaccbb6756a6c73ae",
          "message": "docs(buzzcad): record the notch-slab fix and the corner failures' causes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T18:36:42-08:00",
          "tree_id": "627402a0a32aee42303c0ace82ea93f56f2ac27d",
          "url": "https://github.com/Robokan/brepkit/commit/900a8ab2c6aac0fb529f1bcaaccbb6756a6c73ae"
        },
        "date": 1796611525132,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1274313,
            "range": "± 18179",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1326452,
            "range": "± 20955",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14767,
            "range": "± 464",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 771440,
            "range": "± 11542",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28529140,
            "range": "± 146464",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c7127c69f6a8b18fad8f4df1d202e9777edaba3d",
          "message": "fix(blend): hand the ball over at a tangent wall from a round between two planes\n\nTwo rounds meeting smoothly at a corner whose walls are tangent along its\nthird edge end on the section through the walls' tangent crossing. That\nhand-over rebuilt both rounds from their sections, and a round between\ntwo planes has only its two end sections, its plane contacts on one line:\nthe plane frame its new end was read in had no area, and the hand-over\ngave up. The straight round then ended on the corner's own section, its\ncontact on the side wall past the line where the wall turns into the\ncorner's cylinder, and the wall's trimmed outline crossed itself.\n\nA round between two planes now moves its end section along its cylinder\nto the crossing, its contacts and their pcurves redrawn as lines: the\ncylinder is kept. A slab with tapering walls and round corners, rounded\nround both outlines, builds; so does a box's sloped top rim beside a\nrounded upright corner wider than the rim's round, which two upstream\ntests recorded as refused.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T19:37:18-08:00",
          "tree_id": "799b695e062aed5235a9fa31c9d0fb2dd784ef95",
          "url": "https://github.com/Robokan/brepkit/commit/c7127c69f6a8b18fad8f4df1d202e9777edaba3d"
        },
        "date": 1796702756358,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1002727,
            "range": "± 3273",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1064384,
            "range": "± 2276",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12208,
            "range": "± 360",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 616047,
            "range": "± 2139",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22732611,
            "range": "± 43564",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c444c2a40964b10417fffe8a30b3d60288a8c786",
          "message": "docs(buzzcad): record the plane round's tangent hand-over\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T20:02:23-08:00",
          "tree_id": "8039b532fd930d0989b28bb48d483225476a5bcb",
          "url": "https://github.com/Robokan/brepkit/commit/c444c2a40964b10417fffe8a30b3d60288a8c786"
        },
        "date": 1796703020679,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1262643,
            "range": "± 4529",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1343977,
            "range": "± 64175",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14560,
            "range": "± 519",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 773553,
            "range": "± 3867",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28409026,
            "range": "± 168383",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ba998a7ba09d613fedda801cf93da91c0c357ce9",
          "message": "fix(blend): let Newton run a hair past a closed wall's seam before wrapping\n\nA round whose walk starts where its edge crosses a closed B-spline wall's\nseam has its contact on the wall a hair past the seam. Each Newton step\ncrossed it and was moved a whole turn to the wall's far end, whose points\na file leaves a hair apart from the near end's; the next step crossed\nback, and the solve swung across the seam without converging (\"no start\nsolution\"). Newton now carries a parameter on past its closed range and\nwraps it only past a thousandth of a turn: a B-spline surface carried a\nhair past its end lies on the wall.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T23:50:14-08:00",
          "tree_id": "05742c6fb885b34239bfa46c98d63d1cc2a478bc",
          "url": "https://github.com/Robokan/brepkit/commit/ba998a7ba09d613fedda801cf93da91c0c357ce9"
        },
        "date": 1796718329289,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1002952,
            "range": "± 1799",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1068072,
            "range": "± 2620",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12161,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 631377,
            "range": "± 10243",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22758165,
            "range": "± 62257",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7ca6ef5dd2472567ed2aa19f08d22351cca5c6c5",
          "message": "docs(buzzcad): record the seam-start fix\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T00:21:59-08:00",
          "tree_id": "138a89f57377de6c9bbafd956592a2ac2d6c28c6",
          "url": "https://github.com/Robokan/brepkit/commit/7ca6ef5dd2472567ed2aa19f08d22351cca5c6c5"
        },
        "date": 1796718568401,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1002261,
            "range": "± 2548",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1072728,
            "range": "± 58373",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12465,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 618859,
            "range": "± 1904",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22732808,
            "range": "± 55677",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fdaa1ce75e0c546d2413e219f933befda377ca33",
          "message": "fix(io): read a face on a revolved closed profile on the profile's one half\n\nA surface of revolution whose profile is a closed curve crossing the axis\ntwice (an ellipse turned about one of its own axes, a spheroid) sweeps its\nsurface twice, once from each side of the axis, with opposite normals. The\nB-spline surface built from the whole profile carried both sheets, and a\nface's boundary read on either: a spheroid's band read 6% light, a cap\nround its pole as most of the spheroid.\n\nThe surface is now built from the profile's piece between its two axis\ncrossings on the side the face's edges along the profile run on, keeping\nthe profile's own parameters (a crossing a hair off a knot is the knot).\nA seam written as another ELLIPSE entity of the same ellipse now counts\nas running along the profile, as a re-written circle already did.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T03:05:48-08:00",
          "tree_id": "96eaf1b6552fee99f912d5e81ce8821c63e74900",
          "url": "https://github.com/Robokan/brepkit/commit/fdaa1ce75e0c546d2413e219f933befda377ca33"
        },
        "date": 1796738275290,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1265350,
            "range": "± 4270",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1336879,
            "range": "± 74191",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14810,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 767640,
            "range": "± 4690",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29178570,
            "range": "± 165594",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "dc950c774e670f62951af225acb41b2b3e4e5e04",
          "message": "docs(buzzcad): record the revolved-ellipse import fix and the full replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T05:53:49-08:00",
          "tree_id": "b5fa73cae30d00b21803245bc295fc17341b16d8",
          "url": "https://github.com/Robokan/brepkit/commit/dc950c774e670f62951af225acb41b2b3e4e5e04"
        },
        "date": 1796738553952,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1300794,
            "range": "± 16337",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1348905,
            "range": "± 37415",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14695,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 768467,
            "range": "± 3035",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28854690,
            "range": "± 211714",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "28b5afc8a1eb411dd4d46300117e59c1372194ce",
          "message": "fix(blend): refuse a closed contact running off its curved face's outline\n\nA round's closed contact on a curved wall can dip past the wall's own\noutline where another feature joins the wall from its far rim (a block\nstanding on the wall's floor and reaching up past where the contact\nruns). The trim cut the outline at the two crossings and kept the stretch\nof contact beyond it, so the wall's wire ran out over the block and back:\nclosed in space, not in the wall's parameters, and read invalid by a\nreference kernel. The curved-face hole guard now holds the face's outline\nclear of its closed contacts too, skipping the rims the face's contacts\nround, a seam the wire runs both ways, and an edge lying along a contact\n(a full round meeting on the line a wall is split along). Outline edges\nare sampled as finely as the contacts, so a long closed rim's polyline\nsag does not swamp a narrow clearance.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T09:15:22-08:00",
          "tree_id": "9f05b48a8b02844f579aff86606942c0409a1697",
          "url": "https://github.com/Robokan/brepkit/commit/28b5afc8a1eb411dd4d46300117e59c1372194ce"
        },
        "date": 1796750405065,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1302707,
            "range": "± 13958",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1382227,
            "range": "± 4434",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15662,
            "range": "± 654",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 796461,
            "range": "± 27320",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29680513,
            "range": "± 505864",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3424eff03a96ba0a23c1ad56d557bb7f7f38877e",
          "message": "docs(buzzcad): record the curved-face outline guard and its fillet replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T09:45:02-08:00",
          "tree_id": "7bcb1eefcd2cead1b305f4adf15cf33de9835f66",
          "url": "https://github.com/Robokan/brepkit/commit/3424eff03a96ba0a23c1ad56d557bb7f7f38877e"
        },
        "date": 1796752151425,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 927670,
            "range": "± 19930",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 950055,
            "range": "± 19548",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 10632,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 578946,
            "range": "± 9343",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20693474,
            "range": "± 36411",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "73b10bfef0db0c1ccb035caa979ce3d0c2dde466",
          "message": "docs(buzzcad): the outline guard's upstream PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T10:59:46-08:00",
          "tree_id": "5a9c7b00221c6db8dfe257d630cc2ef1107a39b8",
          "url": "https://github.com/Robokan/brepkit/commit/73b10bfef0db0c1ccb035caa979ce3d0c2dde466"
        },
        "date": 1796756604465,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 766215,
            "range": "± 7800",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 807906,
            "range": "± 6677",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9264,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 474985,
            "range": "± 5563",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17144978,
            "range": "± 385061",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a49994662824959ae10aada3598e82af659e964f",
          "message": "chore(io): corpus_case EDGEDBG prints each invalid edge's curve and ends\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T14:50:07-08:00",
          "tree_id": "23911fbd2ccbee59117fa4bb85cf84b39a6cb102",
          "url": "https://github.com/Robokan/brepkit/commit/a49994662824959ae10aada3598e82af659e964f"
        },
        "date": 1796770485182,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1256131,
            "range": "± 214569",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1324839,
            "range": "± 5596",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14905,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 762246,
            "range": "± 1372",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28491570,
            "range": "± 33298",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a00c45b4f592c411138bc6aadfefe71f18afe76a",
          "message": "docs(buzzcad): record the two reader fixes and the full replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T14:50:56-08:00",
          "tree_id": "c2b143a5a0edae9ea376c26f7fcd14f86ac8b098",
          "url": "https://github.com/Robokan/brepkit/commit/a00c45b4f592c411138bc6aadfefe71f18afe76a"
        },
        "date": 1796770690971,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 751751,
            "range": "± 15876",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 827469,
            "range": "± 8274",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 9189,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 484260,
            "range": "± 5955",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17528596,
            "range": "± 187882",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8744844428b7a6711bc6c75c09e1e7f0132e8165",
          "message": "fix(algo): keep a backwards-walked section piece on its vertices\n\nA cut through a part whose wall is a fitted B-spline leaves the section\nacross the wall in pieces, each a window of the section cut to its span,\nand the faces either side walk some pieces backwards. The wire's edge was\nbuilt with its vertices in the walk's order, as for a line, though an arc\nor a piece of a closed B-spline walked backwards keeps its vertices in the\ncurve's order. An open piece so built ran from the vertex its curve ends\nat, its domain read as the whole window, and the edge missed both its\nvertices by its length: the cut failed the validity check (\"its curve\nmisses its start vertex\"). A piece whose curve runs against the walk (its\nstart at the walk's end vertex and its end at the start, each within a\nthousandth of the edge) is now built as an arc is.\n\nThe pieces' ends also sit a fitting error off the vertices they were\nmerged to (6e-5 on a piece 8 long), which kept the linear tolerance. At\nthe end of `boolean`, a vertex a B-spline edge's curve ends off by under a\nten-thousandth of the edge takes the gap as its tolerance; a larger gap\nis a fault and stays.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T19:16:56-08:00",
          "tree_id": "d940ff3b39802b022962f432cefe53b6d97cc2b9",
          "url": "https://github.com/Robokan/brepkit/commit/8744844428b7a6711bc6c75c09e1e7f0132e8165"
        },
        "date": 1796786492018,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1255559,
            "range": "± 5997",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1322436,
            "range": "± 2640",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15757,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 771978,
            "range": "± 9313",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28463753,
            "range": "± 170830",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "db851a41ee39566f58c2e1fcd6c6ab7dc54892a8",
          "message": "docs(buzzcad): record the section-piece fix and its boolean replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T19:23:25-08:00",
          "tree_id": "f5fa7a77d51f5297b805e64bc02eac260f199461",
          "url": "https://github.com/Robokan/brepkit/commit/db851a41ee39566f58c2e1fcd6c6ab7dc54892a8"
        },
        "date": 1796786856832,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 951959,
            "range": "± 20252",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1003062,
            "range": "± 13032",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11462,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 583208,
            "range": "± 11841",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21089073,
            "range": "± 55384",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1396eb30ee8ecbf6073929754db4f94b8815a990",
          "message": "fix(operations): keep the vertex gaps a boolean's inputs already held\n\nA part read from a file whose curves end a little off their vertices\n(2.7e-4 on edges 1.6 long) has those gaps covered by its vertices'\ntolerances. A cut keeps the part's edges as they are but builds its own\nvertices at the linear tolerance, so the result failed the validity check\n(\"its curve misses its start vertex\") though no edge moved: past the\nten-thousandth of an edge the end-gap pass allows a fitted section.\n\nThe pass now takes, at a result vertex, any curve-end gap within the\nlargest tolerance an input vertex held, on any edge, as well as a fitted\nB-spline's gap under a ten-thousandth of the edge. A larger gap is a\nfault and stays.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T23:39:25-08:00",
          "tree_id": "5b6f97da778c1259d739eecb5ee16b2ff8dfd146",
          "url": "https://github.com/Robokan/brepkit/commit/1396eb30ee8ecbf6073929754db4f94b8815a990"
        },
        "date": 1796802272646,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1297703,
            "range": "± 19805",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1383892,
            "range": "± 38207",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18615,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 814857,
            "range": "± 13435",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27370581,
            "range": "± 72501",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "eef4a640d06e47c0f37db6081ceba2b9c50c966d",
          "message": "docs(buzzcad): record the input vertex gap fix and its boolean replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T23:39:50-08:00",
          "tree_id": "359c316266a729b942304b3097bc831ddd7e77e6",
          "url": "https://github.com/Robokan/brepkit/commit/eef4a640d06e47c0f37db6081ceba2b9c50c966d"
        },
        "date": 1796802506460,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1007780,
            "range": "± 16722",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1074479,
            "range": "± 1306",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16422,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 618229,
            "range": "± 2443",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22875072,
            "range": "± 102516",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "df6a0a413711e4e4ef0e8bf2179fa3ad5c7db2ee",
          "message": "docs(buzzcad): the input vertex gap fix's upstream PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T01:00:39-08:00",
          "tree_id": "72738f233ce408028623945424d05dcf9148818d",
          "url": "https://github.com/Robokan/brepkit/commit/df6a0a413711e4e4ef0e8bf2179fa3ad5c7db2ee"
        },
        "date": 1796807119149,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1268778,
            "range": "± 64434",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1353701,
            "range": "± 20625",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19592,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 780668,
            "range": "± 3631",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28954592,
            "range": "± 51711",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "019fba8d4c34ac850ba005c5fe59d5ef3fd71548",
          "message": "fix(operations): chamfer a hole's whole rim by the frustum its bevels bound\n\nA two-distance chamfer of every edge of a hole's rim through a plane face\n(a mold's rectangular opening, 3.35 into the face and 19 down its walls)\nhas its bevels meet at the hole's inside corners, which neither the blend\nengine's chamfer nor the flat-bevel rebuild closes: the chamfer was\nrefused (\"trimming failure\"), though each edge chamfered alone.\n\nTogether the bevels take off the frustum they bound: the hole widened by\nthe face's distance at the face, narrowing to the hole itself the wall's\ndistance down. `chamfer_hole_rim` cuts that frustum (run a little past\nboth ends along the bevels, so it meets no face of the solid on its own\nplane) when the edges are every straight edge of one convex hole of a\nplane face, its walls square to the face and at least the wall's\ndistance deep. The cut must take off the frustum less the hole, measured\nas a prismatoid, and leave a valid solid; otherwise the prism cut and the\nrefusal stand as before. With the wall's distance the plate's thickness,\nthe walls go whole and the hole tapers through.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T02:36:12-08:00",
          "tree_id": "7f3aa6db5b1909dc3e9c1e3854e73e72c65198c6",
          "url": "https://github.com/Robokan/brepkit/commit/019fba8d4c34ac850ba005c5fe59d5ef3fd71548"
        },
        "date": 1796812872481,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1239915,
            "range": "± 16619",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1306347,
            "range": "± 18868",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17919,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 789834,
            "range": "± 4003",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26779054,
            "range": "± 240664",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "74e25bea4367497c276e38781de8cd2b28e88d92",
          "message": "docs(buzzcad): record the hole-rim chamfer\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T02:36:24-08:00",
          "tree_id": "c0bfb9a5a4e90c4940df9b9dd05d725122f0ced8",
          "url": "https://github.com/Robokan/brepkit/commit/74e25bea4367497c276e38781de8cd2b28e88d92"
        },
        "date": 1796813104599,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1013592,
            "range": "± 20402",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1076315,
            "range": "± 4764",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16660,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 619808,
            "range": "± 10699",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22805045,
            "range": "± 85143",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6b932f8d8d5083fe86ef1b7462c5f8047f5bb07b",
          "message": "fix(operations): countersink a hole in a face with a B-spline edge\n\nThe rim chamfer of a hole's mouth first makes sure its ring on the face\nreaches no other edge of the face, and bounded each edge's distance from\nthe hole's axis for lines and circles alone: a face with a B-spline edge\nanywhere (a plate's drawn outline) declined, and the blend engine's\nchamfer then failed (\"parameter 0 out of range\"), though the ring was\nclear of the outline by five times its width.\n\nA B-spline edge's nearest approach to the axis is now its projection's\ndistance (the curve lies in the face's plane, as the rim's centre does;\nthe whole curve can only come nearer than the edge), and its farthest no\nmore than its farthest control point's.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T05:19:59-08:00",
          "tree_id": "6fdb078b26f5d291d8680462a195702e9bd48196",
          "url": "https://github.com/Robokan/brepkit/commit/6b932f8d8d5083fe86ef1b7462c5f8047f5bb07b"
        },
        "date": 1796822709533,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1301659,
            "range": "± 10477",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1371829,
            "range": "± 18944",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18483,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 819347,
            "range": "± 4994",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27761101,
            "range": "± 40318",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a5f17d0af1545e96c49983d983f1b3564395eea8",
          "message": "docs(buzzcad): record the B-spline cap rim chamfer\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T05:20:04-08:00",
          "tree_id": "76a37e896262e877aedabcb0d61a078fa59f58a7",
          "url": "https://github.com/Robokan/brepkit/commit/a5f17d0af1545e96c49983d983f1b3564395eea8"
        },
        "date": 1796822952290,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1012989,
            "range": "± 2445",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1076120,
            "range": "± 3065",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16423,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 623092,
            "range": "± 4233",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23097600,
            "range": "± 474653",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fe9cc27181ccb94703806db6e346f9519d64a94d",
          "message": "fix(blend): read a B-spline boundary edge piece by piece in the trim's check\n\nA chamfer's trim of a plane face at an inside corner checks that the new\ncontact line meets no other wire of the face, and read a B-spline edge by\nthe box of all its control points. A face whose outline is one closed\nB-spline (a drawn plate, read from a file) has a box holding the whole\nface, so every contact read as meeting the outline and the chamfer of a\nhole's rim edge was refused (\"trimming failure\"), though the contact\nstood clear of the outline.\n\nA B-spline edge is now split along its own span until each piece's\ncontrol box clears the segment, or is too small to tell, as a circle or\nan ellipse already was.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T08:54:30-08:00",
          "tree_id": "e79de67f05bacc1d836a357d2d382af1347f4db2",
          "url": "https://github.com/Robokan/brepkit/commit/fe9cc27181ccb94703806db6e346f9519d64a94d"
        },
        "date": 1796835483204,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 726826,
            "range": "± 12540",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 772032,
            "range": "± 7935",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11889,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 456830,
            "range": "± 5752",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17053005,
            "range": "± 436757",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "52fbe40b64b126ee35793a3050abd9aa7a0a3ec8",
          "message": "docs(buzzcad): record the trim's B-spline meeting check\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T08:54:39-08:00",
          "tree_id": "e133c5bcdaf9ba2352884bb86eb498d807efef7e",
          "url": "https://github.com/Robokan/brepkit/commit/52fbe40b64b126ee35793a3050abd9aa7a0a3ec8"
        },
        "date": 1796835757419,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1288771,
            "range": "± 50670",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1343831,
            "range": "± 14105",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19727,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 775133,
            "range": "± 5792",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28843522,
            "range": "± 78017",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1aae01b882952d8e48e6f8968ba30397ebe2b936",
          "message": "docs(buzzcad): the trim's B-spline check upstream PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T10:17:21-08:00",
          "tree_id": "ef304d3260639e2bc54b59c16dde8c96c9e616bf",
          "url": "https://github.com/Robokan/brepkit/commit/1aae01b882952d8e48e6f8968ba30397ebe2b936"
        },
        "date": 1796840575799,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1272895,
            "range": "± 68807",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1370954,
            "range": "± 53518",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20117,
            "range": "± 873",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 769604,
            "range": "± 20183",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28911790,
            "range": "± 128701",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "90f72c815f86a8b09a67dd99f8cd4746d4032847",
          "message": "docs(buzzcad): the near-complete designs' table comes first in the order of work\n\nPRIORITIES.md's \"Designs a few steps from complete\" table, one-step rows\nfirst, ahead of the families: a fix there completes one of the user's\ndesigns, which counts for more than passing more cases elsewhere.  Its\nrows are taken even where their family is not the replay's commonest\nfailure, and one needing a larger change is still this item's.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T12:34:39-08:00",
          "tree_id": "4e31ad0c462ba84c2f86c646774dbdd6ba050bcc",
          "url": "https://github.com/Robokan/brepkit/commit/90f72c815f86a8b09a67dd99f8cd4746d4032847"
        },
        "date": 1796848765011,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1315964,
            "range": "± 16981",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1383130,
            "range": "± 21566",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20183,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 793943,
            "range": "± 6050",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29539540,
            "range": "± 193706",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b73364079eb717c2ece3151b1cb98492200ec3ba",
          "message": "Merge remote-tracking branch 'origin/main'",
          "timestamp": "2026-12-09T14:04:45-08:00",
          "tree_id": "baef147c5ec457f9eee1b2a404ed140fd95427f3",
          "url": "https://github.com/Robokan/brepkit/commit/b73364079eb717c2ece3151b1cb98492200ec3ba"
        },
        "date": 1796854161052,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1266723,
            "range": "± 3227",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1344526,
            "range": "± 48850",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19658,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 775847,
            "range": "± 3846",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28870101,
            "range": "± 322375",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ddc9c42e5aac0a49dbfdc0450a3162174396f6e5",
          "message": "docs(buzzcad): record the short-wall round over a D's corners\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T17:25:29-08:00",
          "tree_id": "3f8dece6aa372ff3c3b3e80ad837b923ba71f690",
          "url": "https://github.com/Robokan/brepkit/commit/ddc9c42e5aac0a49dbfdc0450a3162174396f6e5"
        },
        "date": 1796866177769,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 865096,
            "range": "± 10642",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 924420,
            "range": "± 12389",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13867,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 561211,
            "range": "± 5856",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20139400,
            "range": "± 239495",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "531797bf41f517a7c67e4cc71cb2363fb9104b57",
          "message": "docs(buzzcad): record the ledge round a shaft's foot\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T21:43:33-08:00",
          "tree_id": "8933e429f9bfffdbd9aa037a5f53732472db0539",
          "url": "https://github.com/Robokan/brepkit/commit/531797bf41f517a7c67e4cc71cb2363fb9104b57"
        },
        "date": 1796881658176,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1008225,
            "range": "± 65965",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1070072,
            "range": "± 4795",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16295,
            "range": "± 350",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 616217,
            "range": "± 41662",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22752627,
            "range": "± 101660",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6bc09e582c10471d8eac0f7a985b5295903d56db",
          "message": "docs(buzzcad): correct the record of the mandrel fix's first form\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T23:15:43-08:00",
          "tree_id": "5f7c66860d955f1a1ff186cfa76c246ebdbe67bd",
          "url": "https://github.com/Robokan/brepkit/commit/6bc09e582c10471d8eac0f7a985b5295903d56db"
        },
        "date": 1796887178845,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 914651,
            "range": "± 17050",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000239,
            "range": "± 23508",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14380,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 573546,
            "range": "± 11106",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20930886,
            "range": "± 180795",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "31d22f4466b579765635066d274e88e85a4085de",
          "message": "docs(buzzcad): the ledge fix's upstream PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T23:37:35-08:00",
          "tree_id": "3162513bbbcfc608e95b5f33ced76793d3b51cb0",
          "url": "https://github.com/Robokan/brepkit/commit/31d22f4466b579765635066d274e88e85a4085de"
        },
        "date": 1796888485467,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 913034,
            "range": "± 11408",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 973628,
            "range": "± 98092",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13389,
            "range": "± 878",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 581294,
            "range": "± 22633",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19540461,
            "range": "± 49379",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0be05ea365b650a393f3d0ce8dc3e8f9d70afea5",
          "message": "docs(buzzcad): record the ears beyond a round's end\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T02:47:26-08:00",
          "tree_id": "7af095b2879f93015521f4ba5f7a0a1ad7c0970c",
          "url": "https://github.com/Robokan/brepkit/commit/0be05ea365b650a393f3d0ce8dc3e8f9d70afea5"
        },
        "date": 1796899936112,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1264344,
            "range": "± 4901",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1340284,
            "range": "± 13250",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20118,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 777523,
            "range": "± 3292",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29150301,
            "range": "± 139323",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "bc6ab9d62b032ab8cf5144d444e5bcb0145ef016",
          "message": "docs(buzzcad): record the chamfer chain's file-digit kinks\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T06:00:34-08:00",
          "tree_id": "4c5b0cad1f865964df7e7998b2cc25a41461137f",
          "url": "https://github.com/Robokan/brepkit/commit/bc6ab9d62b032ab8cf5144d444e5bcb0145ef016"
        },
        "date": 1796911509302,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1272390,
            "range": "± 5440",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1343095,
            "range": "± 5986",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19717,
            "range": "± 428",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 784354,
            "range": "± 3735",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28744404,
            "range": "± 192689",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a447a4e38494763a652d58088e09d2062a845cbb",
          "message": "docs(buzzcad): record the closed-curve edge reading and the full replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T09:59:47-08:00",
          "tree_id": "01fa7eaab64d580c7ec05f810d981cd35c4ed336",
          "url": "https://github.com/Robokan/brepkit/commit/a447a4e38494763a652d58088e09d2062a845cbb"
        },
        "date": 1796925864753,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1278583,
            "range": "± 11786",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1326222,
            "range": "± 16799",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17412,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 784529,
            "range": "± 4302",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26450407,
            "range": "± 40549",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b03eaefd8b1a75dcc02ac1ae63011038d86e23e3",
          "message": "fix(algo): cast a B-spline face's trim ray away from a pole at its last v row\n\nA face closing to a pole along its last v row (one rim plus its seam run\nup to the pole and back) has no edge along the pole for a ray toward\ngrowing v to cross, so every point read off the face and a cut through\nit came back as the part unchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T16:44:51-08:00",
          "tree_id": "4533ce5f3ad5551840978e192a41436cc151be55",
          "url": "https://github.com/Robokan/brepkit/commit/b03eaefd8b1a75dcc02ac1ae63011038d86e23e3"
        },
        "date": 1796950141624,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 936032,
            "range": "± 19285",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1007318,
            "range": "± 35646",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15286,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 586803,
            "range": "± 6196",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20982705,
            "range": "± 104748",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "35d32549538467ea2f76bce23756b8862a9cb6ad",
          "message": "docs(buzzcad): record the pole trim-ray PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T18:48:31-08:00",
          "tree_id": "a50cb080ae6695730afa31b1c866a7a75f7b56bd",
          "url": "https://github.com/Robokan/brepkit/commit/35d32549538467ea2f76bce23756b8862a9cb6ad"
        },
        "date": 1796957602031,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1277347,
            "range": "± 16687",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1349933,
            "range": "± 11010",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19602,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 781183,
            "range": "± 4384",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29871241,
            "range": "± 128773",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f5af7c8b015c6b186074790cec485bcfeca9a9a9",
          "message": "fix(algo): end a plane x cylinder section at a rim lying in the plane\n\nA B-spline rim of the cylinder face lying in the plane gave dozens of\nnoise crossings, so the section was cut into arcs all along it and the\nwall split into slivers. Such a rim now ends the arcs at its two ends,\nand arcs along a rim the coplanar faces already imprint are dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T21:16:09-08:00",
          "tree_id": "d19b5e7585b79c4adddf64bba288dd6e14870051",
          "url": "https://github.com/Robokan/brepkit/commit/f5af7c8b015c6b186074790cec485bcfeca9a9a9"
        },
        "date": 1796966433189,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1176914,
            "range": "± 15562",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1224792,
            "range": "± 11613",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18334,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 707505,
            "range": "± 6495",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 25981722,
            "range": "± 428019",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "591a9963eb859a2167147d4e680c6ef3edf23e80",
          "message": "docs(buzzcad): record the rim-in-plane PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T23:17:20-08:00",
          "tree_id": "d8d57bb334ab394273382f23246817511d31957d",
          "url": "https://github.com/Robokan/brepkit/commit/591a9963eb859a2167147d4e680c6ef3edf23e80"
        },
        "date": 1796973672668,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 949898,
            "range": "± 17219",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 999298,
            "range": "± 30436",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14607,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 581310,
            "range": "± 11476",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20802920,
            "range": "± 53722",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5bcc6d25e95d4aac0b6f155b4201b1b9dba9a3c6",
          "message": "fix: read a B-spline dome closing to a pole at both ends of its patch\n\nThe trim ray ran toward the pole the face reaches when the patch closes\nto a pole at both ends, so every point read off the face; it now runs\naway from the pole the face's wires reach. The spur cleanup kept a\npole's seam only on cones and spheres; a B-spline patch's poles keep\ntheirs too.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T01:22:48-08:00",
          "tree_id": "ed457a38c970e368d06fafbe066b818e5cb226b2",
          "url": "https://github.com/Robokan/brepkit/commit/5bcc6d25e95d4aac0b6f155b4201b1b9dba9a3c6"
        },
        "date": 1796981197309,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 792013,
            "range": "± 42644",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 817633,
            "range": "± 6664",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12537,
            "range": "± 300",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 494269,
            "range": "± 5311",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17804955,
            "range": "± 1583429",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "eabea21960dc67ef35f0ad61ab9f5ebaea210e3b",
          "message": "docs(buzzcad): record the ball dome PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T03:32:52-08:00",
          "tree_id": "e26aefaf8e1282b07565bb1d27b23b9267658b01",
          "url": "https://github.com/Robokan/brepkit/commit/eabea21960dc67ef35f0ad61ab9f5ebaea210e3b"
        },
        "date": 1796989046591,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1271558,
            "range": "± 6041",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1344738,
            "range": "± 21371",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20062,
            "range": "± 1470",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 782564,
            "range": "± 2201",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28721165,
            "range": "± 114560",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "eec03f7fbe4b69ef6f5fd519788dada12ea576e6",
          "message": "fix(algo): run a sphere face's window to each pole its trim holds\n\nA ball less a cap off its axis is bounded by a rim that does not wind\nthe axis, so its latitude window was the rim's band alone though the\nface holds both poles; a section above that band was dropped and the\nfuse came back as both bodies laid over each other.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T05:55:10-08:00",
          "tree_id": "1fd57a9dbdb07d4f6291f928722f2a92aa7475c5",
          "url": "https://github.com/Robokan/brepkit/commit/eec03f7fbe4b69ef6f5fd519788dada12ea576e6"
        },
        "date": 1796997580569,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1269567,
            "range": "± 4473",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1361722,
            "range": "± 15651",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19613,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 791283,
            "range": "± 6576",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28771218,
            "range": "± 121960",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ec9f1517ffdbbda7803e1012fc9ee35b71f724c6",
          "message": "fix(operations): keep a B-spline dome's seam only where no hole crosses it\n\nA pin cut down a dome's axis through its pole leaves the seam running out\nacross the pin's hole and back: a spur, which the cleanup strips. Kept as\na pole's seam, the hole's wire crossed it and the result was invalid.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T10:35:50-08:00",
          "tree_id": "fb28659452b5a74c5eaf0f12c8262949709b176f",
          "url": "https://github.com/Robokan/brepkit/commit/ec9f1517ffdbbda7803e1012fc9ee35b71f724c6"
        },
        "date": 1797014435431,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1262997,
            "range": "± 13624",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1342849,
            "range": "± 23136",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18479,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 800308,
            "range": "± 14721",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27063470,
            "range": "± 146019",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7ce9d6aa60c68da58e1178a339843bd1f1f93877",
          "message": "fix(algo): take two paves as one point within their vertices' tolerances\n\nWhere an edge crosses a B-spline edge, the edge-edge crossing and the\nedge's crossings with the two faces meeting along the other edge land up\nto 1.5e-7 apart, each within its vertex's tolerance; merged within 1e-7\nonly, the edge split twice and the zero-length piece broke a face's loop.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T14:33:43-08:00",
          "tree_id": "62de23280bd26553146a00fef2855e9f4edf6aa8",
          "url": "https://github.com/Robokan/brepkit/commit/7ce9d6aa60c68da58e1178a339843bd1f1f93877"
        },
        "date": 1797028694072,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1330597,
            "range": "± 132080",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1338250,
            "range": "± 3308",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19868,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 781587,
            "range": "± 6752",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28724150,
            "range": "± 72089",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "510518b7c7b19da3f67e1ac93497f956d587a442",
          "message": "docs(buzzcad): record the pave tolerance PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T16:40:39-08:00",
          "tree_id": "26afee1c2f278f0dae4cfceb9e4c786332f71ab7",
          "url": "https://github.com/Robokan/brepkit/commit/510518b7c7b19da3f67e1ac93497f956d587a442"
        },
        "date": 1797036318373,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1273372,
            "range": "± 12273",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1346102,
            "range": "± 59313",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19717,
            "range": "± 382",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 783590,
            "range": "± 3353",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29020895,
            "range": "± 80975",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d5145eb319aca8c71a763f740767e33d56ec58e7",
          "message": "fix(algo): end a section at its crossing vertex within the vertex's tolerance\n\nPhase FF ends a marched section at a boundary edge's crossing as far off\nas ten times the crossing vertex's tolerance, growing it; the face\nsplitter trusted that vertex only within 1e-3 and read the curve's own\nend, so the section missed the boundary's split and dangled.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T18:48:52-08:00",
          "tree_id": "0158ca84d872e9dab2342d56937bada51d6443af",
          "url": "https://github.com/Robokan/brepkit/commit/d5145eb319aca8c71a763f740767e33d56ec58e7"
        },
        "date": 1797043980591,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 948911,
            "range": "± 21116",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 986050,
            "range": "± 17993",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14363,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 566287,
            "range": "± 27681",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20782458,
            "range": "± 80647",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "4e89878460e218f92f53adbc421557403ce2daaf",
          "message": "docs(buzzcad): record the crossing vertex PR\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T22:58:21-08:00",
          "tree_id": "59f89109fe6a0e84bd0e33e5a3886a1a15ac801c",
          "url": "https://github.com/Robokan/brepkit/commit/4e89878460e218f92f53adbc421557403ce2daaf"
        },
        "date": 1797058939826,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 950719,
            "range": "± 13528",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1029957,
            "range": "± 19756",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13997,
            "range": "± 703",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 603006,
            "range": "± 17373",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20826748,
            "range": "± 538930",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "47833a18d9c320b89206e14018001e8fcb323ffe",
          "message": "docs(buzzcad): record the batch replay\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T01:53:20-08:00",
          "tree_id": "7d19ce275f17eada558fbd77b6bf80c831ff9586",
          "url": "https://github.com/Robokan/brepkit/commit/47833a18d9c320b89206e14018001e8fcb323ffe"
        },
        "date": 1797069393199,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 716948,
            "range": "± 4005",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 762382,
            "range": "± 8497",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11539,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 457366,
            "range": "± 6121",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16210388,
            "range": "± 114527",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0e52c30c7f0b4e49cfb12be7822e0df57aff061f",
          "message": "docs(buzzcad): record the closed-round-v band split\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T07:18:59-08:00",
          "tree_id": "0aa0dec1dd299f32dbac5e4825346cca1d513fee",
          "url": "https://github.com/Robokan/brepkit/commit/0e52c30c7f0b4e49cfb12be7822e0df57aff061f"
        },
        "date": 1797088986563,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1017448,
            "range": "± 2204",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1082236,
            "range": "± 2975",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16289,
            "range": "± 359",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 623511,
            "range": "± 1588",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23032507,
            "range": "± 425889",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6810f5891650e3879d5b2ac797f5e7d61fe43133",
          "message": "docs(buzzcad): record the march step cap\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T10:54:07-08:00",
          "tree_id": "d1adcd33391c1abf94437c58a4f9363a0132c34f",
          "url": "https://github.com/Robokan/brepkit/commit/6810f5891650e3879d5b2ac797f5e7d61fe43133"
        },
        "date": 1797101876709,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1012347,
            "range": "± 3871",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1087159,
            "range": "± 48023",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16654,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 622584,
            "range": "± 1818",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22757083,
            "range": "± 57844",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d1b85a10bf17c5f748190cae4954dfc9fcf0dfec",
          "message": "docs(buzzcad): record the kinked-wall hand-over\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T14:44:39-08:00",
          "tree_id": "4dab56ae8ade9b835cfb136284e1c78444182f22",
          "url": "https://github.com/Robokan/brepkit/commit/d1b85a10bf17c5f748190cae4954dfc9fcf0dfec"
        },
        "date": 1797115716722,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 942172,
            "range": "± 9962",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 997319,
            "range": "± 13535",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14728,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 586577,
            "range": "± 6938",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20874823,
            "range": "± 47222",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "567837739501579e38e6c99ece9a94eaf5bbc8cb",
          "message": "docs(buzzcad): record the quadra bike's corners\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-13T05:16:01-08:00",
          "tree_id": "eb4b3e18464ee810cf0644153456e7896ab7c93f",
          "url": "https://github.com/Robokan/brepkit/commit/567837739501579e38e6c99ece9a94eaf5bbc8cb"
        },
        "date": 1797167991791,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1010771,
            "range": "± 1594",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1076634,
            "range": "± 2670",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16044,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 623360,
            "range": "± 2755",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22944712,
            "range": "± 357780",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b83ea2f1c4a0d211e6292649ebf272d6f10035b3",
          "message": "docs(buzzcad): record the 4.12.9 merge and the prism cut\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-13T14:24:38-08:00",
          "tree_id": "7f8af649553ef37b61036d376f1f94441e3932b1",
          "url": "https://github.com/Robokan/brepkit/commit/b83ea2f1c4a0d211e6292649ebf272d6f10035b3"
        },
        "date": 1797200907208,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1009009,
            "range": "± 14254",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1073252,
            "range": "± 2214",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16313,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 625161,
            "range": "± 2391",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22788009,
            "range": "± 62783",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0421a65feb6c243069b9ad323df0da95a36de901",
          "message": "docs(buzzcad): record the near-ends section link\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T01:07:54-08:00",
          "tree_id": "2d2a0d1b3aaf594758654792057fd3044d1ef04a",
          "url": "https://github.com/Robokan/brepkit/commit/0421a65feb6c243069b9ad323df0da95a36de901"
        },
        "date": 1797239556357,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1245627,
            "range": "± 5097",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1328420,
            "range": "± 14237",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19749,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 773675,
            "range": "± 5187",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28273276,
            "range": "± 61704",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e9aa799fea70c26a9b13a7d5df3031e4a06ece7f",
          "message": "fix(algo): keep a torus's tangent circle exact against a plane face\n\nA plane square to a torus's axis that touches the tube's top meets it in\none circle, a parallel of the torus, which also bounds the torus face\nalong its rim when a pin's rounded end lies flush with a wall. The\nplane-face trim refitted each kept arc of that circle as a B-spline, and\nthe face's wire walk read the fitted arc and the face's own rim circle\nas two edges, so the cut fell back to a mesh. That circle now goes on\nwhole to the exact circle split, which ends it at both faces'\nboundaries; other circles are trimmed as before (a horn torus's\ncrossing circles need the trim).\n\nTest `cut_pin_rounded_flush_with_a_wall.rs` (a part's operands through\nbrepkit's STEP writer; falls back without the change).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T15:52:10-08:00",
          "tree_id": "a3bc260452122d779f1243a5c0a5aee62cbcd698",
          "url": "https://github.com/Robokan/brepkit/commit/e9aa799fea70c26a9b13a7d5df3031e4a06ece7f"
        },
        "date": 1797292555663,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 756757,
            "range": "± 14989",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 812662,
            "range": "± 79098",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12073,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 480434,
            "range": "± 2151",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17363397,
            "range": "± 141710",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "dfc568adf9207ba9f1b829d915210e03cdd8c926",
          "message": "fix(blend): end rounds that meet at a vertex but never reach each other\n\nTwo rounds of a frame's inside top rim meet at the opening's inside\ncorner, across its sharp vertical edge, where a block standing on the\nframe's corner splits the top in two. The plan read the vertex as a\njunction of the two rounds and the corner builder failed there. Neither\nround reaches the other: each ball at the vertex lies beyond the other\nround's end, and the two share no face. Such a junction is now two\nterminals, each closed as a lone round of that edge is.\n\nTest `fillet_rim_at_a_frame_s_inside_corner.rs` (two and four sides at\nr 1 and 2.5, closed-form volume; a corner failure without the change).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T16:17:34-08:00",
          "tree_id": "09c4449ffc894f726f6f817dce0ff71be451f03f",
          "url": "https://github.com/Robokan/brepkit/commit/dfc568adf9207ba9f1b829d915210e03cdd8c926"
        },
        "date": 1797294071062,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 774013,
            "range": "± 6598",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 823269,
            "range": "± 8648",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12217,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 491801,
            "range": "± 3198",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18050031,
            "range": "± 193346",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0a0d25527eaa94bdaf7e9fbb4e2405606c861b07",
          "message": "docs(buzzcad): record the torus circle and parted junction fixes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T16:23:58-08:00",
          "tree_id": "887b922fa0ee53a739c20bbeeeb1b344ec3d16c2",
          "url": "https://github.com/Robokan/brepkit/commit/0a0d25527eaa94bdaf7e9fbb4e2405606c861b07"
        },
        "date": 1797294543241,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1256100,
            "range": "± 5351",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1321652,
            "range": "± 26896",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19661,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 774777,
            "range": "± 4959",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29149369,
            "range": "± 118124",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1a9654de0f6b27e63e83b2366cdf21825ebb0e1d",
          "message": "fix(blend): fold doubled spokes and merge the planes a fillet left apart\n\nTwo rounds ending on their own at one vertex each took their own piece\nof the spoke between their end patches, a spur running up the wall's\ncorner edge and back through coincident vertices: the spoke is now one\nedge the two patches share, its ends welded.\n\nA round's end patch lies in the plane of the wall it ends against; after\nthe fillet, plane faces of one plane meeting across a straight edge the\nfillet made are merged (an edge on an input seam between faces that\nalready lay in one plane is kept).\n\nA junction is parted only where each round's faces stop at the vertex:\nround the fan, the face beyond each turns from it (a top a flat seam\ncuts carries on past an L's inside corner, and there the rounds meet).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T20:53:33-08:00",
          "tree_id": "4a9d96735aa5a590850d4bc7e63625de0737c0d9",
          "url": "https://github.com/Robokan/brepkit/commit/1a9654de0f6b27e63e83b2366cdf21825ebb0e1d"
        },
        "date": 1797310669103,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1044101,
            "range": "± 27939",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1108740,
            "range": "± 14547",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15616,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 660745,
            "range": "± 23125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22629924,
            "range": "± 74211",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3e8f060cc04da027629d85e07a263d16bf1af4cc",
          "message": "docs(buzzcad): record the doubled spoke fold and the fillet's plane merge\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T21:00:44-08:00",
          "tree_id": "5daa4a63c5a7383683455f3df5289c019b2f929d",
          "url": "https://github.com/Robokan/brepkit/commit/3e8f060cc04da027629d85e07a263d16bf1af4cc"
        },
        "date": 1797311066679,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 764405,
            "range": "± 5152",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 815643,
            "range": "± 8259",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12099,
            "range": "± 408",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 488198,
            "range": "± 9262",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17344636,
            "range": "± 121626",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c55c3c8162887ef6b951eccee6eb02f15081b851",
          "message": "fix(operations): cut a straight round off at the wall past a narrowing face\n\nA straight round whose plane face narrows under it, a wall standing past\nthe face's far edge (a concave edge along the round), rests on the face's\nplane there and is cut off by the wall's plane, the wall rising to meet\nit. The prism fallback refused it: its contact lies past the face. Over\nthat edge's run the cut now keeps what lies on the wall's material side,\nand the coplanar pieces it leaves are merged into their walls.\n\nThe prism's volume is now measured from its true corner and a finely drawn\narc (it overstated a plain round by about 0.5%, so the fallback's own check\nrefused it), and a prism with a hole of its face under the round's band is\nrefused, as the walking engine refuses it (the overstated volume had been\nwhat refused a round over a pin in a slot).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T01:59:47-08:00",
          "tree_id": "c68fed0aa69fcb865fbab8048c7e94013bea5d0e",
          "url": "https://github.com/Robokan/brepkit/commit/c55c3c8162887ef6b951eccee6eb02f15081b851"
        },
        "date": 1797329029101,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1006068,
            "range": "± 2734",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1071930,
            "range": "± 37068",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16266,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 623155,
            "range": "± 12325",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22955937,
            "range": "± 137882",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "85210b48984d9318da5e2c7a7afcc9aae77b9481",
          "message": "docs: record the prism wall clip\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T02:00:52-08:00",
          "tree_id": "e958bcd0d9a0b86a8e7b9d43016ddf2e117180b7",
          "url": "https://github.com/Robokan/brepkit/commit/85210b48984d9318da5e2c7a7afcc9aae77b9481"
        },
        "date": 1797329305890,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1267145,
            "range": "± 5868",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1337449,
            "range": "± 7239",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19578,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 781345,
            "range": "± 2267",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28814053,
            "range": "± 114450",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "04205b067cf0ee33d5541d8b4810b90337e4e00a",
          "message": "docs: note PR #3040\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T03:11:58-08:00",
          "tree_id": "dd9d5bb8971668bbe81c8414764c75895a75004e",
          "url": "https://github.com/Robokan/brepkit/commit/04205b067cf0ee33d5541d8b4810b90337e4e00a"
        },
        "date": 1797333384042,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1025947,
            "range": "± 14845",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1091279,
            "range": "± 20385",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 15833,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 655359,
            "range": "± 7082",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22425615,
            "range": "± 219567",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f629acbde8615429bb39a25ccb17c0bf023d715e",
          "message": "fix(operations): let a straight round pass under a boss's foot\n\nThe prism fallback's hole guard (c55c3c81) refused any hole in a face\nunder a round's band, meaning to keep a pin standing in a slot from being\ncut through. A boss standing on the face through such a hole was refused\nalike, though the round's cut lies inside the part, under the face, and\npasses under the boss's foot, leaving the boss whole above it. A hole is\nnow refused only where a face round it runs down into the part.\n\nThe pin across a slot under the band is now rounded by the fallback too:\nthe strip and the pin's stub inside the wall's corner go, and the pin\nstays standing across the slot.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T11:28:09-08:00",
          "tree_id": "f5c11d76f14dbbd2c2c5f2798aadfcabc1af92e6",
          "url": "https://github.com/Robokan/brepkit/commit/f629acbde8615429bb39a25ccb17c0bf023d715e"
        },
        "date": 1797363185833,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1248842,
            "range": "± 11439",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1308620,
            "range": "± 13005",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18089,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 791632,
            "range": "± 5681",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26420386,
            "range": "± 96292",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "56809ea5a82775cc00a5a3aa63596f8c768a8623",
          "message": "fix(algo): sample a cut-off cylinder corner inside it, close a loop split at a seam\n\nA corner strip intersected with a B-spline wall leaves cylinder pieces\nthat are corners cut off by a curved section, not bands. The interior\npoint's snap to the axial midpoint moved such a piece's sample out of it,\nand the piece was dropped. The snap is now kept only where the snapped\npoint stays inside the piece (or the old one was already outside).\n\nA section loop over a converted cylinder is marched in two pieces that\nstall either side of the patch's seam; joined, its ends face each other\nacross a gap up to a step wide, which was left open, so the section\ndangled. A chain whose ends run on along both their steps into a gap\nshorter than the join radius is now closed.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T11:28:09-08:00",
          "tree_id": "86f2405034844b339f0b055a42757010d7c571f9",
          "url": "https://github.com/Robokan/brepkit/commit/56809ea5a82775cc00a5a3aa63596f8c768a8623"
        },
        "date": 1797370746610,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1006133,
            "range": "± 3914",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1071670,
            "range": "± 4355",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16331,
            "range": "± 336",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 626859,
            "range": "± 9941",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22759864,
            "range": "± 42416",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "4df01dd08cd29213645e33425757bce835865d07",
          "message": "docs(buzzcad): record the prism hole guard and the corner strip fixes\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T13:42:57-08:00",
          "tree_id": "57206363a94b9f414f50c5251cfb454cb30d026d",
          "url": "https://github.com/Robokan/brepkit/commit/4df01dd08cd29213645e33425757bce835865d07"
        },
        "date": 1797371225611,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1060240,
            "range": "± 25811",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1111875,
            "range": "± 45920",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16339,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 634555,
            "range": "± 11750",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22948704,
            "range": "± 111801",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2c69ce98f2628d022ad36d04c382334eaf0185d2",
          "message": "perf(check): skip a trimmed B-spline face's sides along constant v in its volume\n\nThe boundary volume integrates each edge of a trimmed spline face across\nthe u spans it crosses.  An edge lying along a line of constant v adds\nnothing to that sum, yet it was still walked span by span: a wall of a few\nhundred spans trimmed along v took about a minute to measure, every term\nzero.  Such an edge now returns zero at once.\n\nA 600-span wall trimmed at v = 0.6 is measured against its closed form in\n0.07 s (6.3 s before).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T18:45:31-08:00",
          "tree_id": "592b5e3443e1c72b8b7424b941e31e2ca1ac5005",
          "url": "https://github.com/Robokan/brepkit/commit/2c69ce98f2628d022ad36d04c382334eaf0185d2"
        },
        "date": 1797389353898,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 759115,
            "range": "± 10082",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 811084,
            "range": "± 4672",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11871,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 495794,
            "range": "± 6595",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17584911,
            "range": "± 706869",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c1c404c0bbf78185f1cefedb60b24a574250eac5",
          "message": "Merge remote-tracking branch 'origin/main'",
          "timestamp": "2026-12-16T04:29:26-08:00",
          "tree_id": "fae4eb5673c0f00b864093fdfa1211fa9fcb7861",
          "url": "https://github.com/Robokan/brepkit/commit/c1c404c0bbf78185f1cefedb60b24a574250eac5"
        },
        "date": 1797426179517,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1235117,
            "range": "± 8822",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1317259,
            "range": "± 72452",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19678,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 770812,
            "range": "± 3586",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28635295,
            "range": "± 54029",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0c3bccbe342d9d1ac325e24c4ad776797693b921",
          "message": "docs(buzzcad): progress row for the knee hinge rim ring\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T04:58:45-08:00",
          "tree_id": "2ce57871809a8d3f070a0b10fb4372a3106f4f04",
          "url": "https://github.com/Robokan/brepkit/commit/0c3bccbe342d9d1ac325e24c4ad776797693b921"
        },
        "date": 1797426427264,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 948171,
            "range": "± 24894",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1017849,
            "range": "± 43653",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13891,
            "range": "± 987",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 587280,
            "range": "± 7924",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20212804,
            "range": "± 146146",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Robokan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d1fc9528c8ceb01f66d079203f3488d97491bd00",
          "message": "test(check): word the constant-v volume test's note as upstream has it\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T13:59:48-08:00",
          "tree_id": "01344f997027786b680ef8215c8bb93630c73cff",
          "url": "https://github.com/Robokan/brepkit/commit/d1fc9528c8ceb01f66d079203f3488d97491bd00"
        },
        "date": 1797458671664,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1305579,
            "range": "± 10786",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1385529,
            "range": "± 28144",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20638,
            "range": "± 479",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 796724,
            "range": "± 5179",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29296800,
            "range": "± 38382",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "41515dbab83e9d59d206291746c1dc87dfebdcf3",
          "message": "Merge remote-tracking branch 'origin/main'",
          "timestamp": "2026-12-16T16:27:39-08:00",
          "tree_id": "f78c4f957f40f1d597fc2504fb93fce422f223c0",
          "url": "https://github.com/Robokan/brepkit/commit/41515dbab83e9d59d206291746c1dc87dfebdcf3"
        },
        "date": 1797467466832,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 742489,
            "range": "± 13022",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 808162,
            "range": "± 14196",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12057,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 472192,
            "range": "± 12450",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16973415,
            "range": "± 320466",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f560ea00afdd6de7d7d67702364a4fbbbf154b9d",
          "message": "fix(blend): let a rim's ball leave a low wall more than once\n\nA round rolling on to the faces past a low wall took a face it crossed\ntwice only. Where the wall is low in several places, as an earlier round\nwith tight tips leaves it, the round was refused.\n\nA face now has a piece of the round for each stretch between two\ncrossings, paired in their order round the rim, and what the ball leaves\nof the wall is a face for each part.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T13:52:43-08:00",
          "tree_id": "44f9108ee683730a5300cee5ba8adaf1e013522b",
          "url": "https://github.com/Robokan/brepkit/commit/f560ea00afdd6de7d7d67702364a4fbbbf154b9d"
        },
        "date": 1798674775869,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1086487,
            "range": "± 12898",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1150475,
            "range": "± 34078",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17931,
            "range": "± 609",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 650823,
            "range": "± 30868",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24492859,
            "range": "± 1030391",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "eab8006cd7046cc1de86f75c763af64dcca67919",
          "message": "fix(fillet): round over a recess whose straight edges are splines\n\nA loft writes a recess's straight edges as B-splines, which run on past the\nends where the edges were cut shorter. The tool that cuts the recess back\ntook lines alone.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T15:38:01-08:00",
          "tree_id": "7fe77dde79392fd8f415e6bdbc3dd89e313b48ea",
          "url": "https://github.com/Robokan/brepkit/commit/eab8006cd7046cc1de86f75c763af64dcca67919"
        },
        "date": 1798675011993,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 774931,
            "range": "± 3403",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 815182,
            "range": "± 14244",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12481,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 495225,
            "range": "± 3533",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17290703,
            "range": "± 89526",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e9372b7554fc37edaf1384b4fe29849f2cbb8f5d",
          "message": "docs: record the foot pad on BuzzCAD's own body\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T16:36:09-08:00",
          "tree_id": "154c0fb8caabef698aff9f42f52f703ce1b952b2",
          "url": "https://github.com/Robokan/brepkit/commit/e9372b7554fc37edaf1384b4fe29849f2cbb8f5d"
        },
        "date": 1798677621129,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 948829,
            "range": "± 18253",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1008038,
            "range": "± 19796",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14738,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 604291,
            "range": "± 33873",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21372324,
            "range": "± 86910",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "02ef92d655a6235854a1ec779b4936ada1867dc0",
          "message": "replay: the boolean sample on eab8006c, no regressions\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T16:55:21-08:00",
          "tree_id": "34527e307c89bae50dec9ae3388e715ce1d0c0f2",
          "url": "https://github.com/Robokan/brepkit/commit/02ef92d655a6235854a1ec779b4936ada1867dc0"
        },
        "date": 1798678803927,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1260139,
            "range": "± 65953",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1329872,
            "range": "± 57856",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19479,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 787394,
            "range": "± 9326",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28616329,
            "range": "± 176979",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5bfc4e81779059fce71968bddf6187bd58b8368e",
          "message": "fix(operations): round a rim that ends on two tighter rounds\n\nA round rim between a plane cap and a coaxial wall can end on two tighter\nrounds: the wall's own, down to a flat, and the one along the flat's top\nedge. Rounding the rim together with the two edges at each of its ends was\nrefused, as no ball of the wider radius rolls along the tighter rounds'\nedges.\n\nThe rim's round is now a torus that runs on to the edges the two rounds\nstart on, both rounds are cut square across there, and one patch at each\nend, tangent to all four faces round it, joins them.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T17:17:02-08:00",
          "tree_id": "35c7e8a57bf265818cdba35bb22597033f0a8409",
          "url": "https://github.com/Robokan/brepkit/commit/5bfc4e81779059fce71968bddf6187bd58b8368e"
        },
        "date": 1798680110489,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1273141,
            "range": "± 5399",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1346503,
            "range": "± 3173",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19496,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 790650,
            "range": "± 4201",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29251580,
            "range": "± 220795",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "33b850533c7ff3179bf29275bd31e13cee1205e1",
          "message": "docs: record the rim between two rounds\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T17:46:13-08:00",
          "tree_id": "5165e1668c5e531c89236d10c0bd0f827938e9ac",
          "url": "https://github.com/Robokan/brepkit/commit/33b850533c7ff3179bf29275bd31e13cee1205e1"
        },
        "date": 1798681859913,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1271370,
            "range": "± 5326",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1346315,
            "range": "± 6518",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19626,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 847948,
            "range": "± 68969",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28579010,
            "range": "± 123933",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e0a46aa2f61ce66c86b174bb4205589a092d6279",
          "message": "replay: fillets on 5bfc4e81, no regressions\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T17:50:21-08:00",
          "tree_id": "5619aac107dbdfe79f0f161953bc3512310beadb",
          "url": "https://github.com/Robokan/brepkit/commit/e0a46aa2f61ce66c86b174bb4205589a092d6279"
        },
        "date": 1798682150774,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1276596,
            "range": "± 9244",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1354173,
            "range": "± 26739",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19699,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 796956,
            "range": "± 3208",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29121819,
            "range": "± 28529",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5c05d303870f3532feed504c1a7ccf8345ec9465",
          "message": "fix(topology): read a short piece of a curve whose vertices stand off it\n\nA file can keep an edge 0.07 long on a curve 10 long, its vertices up to\n2e-3 off the curve. Past the 1e-4 allowed, the edge read as the whole\ncurve, whose ends miss the vertices by millimetres, and a fillet anywhere\non the body failed the validity check. Such an edge now reads between its\nvertices' projections where they lie within a twentieth of its length (and\n1e-2) of the curve and the whole curve misses one by a hundred times more.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T18:11:42-08:00",
          "tree_id": "3334cb317dbb5a1db2b4719d601b6e9b9f4f9c8b",
          "url": "https://github.com/Robokan/brepkit/commit/5c05d303870f3532feed504c1a7ccf8345ec9465"
        },
        "date": 1798683388898,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 959079,
            "range": "± 18058",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1012347,
            "range": "± 15084",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14357,
            "range": "± 293",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 592770,
            "range": "± 14052",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20995676,
            "range": "± 92396",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1554e151a02a793cfc656a7820b93c7d3ddddff6",
          "message": "fix(blend): end rounds that run on past a smooth edge at one vertex\n\nTwo rounds that meet where both their walls change (planes run on as\ncones) end their contacts on two faces, a kink times the radius apart: 2e-7\nat a file's digits. Contact ends made on one face already share a vertex\nwithin 1e-6; one made on the face beyond the shared edge now does too. As\ntwo vertices, the round's end sections were not shared, and a face of no\nwidth closed the gap between them.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T18:28:50-08:00",
          "tree_id": "3b8d58645480083f0cdaad043052586b86c76cfb",
          "url": "https://github.com/Robokan/brepkit/commit/1554e151a02a793cfc656a7820b93c7d3ddddff6"
        },
        "date": 1798684383460,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 938170,
            "range": "± 24147",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1000549,
            "range": "± 17879",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14494,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 603440,
            "range": "± 9534",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20776645,
            "range": "± 138249",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e3d609d8a4278ba3960f333df5c79859801e20dc",
          "message": "fix(blend): a contact cut on its wall's seam ends within its vertex\n\nA round's contact that crosses its wall's seam is cut there, at a vertex on\nthe seam. The contact is a fit and may pass the seam by up to 1e-4, but the\nvertex took a tolerance of 1e-7, so a gap over 1e-5 failed the validity\ncheck. The vertex now takes the gap as its tolerance.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T18:36:40-08:00",
          "tree_id": "b3e13f2c2aa1d553d1e1296d24cf226d767059e1",
          "url": "https://github.com/Robokan/brepkit/commit/e3d609d8a4278ba3960f333df5c79859801e20dc"
        },
        "date": 1798684881023,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 917376,
            "range": "± 20339",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1001510,
            "range": "± 15155",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14958,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 599793,
            "range": "± 10605",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 20927952,
            "range": "± 49540",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7cf4eedcce7e1cb05675774216ee8739cb07b459",
          "message": "fix(blend): two rounds of nearly one radius keep their own ends at a corner\n\nThe looser match of contact ends made on two faces also joined them on a\nsharp edge, where rounds whose radii differ by under 1e-6 end at two\ndepths, and their corner was refused. It now holds only over a smooth edge.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T19:03:23-08:00",
          "tree_id": "75c3da110b52e93c21256eb5970bc4a2004aeccc",
          "url": "https://github.com/Robokan/brepkit/commit/7cf4eedcce7e1cb05675774216ee8739cb07b459"
        },
        "date": 1798686427657,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 754963,
            "range": "± 18685",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 804378,
            "range": "± 7546",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11789,
            "range": "± 634",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 481021,
            "range": "± 5438",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17069431,
            "range": "± 612100",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2abaaacf6ef07d00c448c8e76af24379c17540e2",
          "message": "fix(blend): bare a block's side where a round runs on over its top\n\nA wall that steps down under a block, the block's top higher than the\nround's contact, was refused: the foot crosses the contact once and ends\nover the round. The wall's outline crosses itself there, and what lies past\nthe crossing is the block's own side, bared by the round. It is now a face\nof its own, turned about.\n\nTwo rounds that meet smoothly over such a block ended on an edge shorter\nthan they reach down, and a patch of no area was left between them. It is\nfolded away.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T19:39:13-08:00",
          "tree_id": "2bf52b128d2794f4229d8767fba9239c03e508f6",
          "url": "https://github.com/Robokan/brepkit/commit/2abaaacf6ef07d00c448c8e76af24379c17540e2"
        },
        "date": 1798688609823,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1008543,
            "range": "± 3483",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1072711,
            "range": "± 1338",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16419,
            "range": "± 916",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 630460,
            "range": "± 1854",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23207181,
            "range": "± 82352",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0933eb4c2227b86c48fbf4dd7081592b94ef1e1d",
          "message": "docs: record the fillet fixes of 2026-12-30\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T20:11:26-08:00",
          "tree_id": "aad467de79659ad436b62c75cf2bcd0ef8baea84",
          "url": "https://github.com/Robokan/brepkit/commit/0933eb4c2227b86c48fbf4dd7081592b94ef1e1d"
        },
        "date": 1798690530413,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1011709,
            "range": "± 24307",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1091861,
            "range": "± 34397",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16559,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 629647,
            "range": "± 2466",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23311207,
            "range": "± 130652",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1c28c4674f181d3dc345e73b86570e19fc1f9886",
          "message": "fix(topology): read only a short piece from vertices off its curve\n\nThe reading added for a piece 0.07 long, its vertices 2e-3 off the curve,\ntook any piece whose vertices stood within 1e-2 of it. A boolean's own\npieces, 2 to 50 long on a traced intersection, were read so too, and a fuse\nof two B-spline bodies that built exactly fell back to a mesh. The piece\nmust now be under 1 long.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T20:56:05-08:00",
          "tree_id": "7d831b9b206097a9695e0e8c1d961863b718aef4",
          "url": "https://github.com/Robokan/brepkit/commit/1c28c4674f181d3dc345e73b86570e19fc1f9886"
        },
        "date": 1798693269987,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1271902,
            "range": "± 12862",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1341521,
            "range": "± 3644",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19368,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 793428,
            "range": "± 4279",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29391388,
            "range": "± 1399478",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8944293af13ff39b3567f7f77f93be5d405fd784",
          "message": "fix(blend): end a cone wall's round on a flat wall beside it\n\nA round between a plane and a cone square to it is a torus, run on to the\nflat wall its arc ends on. That was taken only where the wall's edges at the\ncorner were straight; a cone meets a plane along a hyperbola, so the round\nstopped square to its arc, a contact past the part, and was refused. The\ncontacts are read against the corner's edges whatever their curve.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T21:14:02-08:00",
          "tree_id": "ae6239b7cb2c29f1d5221a7d4d631154dd9e1c8c",
          "url": "https://github.com/Robokan/brepkit/commit/8944293af13ff39b3567f7f77f93be5d405fd784"
        },
        "date": 1798694342582,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1272217,
            "range": "± 9496",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1342070,
            "range": "± 9878",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18040,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 820116,
            "range": "± 27930",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27227992,
            "range": "± 68248",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e1f10c7d715b93cbda14a99dbaa0b11670136d7d",
          "message": "fix(operations): round a tapered arc with the edges beside it\n\nAn arc between a flat top and a cone or cylinder wall, picked with the\nstraight edges it runs into at a corner, was refused: the walking engine\nbuilds all of a fillet's rounds or none, and has no corner for an arc\nbetween a drafted wall and an upright one.\n\nfillet_arc_sector.rs cuts such an arc's round as the ring sector its\nsection sweeps, run on past the flat faces it ends on. The fallback that\ncuts refused edges uses it, tries leaving one walked edge out, and then\ncuts every edge that has a cut. It refuses rounds that leave nothing of a\nface they share.\n\nMeeting a round of its own radius, the cut needed six things of the\nboolean:\n- a cylinder and a torus of equal tube radius resting on one plane touch\n  where two branches of their section cross; the section is traced as\n  exact arcs joined at the touches, where the faces meet on an edge\n- a torus rim lying in a plane gives the section's ends, not a crossing\n  at every sample\n- an open B-spline edge of an analytic wall splits where a section ends\n- a block's end takes the pave nearest its vertex\n- two pieces of one rational curve share an edge whatever their weights\n- a section's pieces left over along a curved face's own edges are dropped\n  where they divide nothing\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T22:38:18-08:00",
          "tree_id": "95bed6df0978dd75bfb078772710759976922d90",
          "url": "https://github.com/Robokan/brepkit/commit/e1f10c7d715b93cbda14a99dbaa0b11670136d7d"
        },
        "date": 1798699343290,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1011872,
            "range": "± 2261",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1077370,
            "range": "± 63087",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16288,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 630308,
            "range": "± 1798",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 22852949,
            "range": "± 121240",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "564841976637fa864ae4fcd5db4c4c885cb0bdcb",
          "message": "fix(operations): let two rounds use up the strip between them\n\nRounds cut together were refused when nothing was left of a face beside two\nof them. That is right where they meet at the face's corners, but two edges\napart across a strip narrower than both rounds may use it up: the second\npivots on the first's contact. A fillet that was right before the check came\nin was refused by it.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-30T23:38:02-08:00",
          "tree_id": "c1da0fd5c92c8c790c3642d0de63cb242a6bc7ce",
          "url": "https://github.com/Robokan/brepkit/commit/564841976637fa864ae4fcd5db4c4c885cb0bdcb"
        },
        "date": 1798702982233,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1239760,
            "range": "± 4550",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1312937,
            "range": "± 9816",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19219,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 782003,
            "range": "± 4210",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28620487,
            "range": "± 65158",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8856c1c95f8e7de391e068b92023c78979f8719e",
          "message": "fix(operations): roll a round over the foot of a low wall\n\nA mold's sixty-four edges, rounded at 2 beside walls 1 high, now build.\n\n- operations (fillet_prism): where a wall is lower than the round, the ball\n  rests on the wall's foot, not on the wall run on past it.\n- operations (fillet_cut_refused): picked edges that run on smoothly from\n  each other are rounded together, not cut one from the other's result.\n- algo (fill_images_faces): sections of a tool reaching past a plane face\n  could enclose an area beside the face, kept as a piece of it.\n- algo (phase_ff): an elliptic rim lying in the other face's plane is that\n  pair's section, and a section's end stops on the corner the faces share.\n- algo (phase_ee): a crossing a file's digits past an end laid on the other\n  edge is that end.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T00:29:50-08:00",
          "tree_id": "c3438bea6e035d553ce7054d067ccb42b2e083f3",
          "url": "https://github.com/Robokan/brepkit/commit/8856c1c95f8e7de391e068b92023c78979f8719e"
        },
        "date": 1798706018727,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 787295,
            "range": "± 7987",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 841685,
            "range": "± 9294",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12257,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 504109,
            "range": "± 14854",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17979859,
            "range": "± 679885",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ac83464d1a5642285a28c45ade6b2480e9c430aa",
          "message": "fix(operations): round a rim whose flat ring is narrower than the round\n\n- operations (fillet_narrow_ring): a socket's mouth, a flat ring round it\n  in several edges and too narrow for the round's contact: the ball rolls on\n  the ring's other circle, and a torus patch on each of its edges takes the\n  ring's place. The wall may be any surface turned about the rim's axis.\n- operations (measure): a torus patch whose arcs lean off its axis by a\n  file's digits read as a whole turn.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T00:45:36-08:00",
          "tree_id": "60e512995ce52485c512a78227bdab29e8b2e144",
          "url": "https://github.com/Robokan/brepkit/commit/ac83464d1a5642285a28c45ade6b2480e9c430aa"
        },
        "date": 1798707023673,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1260109,
            "range": "± 6494",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1331681,
            "range": "± 3886",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19392,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 807813,
            "range": "± 17131",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28931320,
            "range": "± 108079",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b29d9ddeaa009c85d4bb626b3b37c1e574bb52ff",
          "message": "fix(algo): take a grazing edge's crossing for the corner already there\n\nAn edge that grazes a round's cylinder at a corner crosses it, by the\nrounding of the pose, 2e-7 to 3e-7 from the vertex the edge crossings had\njust put there. The crossing got a vertex of its own, the piece between the\ntwo had no length to speak of, and the face beside it was split into\nnothing: a mold rounded as recorded on one machine, and failed moved by 1e-9\nor on another.\n\nA grazing crossing was taken for the junction beside it only on a line, and\nonly where a pave block ended. It now is on any curve, at the vertex's foot\non it, and the crossings found so far in the same pass count too.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T01:16:05-08:00",
          "tree_id": "f99826d2ccebbc096eac8e41ace8a9df4f6045d6",
          "url": "https://github.com/Robokan/brepkit/commit/b29d9ddeaa009c85d4bb626b3b37c1e574bb52ff"
        },
        "date": 1798708824444,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 909152,
            "range": "± 23890",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 997380,
            "range": "± 23412",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14451,
            "range": "± 296",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 599527,
            "range": "± 853",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21051235,
            "range": "± 47042",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fb0d5301fc02a3f76ab7fe9c43f636ed9add2403",
          "message": "fix(algo): take a grazing edge's corner by the edge, not only the face\n\nOf the vertices near a grazing crossing, one on the crossed surface but off\nthe edge made the choice ambiguous, and the crossing got a vertex of its own\nbeside the one it should have taken. A candidate now has to lie on the edge\nas well, as the comment there already said.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T02:04:45-08:00",
          "tree_id": "913338e8676553d2f74d8e496c96a6f22d9e35f4",
          "url": "https://github.com/Robokan/brepkit/commit/fb0d5301fc02a3f76ab7fe9c43f636ed9add2403"
        },
        "date": 1798711750148,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 974507,
            "range": "± 36565",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1011598,
            "range": "± 31795",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14190,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 606118,
            "range": "± 12072",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21244582,
            "range": "± 100419",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1b7d4a3511e12d61a650fe7d1b4a1d84305bbefa",
          "message": "chore(io): an example that measures how far edges stand off their faces\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T02:21:03-08:00",
          "tree_id": "0cb45d58e985eb7de8d224d743db3d961bed53ff",
          "url": "https://github.com/Robokan/brepkit/commit/1b7d4a3511e12d61a650fe7d1b4a1d84305bbefa"
        },
        "date": 1798712774952,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1295702,
            "range": "± 20658",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1378738,
            "range": "± 34213",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19681,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 814948,
            "range": "± 6229",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30643962,
            "range": "± 277282",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3faee903154f613e822b3cd1740f7ade8fd93b62",
          "message": "chore(corpus): sync the replays of 2026-12-31\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T02:23:54-08:00",
          "tree_id": "30ba25c5a5a485033e133c89d8d6998544366fbd",
          "url": "https://github.com/Robokan/brepkit/commit/3faee903154f613e822b3cd1740f7ade8fd93b62"
        },
        "date": 1798713000720,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 735069,
            "range": "± 4693",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 776267,
            "range": "± 19555",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11917,
            "range": "± 478",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 463519,
            "range": "± 6039",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16558397,
            "range": "± 478007",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5b8c49618f7e7adb439987060d5e95d1c2e7296c",
          "message": "fix(algo): keep every short stretch of a section, ended on its corners\n\nA section reaching both faces for less than a sample's step was rescued only\nwhen it was the curve's longest such stretch, and not beside a longer window.\nIts ends were bisected against the boundary margin, 2e-3 off the corner where\nthe section grazes the edge there. Every short stretch of an open section is\nnow rescued, and an end takes the crossing the edge and the other face share.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T03:15:31-08:00",
          "tree_id": "f846731097bb7f44220f0cb920f4b48b42c72c6c",
          "url": "https://github.com/Robokan/brepkit/commit/5b8c49618f7e7adb439987060d5e95d1c2e7296c"
        },
        "date": 1798715998108,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 950304,
            "range": "± 13697",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1016137,
            "range": "± 11863",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14417,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 600514,
            "range": "± 26048",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21127880,
            "range": "± 37235",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8880be9698dc4d2cc05f4b82387d37eaf187fb6a",
          "message": "fix(operations): round edges beside a cylinder written as a B-spline\n\nThe rounds made by cutting know only plain surfaces. Where a fillet fails and\na picked edge's side is a B-spline, it is tried again on a copy whose\nB-splines are read as the planes and cylinders they lie on.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T03:56:06-08:00",
          "tree_id": "6151a78e45756b57dd34c8fed578c55c5e0b4107",
          "url": "https://github.com/Robokan/brepkit/commit/8880be9698dc4d2cc05f4b82387d37eaf187fb6a"
        },
        "date": 1798718404625,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1022088,
            "range": "± 2977",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1085591,
            "range": "± 14970",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16260,
            "range": "± 385",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 642769,
            "range": "± 2463",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23305512,
            "range": "± 128558",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "47f457e3b239b7c9630354c2dcc60f882d157c73",
          "message": "docs: record the mold's and the rc plane's fillets\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T04:00:40-08:00",
          "tree_id": "f9bddcde0f61c622c29e0f46f4c6180957ccc70e",
          "url": "https://github.com/Robokan/brepkit/commit/47f457e3b239b7c9630354c2dcc60f882d157c73"
        },
        "date": 1798718725962,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1282376,
            "range": "± 4359",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1355049,
            "range": "± 2849",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19530,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 808492,
            "range": "± 4347",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29067738,
            "range": "± 83875",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3582cc1f17de69bd7c10869663ae4b432163db3a",
          "message": "fix(fillet): round a ledge narrower than the round with its ends\n\nA ledge along a plate's edge, narrower than the round of its long edge,\nis used up: the ball rolls on the ledge's far edge. That round came out\nas a fitted spline band, though its arcs all lie on one cylinder, and\nthe cut of an edge across the ledge's end then failed on it. It is the\ncylinder now, where the far edge ends in the round's end sections.\n\nThe rounds were then refused as leaving nothing of the face they share,\nwhich is the ledge's end face. One round that uses the face up on its\nown may, with others running across it.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T05:04:47-08:00",
          "tree_id": "a0ea325b1609d1e72af479606a7b62945abddea9",
          "url": "https://github.com/Robokan/brepkit/commit/3582cc1f17de69bd7c10869663ae4b432163db3a"
        },
        "date": 1798722539218,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1024719,
            "range": "± 1689",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1084339,
            "range": "± 5349",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16165,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 638657,
            "range": "± 19667",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23260637,
            "range": "± 87374",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "85c2ba62da1ae5c4501501ee9b7b15709b5dec51",
          "message": "docs(buzzcad): record the ledge fillet, sync the corpus\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T05:14:17-08:00",
          "tree_id": "9fd5e670239166c255d650af21547f33e1127cb5",
          "url": "https://github.com/Robokan/brepkit/commit/85c2ba62da1ae5c4501501ee9b7b15709b5dec51"
        },
        "date": 1798723125534,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 956665,
            "range": "± 21494",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1022546,
            "range": "± 14629",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14316,
            "range": "± 445",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 599409,
            "range": "± 3513",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21137669,
            "range": "± 78927",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a9926b690a94aeb5d30d4bc94451d1058508c944",
          "message": "fix(blend): run a ledge's round out to leaning end faces\n\nThe round of a ledge narrower than it became a cylinder wherever the\nledge's far edge ended level with the round. Where the end faces lean it\nthen stopped short of them, and the fillet was refused. It is a cylinder\nonly between end faces square to it now; between others the walked band\nis carried on and cut back to them, as before.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T05:43:32-08:00",
          "tree_id": "a7c69246340959a42718d4526eafd47528db6809",
          "url": "https://github.com/Robokan/brepkit/commit/a9926b690a94aeb5d30d4bc94451d1058508c944"
        },
        "date": 1798724885034,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1115164,
            "range": "± 8797",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1169823,
            "range": "± 8236",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16030,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 719607,
            "range": "± 4373",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23471980,
            "range": "± 25563",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6b2964824b10e579f5f850496080c31700741a91",
          "message": "fix(algo): cut a tool's corner out at an edge a file holds loosely\n\nA file may hold an edge off its faces, with the distance recorded as the\nedge's tolerance. A tool's corner that met a B-spline wall at such an\nedge fell back to a mesh boolean: the section ended at the vertex the\nedge is split at, off its own curve, and the pieces did not close.\n\nThe section is now held to that vertex and the result's edges take the\ngap there as their tolerance. A tool edge running beside the loose edge\nwithin its tolerance no longer splits the face, and a section is not\nsplit at its own end.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T07:07:04-08:00",
          "tree_id": "6b80f35c5d6c18af8c3efbdd03a557d3fb95b24b",
          "url": "https://github.com/Robokan/brepkit/commit/6b2964824b10e579f5f850496080c31700741a91"
        },
        "date": 1798729875786,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 771716,
            "range": "± 8987",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 827686,
            "range": "± 50011",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12218,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 508619,
            "range": "± 5928",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18025183,
            "range": "± 119426",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ecf89a63a30121f2e030618f73521ff040b01e42",
          "message": "fix(algo): keep a tool edge that hugs a spline wall and runs off it\n\n6b296482 held every edge on a B-spline face to an absolute ceiling, which\ndropped one that lies on its wall and leaves it by an end; a cut that was\nexact before fell back to a mesh. The ceiling now holds between the\nedge's ends, where a tool's edge bulging past the wall stands off it.\n\nThe rule for tool edges beside a loose edge goes: nothing needs it once a\nsection is not split at its own end. A rod halved through the four\nvertices of its rims, exact since 6b296482, gets its test.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T08:07:23-08:00",
          "tree_id": "4f46928dca87e61573e08867c58cb345ead05b3a",
          "url": "https://github.com/Robokan/brepkit/commit/ecf89a63a30121f2e030618f73521ff040b01e42"
        },
        "date": 1798733463789,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 785025,
            "range": "± 7578",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 824083,
            "range": "± 4731",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12461,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 496333,
            "range": "± 14366",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17569627,
            "range": "± 104907",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "553bf4bc29dea6f8a3320d2630ac42d4d11e467d",
          "message": "fix(algo): keep a short run of a tool's edge beside a curved outline\n\nAn edge that lies in a plane face for less than the space between two of\nits samples was left out of the face's split: the face's outline was read\non sample chords with a margin wider than the run, and the run was ended\nat the edge's own end, not where it crosses the outline. The outline is\nread on its own curves, and a run ends only at a cut on the outline.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T08:27:45-08:00",
          "tree_id": "a86b3a9035fe16806bd1bbe98b92086a2e4b9f03",
          "url": "https://github.com/Robokan/brepkit/commit/553bf4bc29dea6f8a3320d2630ac42d4d11e467d"
        },
        "date": 1798734711997,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1034276,
            "range": "± 18205",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1099168,
            "range": "± 5761",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16391,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 635702,
            "range": "± 2717",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23748378,
            "range": "± 121310",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b0e0cfdc6354676734b022aae503161f8e44ee23",
          "message": "fix(blend): round a straight and a B-spline edge at a leaning wall\n\nTwo rounds of one radius, one along a plane wall and one walked along a\nB-spline wall, meet at a corner whose third edge is left sharp. Where the\nB-spline wall leaned they were refused.\n\nThe walked round was carried on to the plane wall only if its other end\nhad not been carried past a cap, and never cut back where its contact ran\npast the wall. And where the wall leans out, the straight round reaches\nfarther down the third edge: it is that round which must run on, on to\nthe B-spline wall, and the walked one that ends on it.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T09:15:40-08:00",
          "tree_id": "73778931d6cea8a5d66ded2ce73794e52937dc3a",
          "url": "https://github.com/Robokan/brepkit/commit/b0e0cfdc6354676734b022aae503161f8e44ee23"
        },
        "date": 1798737544352,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 751721,
            "range": "± 11952",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 782187,
            "range": "± 8765",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11970,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 484125,
            "range": "± 2945",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17407199,
            "range": "± 103660",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "222cbc2f76d54e76c7f7261cdcf612b1214eed2c",
          "message": "fix(blend): round edges at nearly upright and at two leaning walls\n\nA straight and a B-spline edge were refused where the B-spline wall\nleaned by a few hundredths of a degree. The crease between their rounds\nwas fitted to a vertex up to 1e-7 off both, and a straight round ending\na hair past the wall was refused by the trim. The crease now runs to the\nrounds' own crossing, and the straight round is run back to the wall.\n\nTwo B-spline edges meeting between leaning walls were refused at any\nlean. Each round is now carried on to the other's wall, and where both\nreach the edge between the walls at one point they meet along a crease\nfrom there.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T09:52:08-08:00",
          "tree_id": "d24acd86900920758f30d2979af5ece1ec9bdfff",
          "url": "https://github.com/Robokan/brepkit/commit/222cbc2f76d54e76c7f7261cdcf612b1214eed2c"
        },
        "date": 1798739774312,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1032009,
            "range": "± 1335",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1094794,
            "range": "± 3731",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16727,
            "range": "± 395",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 632596,
            "range": "± 2412",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23479611,
            "range": "± 62341",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "884056bd875e586062af9f6e6e0f070628dd7a75",
          "message": "fix(blend): round two edges where a wall bulges through upright\n\nA straight and a B-spline edge were refused where the B-spline wall\nbulges, upright at a depth the round reaches. The straight round now\nalways ends on that wall, run on or back to it. The walked round's\nsections beside its new last one are dropped, a corner is carried\nhowever little it is off, and a contact ending beside an edge that is\nitself rounded no longer refuses the trim.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T10:50:08-08:00",
          "tree_id": "1e38a1beac8fdc847d55cf4e54cb3c82aa958a3c",
          "url": "https://github.com/Robokan/brepkit/commit/884056bd875e586062af9f6e6e0f070628dd7a75"
        },
        "date": 1798743243405,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1031285,
            "range": "± 2871",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1097080,
            "range": "± 20103",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16569,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 641357,
            "range": "± 1940",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23497298,
            "range": "± 74443",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8c52bdeea2cd28769af56b4b43f90fdb4c040583",
          "message": "docs: text of the leaning-wall corner PR\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T10:54:41-08:00",
          "tree_id": "efe961caed5a531c2eae237906891b77c33ad624",
          "url": "https://github.com/Robokan/brepkit/commit/8c52bdeea2cd28769af56b4b43f90fdb4c040583"
        },
        "date": 1798743530893,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1030835,
            "range": "± 6258",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1092726,
            "range": "± 30741",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16636,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 640559,
            "range": "± 24136",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23463677,
            "range": "± 30516",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b047834f49438ce3ca9f74355268a9bcadff43bb",
          "message": "fix(blend): do not repeat the last section past a round's end\n\nThe steps the ball is rolled on by past an edge's end can add up to a\nhair less than their reach. A last step of that alone repeated the\nsection before it, no band could be fitted through the two, and the\nround was not carried on to its end face.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T11:12:17-08:00",
          "tree_id": "8efe0e460b655c7c1aa84a14b5320895f6f5881c",
          "url": "https://github.com/Robokan/brepkit/commit/b047834f49438ce3ca9f74355268a9bcadff43bb"
        },
        "date": 1798744599106,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1109306,
            "range": "± 54154",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1151484,
            "range": "± 18383",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17389,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 664109,
            "range": "± 17746",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24230883,
            "range": "± 368792",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "54246fd0b2bc64b9b0167c220cb4e15eb0acedd9",
          "message": "fix(blend): round two edges where a wall's patch runs aslant\n\nWhere the B-spline wall's patch runs along the edge as it goes down, the\nwalked round does not stand square to the front at the corner. Its\ncontact on the shared face may lie past the front, and the crease may\nrun back past its end section: both were refused.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T11:39:23-08:00",
          "tree_id": "411e487d319b417e84a0a7e022cca30106f330f1",
          "url": "https://github.com/Robokan/brepkit/commit/54246fd0b2bc64b9b0167c220cb4e15eb0acedd9"
        },
        "date": 1798746267015,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1296388,
            "range": "± 12213",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1363500,
            "range": "± 16907",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19650,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 803481,
            "range": "± 6682",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30146068,
            "range": "± 145192",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fbfb65ecfcf94308ad36bf10cdbd673592e657e6",
          "message": "docs: text of the repeated-section PR\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T11:53:37-08:00",
          "tree_id": "0987cf28e2c2c825c1ca9dc182c8ee75faf33c32",
          "url": "https://github.com/Robokan/brepkit/commit/fbfb65ecfcf94308ad36bf10cdbd673592e657e6"
        },
        "date": 1798747059301,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1031133,
            "range": "± 4417",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1093046,
            "range": "± 3958",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16661,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 638698,
            "range": "± 1597",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23506895,
            "range": "± 55977",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e092e158e3144580d3ea54b054ac5423a2651ee1",
          "message": "fix(blend): round a straight edge whose corner is stored off its faces\n\nA file's corner can stand a few 1e-6 off the planes its edge lies\nbetween. The round now follows the line the planes meet in, and ends on\nthe corner edge of a curved wall within as far as that edge stands off\nthe faces it bounds. Both were refused.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T12:21:39-08:00",
          "tree_id": "8323d33bdce5ac7ff4c283c6f660b30f8afa4758",
          "url": "https://github.com/Robokan/brepkit/commit/e092e158e3144580d3ea54b054ac5423a2651ee1"
        },
        "date": 1798748755296,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1032437,
            "range": "± 2281",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1097544,
            "range": "± 36700",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16475,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 639474,
            "range": "± 2594",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23784817,
            "range": "± 259866",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "5e8e48c83c597a78c290df763f1d3343040a9a22",
          "message": "fix(operations): round edges at a corner whose third edge is stored bowed\n\nA file's fitted edge can stand a few 1e-6 off the walls it bounds\nbetween exact ends. Two rounds meeting there end where the walls cross,\noff that edge, and were refused. A refused fillet is tried again on a\ncopy with such edges redrawn where their faces cross.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T12:54:19-08:00",
          "tree_id": "59951061a6dbab33278c4c3be40ad8f02c6341c7",
          "url": "https://github.com/Robokan/brepkit/commit/5e8e48c83c597a78c290df763f1d3343040a9a22"
        },
        "date": 1798750745013,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1281586,
            "range": "± 15015",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1354907,
            "range": "± 6852",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19695,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 798812,
            "range": "± 2294",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29717627,
            "range": "± 214375",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "803cfa225dcac40993ec4283931790d42a6f4c02",
          "message": "docs: fold the bowed corner edge into the leaning wall PR text\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T13:06:38-08:00",
          "tree_id": "34e7d7be40e25a49bd890808581a8be657d498ae",
          "url": "https://github.com/Robokan/brepkit/commit/803cfa225dcac40993ec4283931790d42a6f4c02"
        },
        "date": 1798751492441,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1326922,
            "range": "± 66176",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1405379,
            "range": "± 42585",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20913,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 831902,
            "range": "± 23370",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30154098,
            "range": "± 138367",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "50f47e2a43a53c365f11c878b9b0f67e3364b95e",
          "message": "fix(operations): redraw a bowed edge whose corner is off its walls too\n\nThe redrawn edge was held to the stored corners, so one a few 1e-7 off\nthe walls kept it from lying on them, and no copy was made. It now ends\nwhere the walls cross, beside the corner.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T13:40:50-08:00",
          "tree_id": "b2a7086aff4116c25c91bf04d974ba21a421eaa9",
          "url": "https://github.com/Robokan/brepkit/commit/50f47e2a43a53c365f11c878b9b0f67e3364b95e"
        },
        "date": 1798753503622,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 797036,
            "range": "± 10570",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 818948,
            "range": "± 5814",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12388,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 503798,
            "range": "± 36207",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 17766482,
            "range": "± 362154",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ca8dd711f3b7d3839f2730d5b347ab3d957a94a7",
          "message": "fix(blend): round a freeform hole's rim across its wall's seam\n\nA contact crossing its face's seam was cut there only where the face\ncloses in u; a B-spline wall closed in v kept its seam whole and the\nround failed the incidence audit. Cut it for either direction.\n\nA stored closed edge turns slightly at its vertex, which left the round's\nlast section a few microns from its first and the contact open. Make the\nlast section the first where the two are that close.\n\nLook for the crossing on both sides of a closed contact's start, and\nallow for a seam stored off its own surface.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T14:08:18-08:00",
          "tree_id": "7f28b84d564f3535a6467bf49053f2eeeeb66273",
          "url": "https://github.com/Robokan/brepkit/commit/ca8dd711f3b7d3839f2730d5b347ab3d957a94a7"
        },
        "date": 1798755207284,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1385942,
            "range": "± 31761",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1427112,
            "range": "± 22795",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18454,
            "range": "± 353",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 858923,
            "range": "± 17583",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28131569,
            "range": "± 419769",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a1a7be1e0ee202e6db91ef06046fa3f3f8073b24",
          "message": "docs: record PR 3182 and the redraw follow-up that waits\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T14:18:20-08:00",
          "tree_id": "f71a30acbc2d8afecdd053dd7567431923cb5705",
          "url": "https://github.com/Robokan/brepkit/commit/a1a7be1e0ee202e6db91ef06046fa3f3f8073b24"
        },
        "date": 1798755726601,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 746285,
            "range": "± 5829",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 808569,
            "range": "± 13650",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11584,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 475367,
            "range": "± 5814",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16697742,
            "range": "± 101835",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "21d53c69cbac53d96353eeb5b0c2081101b835d2",
          "message": "fix(blend): round two splines that turn by a hair at their join\n\nEach round ends square to its own spline, so at a join turning by 1e-5\nto 1e-3 rad the two ended up to a radius of that apart, and the\nhand-over gave up where both ended short of the walls' crossing or both\npast it. Put both end sections on the crossing.\n\nGive each piece of a spline edge its own span where the edge is split at\na point off it by more than the vertex tolerance.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T15:11:14-08:00",
          "tree_id": "803ff2c7fbb55190af6e36f07488b199dff025c9",
          "url": "https://github.com/Robokan/brepkit/commit/21d53c69cbac53d96353eeb5b0c2081101b835d2"
        },
        "date": 1798758965263,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1294099,
            "range": "± 57350",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1362098,
            "range": "± 4208",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20096,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 800724,
            "range": "± 1266",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29628241,
            "range": "± 433123",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7f07faaef99a4474210bba28e1fb4b06959c2555",
          "message": "docs: record PR 3183 and correct the notes on the test plates\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T15:24:53-08:00",
          "tree_id": "7d61414ffacf7a309a56f08e1f051b03c4220628",
          "url": "https://github.com/Robokan/brepkit/commit/7f07faaef99a4474210bba28e1fb4b06959c2555"
        },
        "date": 1798759796768,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1286434,
            "range": "± 3417",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1366682,
            "range": "± 37736",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19831,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 804158,
            "range": "± 3994",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30425650,
            "range": "± 228769",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "51cf9312bf69b43adece05301d3a4ef530e94fb0",
          "message": "docs: record the fillet replay of the smooth-join fix\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T15:57:54-08:00",
          "tree_id": "e5e7e2ba1715b0db4e8b96b05290b50af9ac11ad",
          "url": "https://github.com/Robokan/brepkit/commit/51cf9312bf69b43adece05301d3a4ef530e94fb0"
        },
        "date": 1798761766221,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1296031,
            "range": "± 2592",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1365468,
            "range": "± 28149",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19871,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 799829,
            "range": "± 2908",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29716788,
            "range": "± 47321",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "234831157bd19a4743f2a35f50397c01eb16b5a6",
          "message": "fix(blend): join two rounds at a corner far from a hole\n\nThe join of a round carried on to another's wall stopped at any hole in\nthe faces it changes, however far off, and the fillet was refused. Stop\nonly at a hole that is not clear of the corner by a radius.\n\nLog the first attempt's error before the fillet is made again.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T16:23:29-08:00",
          "tree_id": "93cfd292341b8fb5f754442b18686ed439e89bca",
          "url": "https://github.com/Robokan/brepkit/commit/234831157bd19a4743f2a35f50397c01eb16b5a6"
        },
        "date": 1798763282831,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1097732,
            "range": "± 22007",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1182245,
            "range": "± 45030",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17881,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 682540,
            "range": "± 14466",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24404074,
            "range": "± 357242",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d11c2e44d9b8669ec89bde186395ac959c061dd6",
          "message": "docs: record PR 3184 and the real body's result\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T16:34:29-08:00",
          "tree_id": "a11b32a72dbf7d0e9c438a54897d9f25c5a4aed3",
          "url": "https://github.com/Robokan/brepkit/commit/d11c2e44d9b8669ec89bde186395ac959c061dd6"
        },
        "date": 1798763889896,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 741991,
            "range": "± 14737",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 794436,
            "range": "± 16469",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12544,
            "range": "± 1072",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 480877,
            "range": "± 8202",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16963304,
            "range": "± 290277",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e7983a66c95e06dd410c82755b777cde2b5e2c13",
          "message": "docs: record how a round wider than its face should end\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T16:52:10-08:00",
          "tree_id": "1d196bf6d889434bcda04866351b6fe5e44ab6d6",
          "url": "https://github.com/Robokan/brepkit/commit/e7983a66c95e06dd410c82755b777cde2b5e2c13"
        },
        "date": 1798765028980,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1084603,
            "range": "± 7576",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1144553,
            "range": "± 15693",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16199,
            "range": "± 265",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 684355,
            "range": "± 6098",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23478555,
            "range": "± 106680",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "4f1a94e50a357638277b022736a8d370c83fbd99",
          "message": "docs: record the fillet replay after the hole fix\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T16:55:16-08:00",
          "tree_id": "e29b6815a08caec5b05c74dc1fc39f361fcecf80",
          "url": "https://github.com/Robokan/brepkit/commit/4f1a94e50a357638277b022736a8d370c83fbd99"
        },
        "date": 1798765280557,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1033070,
            "range": "± 13580",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1092915,
            "range": "± 10351",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16622,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 640840,
            "range": "± 1276",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23444166,
            "range": "± 21026",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "cf2c2a28733ed13efcb409ef29cc85df1a1f7e6e",
          "message": "fix(blend): cut a closed round off at the faces past a narrow one\n\nA closed round wider than a face beside it had its contact leave that\nface, and was refused. It now stays tangent to the face's surface carried\non, and ends sharply where its sections leave the part through the faces\nbeyond, as the same part rounded before its narrowing cut has it. Each\nface is trimmed along that line directly, with no boolean.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T17:27:33-08:00",
          "tree_id": "ea131e1f5d682116f7fda8ba35e784669c6cd82d",
          "url": "https://github.com/Robokan/brepkit/commit/cf2c2a28733ed13efcb409ef29cc85df1a1f7e6e"
        },
        "date": 1798767153180,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1319024,
            "range": "± 20644",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1380915,
            "range": "± 6878",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19672,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 804932,
            "range": "± 3980",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29867722,
            "range": "± 147979",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "b41c0560e675804dfe7c6cd0162b4f02163a4593",
          "message": "fix(blend): cut open rounds off past a narrow face, and loose edges\n\nAn open round wider than a face beside it is cut off at the faces beyond\nas a closed one is: its band is carried on past both ends and its outline\nfollowed over the end faces too. The free side is followed from face to\nface, so an edge the band meets past where its sections leave the part no\nlonger stops it, and an edge stored a little off its faces, as files hold\nthem, counts as crossed, its gap kept as the new edge's tolerance. A round\nover a bore's mouth is cut off at the bore's wall; one that would drop a\nbore it only covers the mouth of is still refused.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T17:43:17-08:00",
          "tree_id": "b33417a5ba74e599e5eb7f7d6425bc993cde20ad",
          "url": "https://github.com/Robokan/brepkit/commit/b41c0560e675804dfe7c6cd0162b4f02163a4593"
        },
        "date": 1798768090785,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1359459,
            "range": "± 42859",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1449090,
            "range": "± 32456",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19657,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 811211,
            "range": "± 24626",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29925252,
            "range": "± 455165",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "87c2f230e933fbe0faedc67ad307bf18f01addd5",
          "message": "docs: note rounds cut off past a narrow face\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T17:43:54-08:00",
          "tree_id": "89dfe9f5064d0c8b1c76c2d021bda905050e5221",
          "url": "https://github.com/Robokan/brepkit/commit/87c2f230e933fbe0faedc67ad307bf18f01addd5"
        },
        "date": 1798768338021,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1029019,
            "range": "± 2165",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1092529,
            "range": "± 1997",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16744,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 642345,
            "range": "± 2657",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23484589,
            "range": "± 48510",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6c5ac1c317c0654cc299f3bdc906a911c7a3c8a5",
          "message": "fix(blend): follow a cut-off round from face to face by its edges\n\nWhich face a round wider than its face runs on to was read from the\nsurfaces carried on past their edges, which a trimmed freeform face does\nnot tell. Crossing an edge now passes from one of its faces to the other.\nA chain of several edges between the same two faces is taken as well.\n\nThe result is checked to run through the part's material all over and to\nleave its cavities whole: a round that broke into a cavity was built.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T18:05:22-08:00",
          "tree_id": "044597eee011dcd5278f381cc94eef2edb7b715d",
          "url": "https://github.com/Robokan/brepkit/commit/6c5ac1c317c0654cc299f3bdc906a911c7a3c8a5"
        },
        "date": 1798769386210,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1030629,
            "range": "± 29347",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1093814,
            "range": "± 6647",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16305,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 634883,
            "range": "± 1194",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23452889,
            "range": "± 106898",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "763786b2333666ebbe575a3fe09d55c8dcefa698",
          "message": "fix(blend): fit a cut-off round's side where the part's edges are loose\n\nThe side of a round cut off at the faces beyond ends on edges of the part,\nwhich can lie off their faces. Its curve ran on the faces and was drawn to\nthe loose ends, so no fit came close and the round was refused. It now goes\nover from one end's stray to the other's along its length, and its edge\ncarries the stray as its tolerance.\n\nEach place on a side is found once and by false position, and the check\nthat the round runs through the part asks how far out a place lies only\nwhere it reads as out.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T18:26:18-08:00",
          "tree_id": "25af2f571468f4d4211ccdadda10fe47e4572329",
          "url": "https://github.com/Robokan/brepkit/commit/763786b2333666ebbe575a3fe09d55c8dcefa698"
        },
        "date": 1798770668872,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 963841,
            "range": "± 22615",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1034837,
            "range": "± 16999",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14593,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 610748,
            "range": "± 8125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21799803,
            "range": "± 123495",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "45382d3e459819194dbd32fbb9b2fa26903bcfec",
          "message": "test(io): a walked round runs on to an end face with a hole\n\nThe corner was refused when the test was written. It is built now, and\ntakes off the volume the rolling balls do.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T18:37:50-08:00",
          "tree_id": "35845d0b86151e507d24bddfefe90cde3d89bd06",
          "url": "https://github.com/Robokan/brepkit/commit/45382d3e459819194dbd32fbb9b2fa26903bcfec"
        },
        "date": 1798771358347,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1294965,
            "range": "± 19446",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1365065,
            "range": "± 3320",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19654,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 799007,
            "range": "± 3510",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29503971,
            "range": "± 71126",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a34b13e143e1e21f5ec40a440108a516fae10bca",
          "message": "docs: note the wide rounds' results and the shared-corner fix\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T18:55:14-08:00",
          "tree_id": "58b04953ecaa8f1313b86cbf792622b637164fa5",
          "url": "https://github.com/Robokan/brepkit/commit/a34b13e143e1e21f5ec40a440108a516fae10bca"
        },
        "date": 1798772429428,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1293840,
            "range": "± 12139",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1367016,
            "range": "± 28407",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18463,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 832237,
            "range": "± 8688",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27783821,
            "range": "± 150526",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3d479381065b3ddb53fa1d39a6c97a6da3ff93be",
          "message": "fix(blend): a round wider than a thin wedge was built wrong\n\nWhere a round runs off a thin face and the wall beyond cuts it off, the\npiece of the face left past it was turned into the part: the trim reads its\noutline backward, and the repair turned its side, not its outline. Both are\nturned now, and the part measures right.\n\nA round whose contact lies all off its face had nothing to be trimmed by\nand was built with a strip of the face's plane beside the part. It is\nrefused, for the ways that cut it off at the faces beyond.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T19:20:42-08:00",
          "tree_id": "ea9afb75515eea9e370f81b555c1242977e3dd33",
          "url": "https://github.com/Robokan/brepkit/commit/3d479381065b3ddb53fa1d39a6c97a6da3ff93be"
        },
        "date": 1798773951678,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1305952,
            "range": "± 60863",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1381279,
            "range": "± 28508",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19726,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 808088,
            "range": "± 1953",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30026210,
            "range": "± 167012",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "efa27a94b7cb607047c4e2bbd853561c087590df",
          "message": "fix(blend): meet a walked round on the faces, not on the edge\n\nHolding a round's end back wherever another round ends broke the corner of\na straight and a B-spline edge whose vertex is stored off its walls: the\nB-spline round is found on the faces, and the plane one stayed on its edge.\nOnly where two rounds between planes meet are their ends left alone now.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T19:27:58-08:00",
          "tree_id": "f5f61780d0a388ee4689d1fbacdfd44a1a32c81a",
          "url": "https://github.com/Robokan/brepkit/commit/efa27a94b7cb607047c4e2bbd853561c087590df"
        },
        "date": 1798774338434,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1042136,
            "range": "± 14327",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1100151,
            "range": "± 2015",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16566,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 641487,
            "range": "± 2100",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24301988,
            "range": "± 736792",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "33e9c560f42e87776ff9c80338b4dfd57777a8a5",
          "message": "fix(operations): two rounds meet in a ridge where a face tapers out\n\nBoth long sides of a tapering plate rounded wider than half its thin end\nwere refused: the walking engine ends both rounds on the face between them,\nwhich runs out. They are built one after another now, the second cut off at\nthe first, from a corner where the first one ends on its wall. Only where\nsomething of the face between them is left, and at plain convex corners.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T20:18:41-08:00",
          "tree_id": "69ee41c6c99706bfbd9d8bc5233a88ef052b26b6",
          "url": "https://github.com/Robokan/brepkit/commit/33e9c560f42e87776ff9c80338b4dfd57777a8a5"
        },
        "date": 1798777331883,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 731083,
            "range": "± 5494",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 775990,
            "range": "± 4172",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11667,
            "range": "± 225",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 466664,
            "range": "± 2156",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16675608,
            "range": "± 41310",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "60fe2c1b5273b6dc1bb5454b9d96d034e60cf3f0",
          "message": "docs: record the thin-face and ridge rounds\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T20:23:54-08:00",
          "tree_id": "789876971fa53005bb64ee8d78ab92a3531f42bc",
          "url": "https://github.com/Robokan/brepkit/commit/60fe2c1b5273b6dc1bb5454b9d96d034e60cf3f0"
        },
        "date": 1798777742780,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1298666,
            "range": "± 3605",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1352186,
            "range": "± 67540",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18304,
            "range": "± 663",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 826909,
            "range": "± 7019",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27746773,
            "range": "± 382255",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "4c14e308cc3158f29a5dd3b75a8d263ca3826ab2",
          "message": "fix(blend): follow the ridge of two rounds into the plate's nose\n\nThe ridge runs down to the nose's corner as a root does, and points spread\nevenly along it came no closer than 1e-4: some plates were refused. They are\ntaken closer together there. Rounds after the first are only cut off at the\nones before, where the walking engine closed them off square and left a top\nwhose outline crossed itself.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T20:48:03-08:00",
          "tree_id": "7eab47d4a2937fe73d7459386758a915d859cd5d",
          "url": "https://github.com/Robokan/brepkit/commit/4c14e308cc3158f29a5dd3b75a8d263ca3826ab2"
        },
        "date": 1798779187272,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1252802,
            "range": "± 7400",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1330179,
            "range": "± 6582",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19686,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 787734,
            "range": "± 30847",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29264023,
            "range": "± 273756",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c966ea36f533712d2a9d6a07dd724714b6a89916",
          "message": "docs: the r 3 pair builds on the Mac\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T20:54:44-08:00",
          "tree_id": "2f6fa58232a9823a51f7b6508abaceb7ed97cba7",
          "url": "https://github.com/Robokan/brepkit/commit/c966ea36f533712d2a9d6a07dd724714b6a89916"
        },
        "date": 1798779590463,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1300310,
            "range": "± 19937",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1373792,
            "range": "± 3423",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19709,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 810672,
            "range": "± 5029",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30336611,
            "range": "± 131186",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "77ff761cab85ff3d1953599863cff9cd3ae7e164",
          "message": "fix(blend): a wide round checked against fine bores and shallow cavities\n\nThe round of an edge wider than its face was looked at in places spread over\nit, so a bore narrower than they lie apart could run through it unseen. Its\nmesh is now held against that of every face it does not meet. Both ways of\nbuilding it are tried through all the checks, an edge with no angle picked\nalong with the others is left alone, a pair of crossings close together is\nfound, edges far off are passed over by a box, and the solid given back no\nlonger shares edges with the part.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T21:05:25-08:00",
          "tree_id": "b2acaee65d08d8ea9ef447e13623af9d455ea8dd",
          "url": "https://github.com/Robokan/brepkit/commit/77ff761cab85ff3d1953599863cff9cd3ae7e164"
        },
        "date": 1798780195456,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 972552,
            "range": "± 10849",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1018967,
            "range": "± 35522",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14290,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 601043,
            "range": "± 11206",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21600567,
            "range": "± 62961",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7879cfa815804483486fac45c5ed3597bdd82d9c",
          "message": "test(operations): fine bores a wide round breaks into\n\nTheir seams lie clear of the round, so no edge tells of them. Without the\nmesh check these were built, the bore running out through the round.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T21:12:24-08:00",
          "tree_id": "fb72516b7ee5c592a07863183a6fd471d4b3395c",
          "url": "https://github.com/Robokan/brepkit/commit/7879cfa815804483486fac45c5ed3597bdd82d9c"
        },
        "date": 1798780614511,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 961214,
            "range": "± 20679",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1006456,
            "range": "± 19486",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14630,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 596978,
            "range": "± 15369",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21394384,
            "range": "± 68747",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fbce785909ba71f271767e73b02a82c98d654260",
          "message": "docs: the wide round's reviews and the thin-face PR\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T21:18:06-08:00",
          "tree_id": "70a16a75768e5fb5165117a71d969946637b279b",
          "url": "https://github.com/Robokan/brepkit/commit/fbce785909ba71f271767e73b02a82c98d654260"
        },
        "date": 1798780940553,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 930495,
            "range": "± 23134",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1022811,
            "range": "± 24316",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14472,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 603366,
            "range": "± 9728",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21441325,
            "range": "± 69562",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c18f4be59c63fdd83962bafe70015c46ffd5f168",
          "message": "docs: the fillet replay of the evening, sync the corpus\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T22:14:03-08:00",
          "tree_id": "234748791ce28cf77023ff86dd8884e5a626e8ba",
          "url": "https://github.com/Robokan/brepkit/commit/c18f4be59c63fdd83962bafe70015c46ffd5f168"
        },
        "date": 1798784337036,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1293645,
            "range": "± 1940",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1368156,
            "range": "± 3813",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19919,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 795710,
            "range": "± 3814",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29601205,
            "range": "± 79638",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "104c98d965757f1a32df521fa1475013ea2600b5",
          "message": "docs: the sitar pegs, and the two designs complete\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T23:04:46-08:00",
          "tree_id": "d415db62828b689f30d16768c055da54484974f7",
          "url": "https://github.com/Robokan/brepkit/commit/104c98d965757f1a32df521fa1475013ea2600b5"
        },
        "date": 1798787321702,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 907066,
            "range": "± 14357",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 974447,
            "range": "± 15091",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13345,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 579126,
            "range": "± 3714",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19800184,
            "range": "± 36427",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "13f238d870b06e795a2f80e96185ba852a213b8e",
          "message": "fix(math): cast rays at a surface whose knots are not clamped patch by patch\n\nThe Bezier decomposition has read such knots right since the patches were cut\non the domain's spans, but the ray cast still declined them and sampled the\nsurface on a grid, which steps over crossings. A point inside a part with a\nturned end held on periodic knots read as outside it, and a round 20 away\nfrom a cavity was refused as reaching it.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T23:12:11-08:00",
          "tree_id": "31b9ef7fc5a18a9d88f5c57f343ffe8854dd320b",
          "url": "https://github.com/Robokan/brepkit/commit/13f238d870b06e795a2f80e96185ba852a213b8e"
        },
        "date": 1798787780181,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1074354,
            "range": "± 7761",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 971949,
            "range": "± 85912",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 13866,
            "range": "± 407",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 585463,
            "range": "± 3580",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19968311,
            "range": "± 68778",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "2f5e5b4b24cd5df7c63cde000ca6c952e824320c",
          "message": "fix(check): count a ray's hits on a NURBS face by the face's exact region\n\nEach hit was held against a polygon of 32 or so chords to an edge, and one\nbetween a chord and its edge was miscounted with no doubt raised. Two rays\nof three went wrong that way for a point inside a wing, and its round was\nrefused as outside the part. The region the on-boundary test already keeps\nfollows each edge as close as it bends. It now reads the hits too, and a hit\ntoo near an edge to tell leaves the ray unsure.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T00:08:56-08:00",
          "tree_id": "6b59377006220dc7d30c2021dd0d8242fde331d2",
          "url": "https://github.com/Robokan/brepkit/commit/2f5e5b4b24cd5df7c63cde000ca6c952e824320c"
        },
        "date": 1798791181407,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1032777,
            "range": "± 7165",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1097168,
            "range": "± 2832",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16599,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 639755,
            "range": "± 1381",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23681314,
            "range": "± 264038",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "0b3644244df059ba51c2ce90c39381da21c8f7ab",
          "message": "docs: the fillet replay with the sitar pegs, and the pull request texts\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T00:47:21-08:00",
          "tree_id": "fd2cd6ff16d267e8a8fabd0908f5c2c95adcdd56",
          "url": "https://github.com/Robokan/brepkit/commit/0b3644244df059ba51c2ce90c39381da21c8f7ab"
        },
        "date": 1798793475629,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 776931,
            "range": "± 12571",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 838225,
            "range": "± 21772",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12460,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 503271,
            "range": "± 8676",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 18416586,
            "range": "± 1139662",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d37e26c6732fc5af38f028fccf550053229c2e74",
          "message": "feat(operations): roll a hollow edge's round over a lower wall on to the next face\n\nA gear tooth stands on its root by a flat wall, and its flank goes on from\nthe wall's top with a slight kink. A round of the root wider than the wall is\ntall was refused: its contact lies all off the wall. Where the root, the wall\nand the flank run straight between two flat caps, the round is now built as\nthe cylinder that touches the root and the flank, and the wall goes.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T01:09:25-08:00",
          "tree_id": "b394e9e9082907fcec145b27a6b666250ae8ceb6",
          "url": "https://github.com/Robokan/brepkit/commit/d37e26c6732fc5af38f028fccf550053229c2e74"
        },
        "date": 1798794793481,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 750653,
            "range": "± 44863",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 828939,
            "range": "± 15299",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11728,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 485714,
            "range": "± 11465",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16913541,
            "range": "± 281985",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7bd8d7e23eed44e1adea31198ff6c03cf5799712",
          "message": "fix(algo): find every place a bore meets a long B-spline edge\n\nA plane face was read by sixteen samples of each curved edge, which cut a\nlong edge's tight bend off it, with the bore's circle there. An edge's\ncrossings with a surface were looked for between evenly spaced samples, so\na bore smaller than the step went unseen. And a cut piece of the edge read\nby its chord looked like a turn, so the loop walk passed the section leaving\nat the cut.\n\nA plane face is now read by its exact region there, the samples are added to\nwherever the edge's speed allows it to reach the surface and come back, and\ntwo pieces cut from one B-spline run straight on.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T02:23:56-08:00",
          "tree_id": "ba9cd3e39d5b19a16bb2fe9787af48e2a1c2fdd0",
          "url": "https://github.com/Robokan/brepkit/commit/7bd8d7e23eed44e1adea31198ff6c03cf5799712"
        },
        "date": 1798799253021,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 732652,
            "range": "± 14072",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 779193,
            "range": "± 3988",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 11833,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 470189,
            "range": "± 5100",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 16625825,
            "range": "± 148657",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3ac295e0045dbf49c3059385f022be36440c3a1f",
          "message": "fix(algo): leave a wall's own rim on a plate to the coplanar phase\n\nA plane face with a B-spline edge is read by its exact region where a wall's\ncircle crosses it. On the wall's own rim, its cap lying on the face, that drew\nthe rim's arc in two halves where the coplanar phase draws it whole. The rim\nwas not cut between the halves, and a rod a cut should leave whole came out\n1.1 mm^3 light. Such a circle is read as before.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T03:00:10-08:00",
          "tree_id": "922576402c23ac9f2a06344e05a84ebea486baef",
          "url": "https://github.com/Robokan/brepkit/commit/3ac295e0045dbf49c3059385f022be36440c3a1f"
        },
        "date": 1798801505193,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1333710,
            "range": "± 13468",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1411633,
            "range": "± 19850",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 21364,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 826348,
            "range": "± 3166",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30570762,
            "range": "± 85552",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "706b95638a96a6c3770bbbb9778615bf0a73e2bc",
          "message": "fix(blend): join rounds at a corner where one's contact is straight\n\nA round carried on to the next one's wall, or moved to a common section\nwhere the walls join smoothly, takes its parameters on a plane face from a\nframe through three known contacts. The contact of a round along a straight\nedge is a straight line, which spans no frame, so neither step was made and\nthe fillet failed. The walk's own frame is then read from the plane.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T03:24:28-08:00",
          "tree_id": "45fd2fe5f00e862371ac8a8e30a641965de81192",
          "url": "https://github.com/Robokan/brepkit/commit/706b95638a96a6c3770bbbb9778615bf0a73e2bc"
        },
        "date": 1798802955687,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 971610,
            "range": "± 21128",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1040635,
            "range": "± 28626",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14873,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 583183,
            "range": "± 7212",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21779543,
            "range": "± 93089",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d6fc10518a3ce9f7b90476acf3b9dcaddae34224",
          "message": "feat(fillet): round edges past corners tighter than the radius\n\nWhere two straight edges are joined by an arc tighter than the round, the\nball cannot roll round the arc, and the fillet was refused. The straight\nrounds are now carried on until they meet in a crease over the arc's\ncentre, and the wall of the arc is met by a band turned about its axis.\nA corner with anything else in it is still refused.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T04:30:51-08:00",
          "tree_id": "9f05e20019eda4a89cebb925383f0db994a38886",
          "url": "https://github.com/Robokan/brepkit/commit/d6fc10518a3ce9f7b90476acf3b9dcaddae34224"
        },
        "date": 1798806920560,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1038697,
            "range": "± 2924",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1101859,
            "range": "± 3152",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16478,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 639491,
            "range": "± 1762",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23630372,
            "range": "± 62117",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "af290d13b8f449aa87d5f563b385f0ffdb9d7d2e",
          "message": "fix(blend): cut a band into faces where its side stands still\n\nWhere a round passes a tip tighter than its radius, its contact on the\nflat face stands still across the cut crossing. As one face, part of the\nband's side was a point, and another kernel reading the STEP file moved\nthe edge's corner and read the solid as invalid. The band is now three\nfaces there, the middle one with three sides.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T04:30:51-08:00",
          "tree_id": "716f161c34b848121b073e2f401a2d30128409ca",
          "url": "https://github.com/Robokan/brepkit/commit/af290d13b8f449aa87d5f563b385f0ffdb9d7d2e"
        },
        "date": 1798808208461,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1233482,
            "range": "± 8804",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1305589,
            "range": "± 5083",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18335,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 783799,
            "range": "± 5182",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26562054,
            "range": "± 267908",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "240da510de9a5f27b93e49e24591caaf9439e0bd",
          "message": "fix(blend): keep a round to its ball up to a hand-over at a kink\n\nWhere two rounds end on a common section at a slight kink between their\nwalls, the sections bridging each to it lay evenly and far closer together\nthan the walk's, and the cubic through both swung off the ball among the\nwalk's sections. Each step is now at most twice the one before, and the\nbridge's sections are balls resting on both faces that swing out to the\ncommon section over its last stretch.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T06:22:10-08:00",
          "tree_id": "411497bb3c17219ca6163ec9ec7f947198f6ba9a",
          "url": "https://github.com/Robokan/brepkit/commit/240da510de9a5f27b93e49e24591caaf9439e0bd"
        },
        "date": 1798813580497,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1038085,
            "range": "± 2630",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1101638,
            "range": "± 10995",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16563,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 645323,
            "range": "± 6664",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23521414,
            "range": "± 114989",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f882a3d26b360f8c2a408eb172c20d9dcbf1b66e",
          "message": "docs: the step and blade fixes, the boolean replay, sync the corpus\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T06:57:23-08:00",
          "tree_id": "fab160c18a82fd38f30f39dfd0c2f9b3a80e065e",
          "url": "https://github.com/Robokan/brepkit/commit/f882a3d26b360f8c2a408eb172c20d9dcbf1b66e"
        },
        "date": 1798815740264,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1298918,
            "range": "± 4531",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1371628,
            "range": "± 7012",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19571,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 795570,
            "range": "± 7719",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29988054,
            "range": "± 202406",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "35da94d0d6b9705eb60a7ed7c16f8682323294fc",
          "message": "docs: the dome seam fix\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T07:27:32-08:00",
          "tree_id": "5c5674a042541564ad66e41e6777840c07a2b629",
          "url": "https://github.com/Robokan/brepkit/commit/35da94d0d6b9705eb60a7ed7c16f8682323294fc"
        },
        "date": 1798817556997,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1284695,
            "range": "± 12624",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1350918,
            "range": "± 14229",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18322,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 810914,
            "range": "± 6630",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27715483,
            "range": "± 173235",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e8f8bc365d14f044ae38fca1cb8b33e5ae80305a",
          "message": "docs: the tapering strip fix\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T08:23:38-08:00",
          "tree_id": "64739a56cdee8368ae4bf8bcc5b5e9f84f0792b0",
          "url": "https://github.com/Robokan/brepkit/commit/e8f8bc365d14f044ae38fca1cb8b33e5ae80305a"
        },
        "date": 1798820935528,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1321835,
            "range": "± 77157",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1346890,
            "range": "± 24209",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19796,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 805184,
            "range": "± 23330",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30050863,
            "range": "± 808659",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "f9d34398c57ad2315e38634d1a58c37ed07e8e93",
          "message": "docs: the lug fix\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T08:39:00-08:00",
          "tree_id": "a0ec057ff762d6cdea9964eebed8c06f89d11992",
          "url": "https://github.com/Robokan/brepkit/commit/f9d34398c57ad2315e38634d1a58c37ed07e8e93"
        },
        "date": 1798821806322,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1037796,
            "range": "± 2131",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1101163,
            "range": "± 5361",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16353,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 640453,
            "range": "± 6261",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23874716,
            "range": "± 80383",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "903123f9b099efd754fea471090eb2f78add7121",
          "message": "fix(heal): add no seam to a cone slice with its corner at the apex\n\nA face of a pointed cone whose outline runs through the apex could read as\ngoing round the axis, since the angle has no value there. Reading such a face\nfrom STEP then gave it a seam to a second vertex at the apex, run both ways,\nand the face was invalid to other readers once written again. Whether it\nhappened was down to rounding.\n\nAn outline through the apex now counts as no rim.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T08:53:18-08:00",
          "tree_id": "5ed7699b51a7559f190a9289b2d7d4021e799735",
          "url": "https://github.com/Robokan/brepkit/commit/903123f9b099efd754fea471090eb2f78add7121"
        },
        "date": 1798822692510,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1300384,
            "range": "± 2821",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1370077,
            "range": "± 41132",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19845,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 802518,
            "range": "± 34114",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29626483,
            "range": "± 48205",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "8a452e3dc8f6addb033a42b4bf6b0262fd1c834a",
          "message": "docs: record the cone seam and lug pull requests\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T10:46:16-08:00",
          "tree_id": "d869e03cde22604f98eea890b3d616e43ca4241c",
          "url": "https://github.com/Robokan/brepkit/commit/8a452e3dc8f6addb033a42b4bf6b0262fd1c834a"
        },
        "date": 1798829457316,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 964994,
            "range": "± 23359",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1027835,
            "range": "± 1747",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14370,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 600462,
            "range": "± 7480",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21496433,
            "range": "± 59514",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "6970dff881c39252616063b60ecc43c5984e4fbf",
          "message": "fix(algo,operations): round a rim over a lug across an older round, and cut a flush spline hole\n\nA lug or pocket standing across the edge between the wall and an older round\nwas refused. The fill now redraws that edge whole as the round's own side\ncurve, and the boolean cuts a closed B-spline wall from rim to rim. A hole with\na closed B-spline outline whose cutter is flush with the part is now made, and\ntwo closed B-spline walls flush all round keep their shared seam.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T13:55:33-08:00",
          "tree_id": "e19a8140a02f868bbc175cda448b9bb3829782a5",
          "url": "https://github.com/Robokan/brepkit/commit/6970dff881c39252616063b60ecc43c5984e4fbf"
        },
        "date": 1798840828767,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1104858,
            "range": "± 22321",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1193411,
            "range": "± 18130",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17188,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 677391,
            "range": "± 4366",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 26770038,
            "range": "± 1047735",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "3bb60e730b39c736cc17895310fdcf4a4621c79e",
          "message": "fix(algo,operations): read a spline wall closed to a tip at both ends\n\nA wall of one B-spline surface that closes round on itself and shrinks to a\npoint at each end, with an opening cut across its seam, was read as part of\nitself: its mesh and volume came out short, points inside were classed as\noutside, and a boolean kept the wrong pieces of the other solid.\n\nThe mesher, the point classifier, the boolean's ray cast and both spur\ncleanups now read the seam's run out to each tip and back. A line meeting a\nsurface exactly on its side (a closed surface's seam) is no longer missed.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T15:24:58-08:00",
          "tree_id": "b8b557e22367358f99e70d9f720b43aef4c1e571",
          "url": "https://github.com/Robokan/brepkit/commit/3bb60e730b39c736cc17895310fdcf4a4621c79e"
        },
        "date": 1798846370326,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1026653,
            "range": "± 6505",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1090212,
            "range": "± 4147",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16170,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 643764,
            "range": "± 1585",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23467054,
            "range": "± 41126",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ba6c3ca19466424007e549eaf354e41e5573a059",
          "message": "docs: note the reader's change in the two-tip wall's PR text\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T17:11:25-08:00",
          "tree_id": "ce804f545b7e86e256ce7325ca8051f6eab925d4",
          "url": "https://github.com/Robokan/brepkit/commit/ba6c3ca19466424007e549eaf354e41e5573a059"
        },
        "date": 1798852585260,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1265960,
            "range": "± 3867",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1347573,
            "range": "± 68387",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18988,
            "range": "± 615",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 810966,
            "range": "± 3640",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 27065546,
            "range": "± 62105",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "9372713d95d1c55e273e33c893eb0e7c05aa21e0",
          "message": "fix(blend): keep a cut crossing's side on its wall\n\nWhere a round's contact on a plane crosses itself past a tight tip, the\ncrossing is cut out and the stretch across it was built from nine sections,\nhowever far the contact ran along the wall there. The band's side bowed off\nthe wall between them, 4e-4 on a 30 mm slab and past a millimetre's\nthousandth on a part, where the solid was refused. Sections are now added\nuntil the side keeps to the wall.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T17:20:09-08:00",
          "tree_id": "400728e3f02a5a78be9a891e8863150e03a6417c",
          "url": "https://github.com/Robokan/brepkit/commit/9372713d95d1c55e273e33c893eb0e7c05aa21e0"
        },
        "date": 1798853121763,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1317695,
            "range": "± 9909",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1417413,
            "range": "± 20026",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19168,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 857542,
            "range": "± 10771",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28248312,
            "range": "± 213546",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "c794e38cfd0337f758eb13b23f9d8ced3b60859a",
          "message": "fix(math): end a section's branches where they cross on a side\n\nA B-spline patch with a side lying in the plane has that side as one branch\nof its section, and another can turn off it. The tracer found the point\nwhere they part and then refined it as any other crossing, where the\ndistance's gradient is rounding alone: the point landed millimetres along\nthe side, and the curve fitted through it bowed off both branches by 0.03.\nThe point is now kept as found, and is looked for within the same distance\nof the plane as the grid's nodes are read.\n\nTwo fuses lost since 30 December are exact again.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T18:02:14-08:00",
          "tree_id": "547ab9b6350f30bdc514263ef7e13b71581b0646",
          "url": "https://github.com/Robokan/brepkit/commit/c794e38cfd0337f758eb13b23f9d8ced3b60859a"
        },
        "date": 1798855628988,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1293152,
            "range": "± 17850",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1364633,
            "range": "± 3880",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19667,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 804057,
            "range": "± 4260",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29595354,
            "range": "± 86650",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "78408f59e109b7b1f23f9806cd78637035348f20",
          "message": "fix(algo): end a holed plane face's sections where they leave its outline\n\nThe section of two plane faces runs the whole length they can share. Where\none of them opens under it, as a strip's edge does across the mouth of a\nslot, it crosses ground that face has not. A face without holes has its\noutline split where the section crosses it; one with holes keeps its\noutline whole for the hole weave, so the face came out as a piece over the\nslot's mouth and one running round it backwards, and the boolean fell back\nto a mesh. Such a line is now ended where it leaves the outline and begun\nagain where it comes back.\n\nA rounded blind slot, a drilled hole beside it and a strip across the open\nend: the cut and the fuse are both exact, in several poses. Of 28 booleans\nlost in the last replays, 14 are exact again (11 of them by the section fix\nbefore this one). Every crate's tests pass (7,198).\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T18:42:15-08:00",
          "tree_id": "c5748895cb1d32cfee307124f7982df97c140951",
          "url": "https://github.com/Robokan/brepkit/commit/78408f59e109b7b1f23f9806cd78637035348f20"
        },
        "date": 1798857995916,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1033441,
            "range": "± 1381",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1096704,
            "range": "± 2370",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16457,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 642796,
            "range": "± 2597",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23597053,
            "range": "± 24609",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d0100c8b27dd60e149c391d42fcf9772ad99a00a",
          "message": "fix(algo): keep a cone slice's face that a ruling only touches at the tip\n\nA plane through a cone's tip meets the cone in two rulings. One that runs\nround the cone past a thin slice of it meets the slice at the tip alone,\nand the face splitter took its end on the outline as a cut and lost the\nface. An end on the outline now counts only where the section's other end\nis carried on as well.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T19:29:53-08:00",
          "tree_id": "1bf9ba587a8e781ca0f307c010c16657ba7e5c10",
          "url": "https://github.com/Robokan/brepkit/commit/d0100c8b27dd60e149c391d42fcf9772ad99a00a"
        },
        "date": 1798860883173,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1297508,
            "range": "± 7104",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1365415,
            "range": "± 5019",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19668,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 799797,
            "range": "± 3573",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29698594,
            "range": "± 77408",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "ea68c25dfa35aef72e5c1df481e433e59d05e8c5",
          "message": "fix(algo): read spline sides on their curves, not their chords\n\nWhere two faces lie on one plane, a B-spline side of one is clipped to the\nother by its chords, and a run with no known crossing at both ends was kept\nwhen its chord's middle lay inside. A side that leaves the other face's round\nrim near its tangent passes outside it while its first chord cuts across, so\nthe face was divided along a chord no other face shares: extra faces, or a\nfall back to a mesh. The run is now dropped where the curve itself is outside.\n\nTwo edges that leave one vertex close together have sample chords that cross\nwhere the curves do not. The edge-edge search kept such a place as a crossing\nand split both edges there. It now drops a place where the curves keep apart\nby more than any edge's tolerance.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T20:46:56-08:00",
          "tree_id": "0f49f6fe442eb1e314aba349bbf5368813a5778b",
          "url": "https://github.com/Robokan/brepkit/commit/ea68c25dfa35aef72e5c1df481e433e59d05e8c5"
        },
        "date": 1798865485445,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1044919,
            "range": "± 12865",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1092775,
            "range": "± 21425",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16135,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 677105,
            "range": "± 5946",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23390124,
            "range": "± 72597",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "35b6710ae61de269975fe78602d356dab509f102",
          "message": "fix(algo): link a section that starts inside a split rim\n\nA B-spline section along a boundary edge the pave filler split where the\nsection is not is walked against the edge's pieces from its start vertex.\nWhere the edge runs off from that vertex both ways, only the first piece\nfound was followed, and the walk ended at the edge's far end: the section\nstayed one edge beside the rim's pieces, and the two bounded a sliver of no\narea that stopped the boolean. Each way is now walked.\n\nThe proof that two pieces are one curve cuts each curve at its paves, and\nrefused a pave that rounds past the curve's domain by a unit in the last\nplace. Such a cut now ends on the curve's own end.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T21:37:04-08:00",
          "tree_id": "8cf09ae70edc299c56eec91e98a3f2296e2a3c74",
          "url": "https://github.com/Robokan/brepkit/commit/35b6710ae61de269975fe78602d356dab509f102"
        },
        "date": 1798868496906,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 934622,
            "range": "± 23026",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1030030,
            "range": "± 16094",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14557,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 600575,
            "range": "± 11710",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21592256,
            "range": "± 39185",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d6f7695cbd70164443432e8722e6b46b6c270fa9",
          "message": "fix(algo): read a spline wall's closing point on the face's own side\n\nA B-spline wall that closes on itself holds its closing point at both ends\nof its parameter, and a projection gives one of them. A face on the last\nstretch of such a wall had its corners there read at the first parameter,\nso its outline ran back across the whole chart. Sections on the face then\nsplit nothing, and one on another stretch of the wall lay inside the\noutline: dropped as a dangling line, it left the face turned round against\nits neighbours. Such corners are now read on the part of the wall the face\nlies on. A rim run against its curve from that point also took its split\npoints from the curve's other part; it now takes its own.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T22:34:08-08:00",
          "tree_id": "94e55bd67803ba09ab6b32eb9d701560fccdd69b",
          "url": "https://github.com/Robokan/brepkit/commit/d6f7695cbd70164443432e8722e6b46b6c270fa9"
        },
        "date": 1798871908452,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1094529,
            "range": "± 16749",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1168429,
            "range": "± 43725",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 17389,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 647276,
            "range": "± 8040",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24251600,
            "range": "± 550241",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "e87052b7c640df0cf888543b9eb253621b891d52",
          "message": "fix(math): keep the nearest-point search off a loop's far side\n\nSpanIndex::closest_point ran Gauss-Newton once in each knot span, from the\nspan's middle. On a wall that leaves a line and comes back to it within one\nspan, the middle is the farthest point from that line, where the distance\nstands still, and the search stopped there. The face's corner at that line\nwas then read on the wall's far side, its outline ran across the face, and a\npocket floor's section on it was dropped as off the face. A span whose point\nstands off the one asked for is now searched again from its sub-patches,\nnearest box first, and a step that ends farther away is halved.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T23:24:34-08:00",
          "tree_id": "74c5c40c665298d2902aa33de4ad298363bd125d",
          "url": "https://github.com/Robokan/brepkit/commit/e87052b7c640df0cf888543b9eb253621b891d52"
        },
        "date": 1798874971991,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1311477,
            "range": "± 2616",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1381827,
            "range": "± 20097",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 20144,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 809508,
            "range": "± 2656",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29988582,
            "range": "± 47977",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "7554ee9e43fa77008253e5a929d5c5bccdefaa31",
          "message": "fix(algo): split a pin's rim where it leaves the hollow it fills\n\nA pin fused into the hollow round end of a bar has its rim in the plane of\nthe bar's cap, half of it along the cap's own edge and half off the cap. The\nbar's sides only touch the circle at the two corners between, and the last\ndigits say whether a touch reads as a crossing: the rim was split at both\ncorners, at one or at neither. Split at neither, the whole circle was a\nsection of the cap, which then covered the hollow twice. A circle that runs\nalong a plane face's boundary and lies off the face for the rest is now split\nat the ends of the boundary's own arcs where the crossings found miss one.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T00:30:58-08:00",
          "tree_id": "a9754d3352646123bece3afc276c9bb4ca71a2f5",
          "url": "https://github.com/Robokan/brepkit/commit/7554ee9e43fa77008253e5a929d5c5bccdefaa31"
        },
        "date": 1798878904619,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1042915,
            "range": "± 13055",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1107894,
            "range": "± 15812",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16540,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 645273,
            "range": "± 1392",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 24047209,
            "range": "± 87380",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "d98d69db31f5d1ab1d2fe4d995fb11e0e112f68c",
          "message": "fix(algo): leave a section whole where a round's edge only touches it\n\nA round's edge on a plane face lies in that plane, and a file's fitted edge\nwavers through it by a fraction of a micrometre. The section of the round\nwith another face in the same plane was cut at each such crossing, its\npieces ending off their own curve, and a cut by a rod standing over a\nrounded rim fell back to a mesh. An edge that runs within 1e-3 rad of a\nsection touches it, on a plane face as between two curved ones.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T01:39:17-08:00",
          "tree_id": "94df424fc279dd327cb3dcd553930861682d1359",
          "url": "https://github.com/Robokan/brepkit/commit/d98d69db31f5d1ab1d2fe4d995fb11e0e112f68c"
        },
        "date": 1798883046227,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 960428,
            "range": "± 16670",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1035288,
            "range": "± 19136",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 14697,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 604702,
            "range": "± 12096",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 21701193,
            "range": "± 93570",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "75d4dfd3bb63e22109a84f57d7191b3ecd6decc5",
          "message": "fix(algo): join two halves of a closed spline wall along its rim\n\nTwo pieces of one closed B-spline wall, cut across and fused back, meet on a\nrim whose stored fit can stand a few millionths off the wall. No distance was\never proved for an edge on a closed surface, so the rim never matched the\nsection traced along it, and the fuse fell back to a mesh. The distance is now\nread on two copies of the surface laid end to end. Two closed curves are\nmatched the way round that keeps them together, an edge of a face on the same\nsurface makes no crossings with it, and a section round a face's own closed\nrim is kept whole rather than clipped where rounding puts it outside.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T02:07:30-08:00",
          "tree_id": "f41e9b5e5a1f9aad807adb0ab0991452df4e18a5",
          "url": "https://github.com/Robokan/brepkit/commit/75d4dfd3bb63e22109a84f57d7191b3ecd6decc5"
        },
        "date": 1798884690979,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 808447,
            "range": "± 7369",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 874451,
            "range": "± 98290",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 12625,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 538744,
            "range": "± 12205",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 19195826,
            "range": "± 169216",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "63a3be656adee65f449cd57d191077808913be4a",
          "message": "fix(algo): give a bent wall's bands the wall's own seam\n\nA section that winds a closed B-spline wall cuts it into bands, and each\nband's seam was a straight line between its rims, off the face wherever the\nwall bends: a ball fused over the end of a swelling barrel came back valid\nwith the wrong volume. Both band builders now carry the face's own seam curve\nover. The pieces of a rim are read the way the face walks them: one whose\ncurve ends short of its vertex was read as stored, so the rim did not add up\nto a turn and the fuse fell back to a mesh.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T03:05:40-08:00",
          "tree_id": "0b955ba76f6efa99640ee2909d4f1f3b726ff926",
          "url": "https://github.com/Robokan/brepkit/commit/63a3be656adee65f449cd57d191077808913be4a"
        },
        "date": 1798888264184,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1321927,
            "range": "± 14144",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1404516,
            "range": "± 14217",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 18685,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 865134,
            "range": "± 28368",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 28803558,
            "range": "± 112172",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "a1d522b4f9d22948952d6b3adde705a20fa3f283",
          "message": "fix(algo): keep a ball face's seam to each of its poles\n\nA sphere face opened by a seam to both poles lost the second one to the\ncleanup of edges run out and back, and the face then meshed as the small\ncap its rim cuts off.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T04:18:25-08:00",
          "tree_id": "9c5ef1c9d76f7d6319a6f710f680bc2f61f54265",
          "url": "https://github.com/Robokan/brepkit/commit/a1d522b4f9d22948952d6b3adde705a20fa3f283"
        },
        "date": 1798892597924,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1299981,
            "range": "± 3049",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1379629,
            "range": "± 15507",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19527,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 801815,
            "range": "± 4206",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29618885,
            "range": "± 555313",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "1bdefe183bff17398386305dccc172d2dfd3c3bc",
          "message": "fix(io): read a ball whose rim is in pieces or whose two rims lean\n\nA ball cut by its neighbours has one face whose rim can be in several arcs,\nwith the seam run out and back from any of them, and a ball cut on two sides\ncan have rims on planes that lean toward each other. Both read as the small\ncap past the rim. The rim is now gathered from its pieces, every out-and-back\nrun is left out, and two leaning rims read as the cap one bounds with the\nother as a hole.\n\nA ball less two caps off a common axis has no chart its outlines stay clear\nof, so the boolean found no point on it; one is taken from a spread of points\nover the ball.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T05:54:53-08:00",
          "tree_id": "b2e8e10a97692d6c1dac61df2abcdabcb4ecebfb",
          "url": "https://github.com/Robokan/brepkit/commit/1bdefe183bff17398386305dccc172d2dfd3c3bc"
        },
        "date": 1798898353040,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1036302,
            "range": "± 2413",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1098363,
            "range": "± 7003",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 16150,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 644390,
            "range": "± 2228",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 23626680,
            "range": "± 245285",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "fda3e1b11b89708f191b8a336c6a6e4a00763ec8",
          "message": "fix(algo): match a section to a closed rim within the rim's own tolerance\n\nA fitted rim can stand a little off the walls it bounds, by as much as its\nstored tolerance says. A section traced along the walls was matched to it\nwithin the linear tolerance alone, so a rim with a larger one was missed.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T06:34:28-08:00",
          "tree_id": "824641539f498ad303f3e9c36ea93221d58693ae",
          "url": "https://github.com/Robokan/brepkit/commit/fda3e1b11b89708f191b8a336c6a6e4a00763ec8"
        },
        "date": 1798904263490,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1327072,
            "range": "± 14715",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1403971,
            "range": "± 8816",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19905,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 835356,
            "range": "± 9721",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30313527,
            "range": "± 150600",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "84de18644321fa539d88de234e2edbc82d0af41b",
          "message": "fix(io): read the sheet of a circle turned across its axis\n\nA SURFACE_OF_REVOLUTION whose circle crosses the axis off the circle's own\ncentre sweeps two sheets, one from each side of the axis. The reader swept\nthe whole circle, so a face on one sheet took in both and its solid held the\nwrong volume, or none. It now keeps the piece of the circle on the side the\nface's seam runs, as it already did for an ellipse, also where that piece\nruns across the circle's start.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T07:54:09-08:00",
          "tree_id": "3514e837d2036ffc007aba575f6bea5b8fd21a19",
          "url": "https://github.com/Robokan/brepkit/commit/84de18644321fa539d88de234e2edbc82d0af41b"
        },
        "date": 1798906198162,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1294618,
            "range": "± 5035",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1366869,
            "range": "± 100621",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19453,
            "range": "± 522",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 802216,
            "range": "± 11208",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 29716850,
            "range": "± 376823",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "committer": {
            "email": "eric.d.vaughan@gmail.com",
            "name": "Eric Vaughan",
            "username": "Robokan"
          },
          "distinct": true,
          "id": "cc1e83311aaf0213a7daaebd889f58661378c830",
          "message": "docs(buzzcad): record the tangent-foot march and the open PRs\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-02T08:58:03-08:00",
          "tree_id": "b99c31876d7dea9cad7c88ea122717bc71394560",
          "url": "https://github.com/Robokan/brepkit/commit/cc1e83311aaf0213a7daaebd889f58661378c830"
        },
        "date": 1798911158429,
        "tool": "cargo",
        "benches": [
          {
            "name": "boolean/cut_box_box",
            "value": 1309894,
            "range": "± 20519",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/fuse_box_box",
            "value": 1382886,
            "range": "± 6371",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/intersect_box_box",
            "value": 19807,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/cut_cylinder_through_box",
            "value": 811987,
            "range": "± 4812",
            "unit": "ns/iter"
          },
          {
            "name": "boolean/perforated_cut_36",
            "value": 30561516,
            "range": "± 903153",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}