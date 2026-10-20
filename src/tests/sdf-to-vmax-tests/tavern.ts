import lanternSteps from "./lantern.ts";

const pine = (axis: Axis, seed: number) => grain(mat.pine, 0.02, { axis, seed });
const walnut = (axis: Axis, seed: number) => grain(mat.walnut, 0.02, { axis, seed });

const floor = part("floor", {}, [
  add("planks", box([-1.2, 0, -1.2], [1.2, 0.04, 1.2]), bands(shades(mat.oak, { count: 3 }), 0.12, { axis: "x" })),
]);

const walls = part("walls", {}, [
  add("back wall", box([-1.2, 0.04, -1.2], [1.2, 1.4, -1.1]), cells(shades(mat.stone), 0.16, { seed: 7, border: { material: mat.dirt, width: 0.01 } })),
  add("left wall", box([-1.2, 0.04, -1.1], [-1.1, 1.4, 1.2]), cells(shades(mat.stone), 0.16, { seed: 8, border: { material: mat.dirt, width: 0.01 } })),
  carve("window", extrude(arch([-0.25, 0.7], [0.25, 1.2]), { from: -1.2, to: -1.1 })),
]);

const table = part("table", { offset: [0.1, 0.04, -0.35] }, [
  add("legs", box([0.37, 0, 0.22], [0.42, 0.72, 0.27]).mirror("xz"), walnut("y", 1)),
  add("top", box([-0.45, 0.72, -0.3], [0.45, 0.76, 0.3]), walnut("x", 2)),
]);

const chairSteps = (degrees: number, seed: number) => {
  const turn = (shape: Shape3d) => shape.rotate("y", degrees);
  return [
    add("legs", turn(box([0.15, 0, 0.15], [0.19, 0.44, 0.19]).mirror("xz")), pine("y", seed)),
    add("seat", turn(box([-0.2, 0.44, -0.2], [0.2, 0.48, 0.2])), pine("x", seed + 1)),
    add("back", turn(box([-0.2, 0.48, -0.2], [0.2, 0.95, -0.16])), pine("y", seed + 2)),
    carve("back slots", turn(box([-0.14, 0.58, -0.21], [-0.06, 0.88, -0.15]).repeat([0.1, 0, 0], [3, 1, 1]))),
  ];
};
const chairLeft = part("chair.left", { offset: [-0.45, 0.04, -0.35] }, chairSteps(90, 10));
const chairFront = part("chair.front", { offset: [0.1, 0.04, 0.25] }, chairSteps(180, 20));

const hoops = bands([mat.iron, mat.oak], 0.05, { axis: "y" });
const barrel = part("barrel", {}, [
  add("staves", lathe([[0.17, 0], [0.21, 0.25], [0.17, 0.5]]), grain(mat.oak, 0.03, { axis: "y", warp: 0.015, seed: 4 })),
  paint("hoops", intersect(lathe([[0.17, 0], [0.21, 0.25], [0.17, 0.5]]).shell(0.01), union(halfSpace("-y", 0.05), halfSpace("+y", 0.45), box([-0.3, 0.2, -0.3], [0.3, 0.25, 0.3]))), mat.iron),
  carve("top hollow", cylinder([0, 0.48, 0], [0, 0.5, 0], 0.15)),
]);
const barrels = [
  part("barrel.1", { offset: [-0.87, 0.04, -0.87] }, [barrel]),
  part("barrel.2", { offset: [-0.44, 0.04, -0.88] }, [barrel]),
  part("barrel.3", { offset: [-0.87, 0.04, -0.44] }, [barrel]),
];

const hinge: Vec3 = [0, 0.32, -0.16];
const strapSkin = (shape: Shape3d) => subtract(shape, box([-0.24, 0.01, -0.15], [0.24, 0.33, 0.15]));
const chest = part("chest", { offset: [0.65, 0.04, 0.65] }, [
  add("body", box([-0.25, 0, -0.16], [0.25, 0.32, 0.16]), walnut("x", 30)),
  carve("inside", box([-0.22, 0.03, -0.13], [0.22, 0.33, 0.13])),
  add("coins", box([-0.22, 0.03, -0.13], [0.22, 0.24, 0.13]), speckle(mat.gold, [shades(mat.gold, { count: 3, spread: 0.1 })[2]], 0.01, { density: 0.3, seed: 5 })),
  paint("straps", strapSkin(box([-0.19, -0.01, -0.17], [-0.15, 0.33, 0.17]).mirror("x")), mat.iron),
  paint("corners", strapSkin(boxFrame([-0.25, 0, -0.16], [0.25, 0.32, 0.16], 0.02)), mat.iron),
  part("lid", { pivot: hinge, rotation: [["x", -70]] }, [
    add("lid", box([-0.25, 0.32, -0.16], [0.25, 0.4, 0.16]), walnut("x", 31)),
    paint("lid straps", box([-0.19, 0.31, -0.17], [-0.15, 0.41, 0.17]).mirror("x"), mat.iron),
  ]),
]);

const lantern = part("lantern", { offset: [0.3, 0.8, -0.4] }, lanternSteps);

export default [floor, walls, table, chairLeft, chairFront, ...barrels, chest, lantern];
