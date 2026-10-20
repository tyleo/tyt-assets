// A walnut side table facing +z with three sapphires set in its front apron,
// sized for --voxel-size 0.025. Building each board around the origin and
// moving it into place centers its grain.
const walnut = (axis: Axis, seed: number) => grain(mat.walnut, 0.05, { axis, seed });

const leg = lathe([
  [0.0375, 0],
  [0.03, 0.15],
  [0.045, 0.3],
  [0.03, 0.5],
]).translate([0.2, 0, 0.2]);
const apron = box([-0.2, -0.075, -0.025], [0.2, 0.075, 0.025]).translate([
  0, 0.425, 0.2,
]);
const side = box([-0.025, -0.075, -0.2], [0.025, 0.075, 0.2]).translate([
  0.2, 0.425, 0,
]);
const shelf = box([-0.225, 0.1, -0.225], [0.225, 0.15, 0.225]);
const top = box([-0.275, -0.025, -0.275], [0.275, 0.025, 0.275], {
  round: 0.025,
}).translate([0, 0.525, 0]);
const rim = subtract(
  top.shell(0.025),
  box([-0.25, 0.5, -0.25], [0.25, 0.55, 0.25]),
);
const sapphires = octahedron([-0.125, 0.425, 0.225], 0.075).repeat(
  [0.125, 0, 0],
  [3, 1, 1],
);

export default [
  add("legs", leg.mirror("xz"), walnut("y", 1)),
  add("aprons", apron.mirror("z"), walnut("x", 2)),
  add("sides", side.mirror("x"), walnut("z", 3)),
  add("shelf", shelf, walnut("x", 4)),
  add("top", top, walnut("x", 5)),
  paint("gilt", rim, mat.gold),
  add("sapphires", sapphires, mat.sapphire),
];
