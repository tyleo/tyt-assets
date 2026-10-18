const v = 0.01;

const glass = material({ baseColor: "#F4E2B8", roughness: 0.05, transmission: 0.8, ior: 1.45 });
const iron = shades(mat.iron, { count: 3, spread: 0.07 });
const wax = material({ baseColor: "#F2E6CF", roughness: 0.7 });
const wick = material({ baseColor: "#1A1410" });
const flameCore = material({ baseColor: "#FFE9A0", emissiveColor: "#FFE9A0", emissiveStrength: 2 });
const flameOuter = material({ baseColor: "#FF8A1E", emissiveColor: "#FF8A1E", emissiveStrength: 1 });

const half = 0.08;
const baseTop = 0.03;
const capBottom = 0.26;

export default [
  add("base", box([-0.1, 0, -0.1], [0.1, baseTop, 0.1], { round: v }), noise(iron, { scale: 0.05, seed: 1 })),
  add("glass", box([-half + v, baseTop, -half + v], [half - v, capBottom, half - v]), glass),
  carve("hollow", box([-half + 2 * v, baseTop, -half + 2 * v], [half - 2 * v, capBottom, half - 2 * v])),
  add("frame", boxFrame([-half, baseTop, -half], [half, capBottom, half], 2 * v), iron[1]),
  add("mid bars", box([-v, baseTop, -half], [v, capBottom, -half + 2 * v]).repeatPolar("y", 4), iron[0]),
  add("cap", pyramid([0, capBottom, 0], 0.22, 0.09), noise(iron, { scale: 0.05, seed: 2 })),
  add("ring", torus([0, 0.37, 0], 0.035, 0.008, { axis: "z" }), iron[2]),
  add("candle", cylinder([0, baseTop, 0], [0, 0.13, 0], 0.03), wax),
  add("wick", box([0, 0.13, 0], [v, 0.145, v]), wick),
  add("flame", extrude(vesica([0.005, 0.145], [0.005, 0.205], 0.03), { from: -0.01, to: 0.02 }), gradient([flameCore, flameOuter], { axis: "y", from: 0.16, to: 0.195 })),
];
