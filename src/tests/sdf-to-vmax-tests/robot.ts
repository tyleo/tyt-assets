const yellow = material({ baseColor: "#D49A1C", roughness: 0.6 });
const seam = material({ baseColor: "#86600F", roughness: 0.6 });
const cream = material({ baseColor: "#D3C79E", roughness: 0.6 });
const joint = material({ baseColor: "#3C3D41", roughness: 0.45, metallic: 0.35 });
const black = material({ baseColor: "#141519", roughness: 0.15, metallic: 0.5 });
const glint = material({ baseColor: "#9AA1AA", roughness: 0.15, metallic: 0.5 });
const eye = material({ baseColor: "#2EB2FF", emissiveColor: "#2EB2FF", emissiveStrength: 1.5 });
const eyeCore = material({ baseColor: "#C4F6FF", emissiveColor: "#C4F6FF", emissiveStrength: 1.5 });
const pack = material({ baseColor: "#2B2D31", roughness: 0.6 });
const bolt = material({ baseColor: "#50545A", roughness: 0.6 });

const armor = (seed: number) => noise(shades(yellow, { count: 3, spread: 0.025 }), { scale: 0.05, seed });
const plate = (seed: number) => noise(shades(cream, { count: 3, spread: 0.025 }), { scale: 0.05, seed });

const flip = (s: number, points: Vec2[]): Vec2[] => points.map(([x, y]) => [s * x, y]);
const slab = (axis: Axis, from: number, to: number) => {
  const big = 2;
  if (axis === "x") return box([from, -big, -big], [to, big, big]);
  if (axis === "y") return box([-big, from, -big], [big, to, big]);
  return box([-big, -big, from], [big, big, to]);
};
const rounded = (profile: Shape2d, axis: Axis, from: number, to: number, r: number) =>
  extrude(profile.offset(-r), { axis, from: from + r, to: to - r }).offset(r);

const leg = (side: string, s: number) => {
  const x = s * 0.125;
  const foot = rounded(
    polygon([[0, -0.13], [0, 0.22], [0.045, 0.235], [0.09, 0.19], [0.125, 0.09], [0.145, -0.05], [0.125, -0.13]]),
    "x", x - 0.105, x + 0.105, 0.015,
  );
  const shin = smoothIntersect(
    0.03,
    extrude(polygon([[x - 0.105, 0.15], [x + 0.105, 0.15], [x + 0.085, 0.48], [x - 0.085, 0.48]]), { axis: "z", from: -0.3, to: 0.3 }),
    extrude(polygon([[0.15, -0.105], [0.15, 0.13], [0.48, 0.095], [0.48, -0.085]]), { axis: "x", from: x - 0.3, to: x + 0.3 }),
  );
  const disc = cylinder([x + s * 0.09, 0.26, 0], [x + s * 0.12, 0.26, 0], 0.052, { round: 0.012 });
  return part(`leg.${side}`, { pivot: [x, 0.63, 0], rotation: [["y", 6 * s]] }, [
    add("thigh", box([x - 0.075, 0.47, -0.065], [x + 0.075, 0.62, 0.06], { round: 0.02 }), plate(10 + s)),
    add("knee joint", cylinder([x - 0.07, 0.475, -0.01], [x + 0.07, 0.475, -0.01], 0.05), joint),
    add("ankle", cylinder([x - 0.075, 0.15, -0.015], [x + 0.075, 0.15, -0.015], 0.05), joint),
    add("shin", shin, armor(20 + s)),
    paint("shin seam", intersect(shin, slab("y", 0.33, 0.335)), seam),
    add("knee pad", box([x - 0.085, 0.4, 0.03], [x + 0.085, 0.52, 0.125], { round: 0.03 }), armor(30 + s)),
    add("ankle disc", disc, armor(40 + s)),
    carve("ankle socket", cylinder([x + s * 0.105, 0.26, 0], [x + s * 0.13, 0.26, 0], 0.027)),
    add("ankle pin", cylinder([x + s * 0.1, 0.26, 0], [x + s * 0.111, 0.26, 0], 0.027), joint),
    add("boot", foot, armor(50 + s)),
    add("toe cap", box([x - 0.075, 0.06, 0.04], [x + 0.075, 0.135, 0.19], { round: 0.022 }), plate(60 + s)),
    paint("sole seam", intersect(foot, slab("y", 0.03, 0.035)), seam),
  ]);
};

const forearm = (side: string, s: number) => {
  const x = s * 0.275;
  const shape = smoothIntersect(
    0.03,
    extrude(polygon(flip(s, [[0.21, 0.745], [0.34, 0.745], [0.36, 0.575], [0.19, 0.575]])), { axis: "z", from: -0.3, to: 0.3 }),
    extrude(polygon([[0.745, -0.07], [0.745, 0.07], [0.575, 0.09], [0.575, -0.09]]), { axis: "x", from: x - 0.3, to: x + 0.3 }),
  );
  const fingers = [0.24, 0.27, 0.3].map((at) => box([s * at, 0.455, 0.052], [s * (at + 0.01), 0.515, 0.07]));
  return part(`forearm.${side}`, { pivot: [x, 0.755, 0], rotation: [["x", -12]] }, [
    add("elbow", cylinder([x - 0.04, 0.755, 0], [x + 0.04, 0.755, 0], 0.044), joint),
    add("forearm", shape, armor(70 + s)),
    paint("cuff seam", intersect(shape, slab("y", 0.665, 0.67)), seam),
    add("wrist", box([x - 0.04, 0.53, -0.04], [x + 0.04, 0.58, 0.04]), joint),
    add("fist", box([x - 0.055, 0.45, -0.05], [x + 0.055, 0.545, 0.065], { round: 0.022 }), plate(80 + s)),
    carve("finger gaps", union(...fingers)),
    carve("knuckle line", box([x - 0.06, 0.515, 0.055], [x + 0.06, 0.525, 0.07])),
    add("thumb", box([s * 0.2, 0.495, 0.015], [s * 0.232, 0.54, 0.07], { round: 0.01 }), plate(90 + s)),
  ]);
};

const arm = (side: string, s: number) => {
  const pauldron = rounded(
    polygon(flip(s, [[0.155, 0.85], [0.33, 0.85], [0.35, 0.905], [0.335, 0.97], [0.275, 1.015], [0.155, 1.015]])),
    "z", -0.11, 0.11, 0.015,
  );
  const cap = rounded(
    polygon(flip(s, [[0.17, 0.95], [0.3, 0.95], [0.27, 1.03], [0.17, 1.03]])),
    "z", -0.085, 0.085, 0.015,
  );
  return part(`arm.${side}`, { pivot: [s * 0.2, 0.93, 0], rotation: [["z", 9 * s]] }, [
    add("upper arm", box([s * 0.235, 0.76, -0.045], [s * 0.315, 0.87, 0.045], { round: 0.015 }), plate(100 + s)),
    add("pauldron", pauldron, armor(110 + s)),
    add("pauldron cap", cap, armor(120 + s)),
    paint("pauldron seam", intersect(pauldron, slab("y", 0.9, 0.905)), seam),
    forearm(side, s),
  ]);
};

const headBase: Vec3 = [0, 0.985, 0];
const big = (shape: Shape3d) => shape.scale(1.35, headBase);

const helmetShape = ellipsoid([0, 1.145, -0.005], [0.175, 0.165, 0.17]);
const faceOpening = extrude(
  polygon([[-0.14, 0.97], [0.14, 0.97], [0.14, 1.125], [0.1, 1.14], [0.035, 1.12], [0, 1.108], [-0.035, 1.12], [-0.1, 1.14], [-0.14, 1.125]]),
  { axis: "z", from: 0.035, to: 0.4 },
);
const visorShape = intersect(ellipsoid([0, 1.08, 0.02], [0.16, 0.115, 0.13]), halfSpace("+y", 0.975));
const eyeOutline: Vec2[] = [[0.025, 1.058], [0.092, 1.058], [0.104, 1.072], [0.104, 1.112], [0.092, 1.124], [0.036, 1.102], [0.025, 1.088]];
const eyeCoreOutline: Vec2[] = [[0.046, 1.07], [0.08, 1.07], [0.086, 1.084], [0.077, 1.1], [0.05, 1.09]];
const eyes = (outline: Vec2[]) =>
  intersect(
    union(...[1, -1].map((s) => extrude(polygon(flip(s, outline)), { axis: "z", from: 0, to: 0.3 }))),
    visorShape,
  );
const mouthPlate = intersect(
  rounded(polygon([[-0.105, 1.05], [0.105, 1.05], [0.105, 1.03], [0.035, 0.985], [-0.035, 0.985], [-0.105, 1.03]]), "z", -0.05, 0.3, 0.008),
  ellipsoid([0, 1.075, 0.025], [0.15, 0.125, 0.142]),
);
const ear = cylinder([0.13, 1.115, -0.015], [0.205, 1.115, -0.015], 0.08, { round: 0.02 });

const head = part("head", { pivot: [0, 1.0, 0] }, [
  add("neck", cylinder([0, 0.95, 0], [0, 1.03, 0], 0.05), joint),
  add("helmet", big(subtract(helmetShape, faceOpening)), armor(130)),
  add("crest", big(intersect(helmetShape.offset(0.012), box([-0.022, 1.2, -0.12], [0.022, 1.4, 0.15]))), armor(131)),
  paint("crest seams", big(intersect(helmetShape.offset(0.02), box([-0.026, 1.19, -0.13], [0.026, 1.4, 0.16]), subtract(slab("x", -0.026, 0.026), slab("x", -0.022, 0.022)))), seam),
  add("visor", big(visorShape), black),
  add("eyes", big(eyes(eyeOutline)), eye),
  add("eye cores", big(eyes(eyeCoreOutline)), eyeCore),
  add("mouth plate", big(mouthPlate), plate(132)),
  add("ears", big(ear.mirror("x")), armor(133)),
  carve("ear sockets", big(cylinder([0.19, 1.115, -0.015], [0.23, 1.115, -0.015], 0.045).mirror("x"))),
  add("ear cores", big(cylinder([0.185, 1.115, -0.015], [0.193, 1.115, -0.015], 0.045).mirror("x")), black),
  add("antenna base", big(cylinder([0, 1.28, 0], [0, 1.325, 0], 0.035, { round: 0.008 })), armor(134)),
  add("antenna", big(cylinder([0, 1.3, 0], [-0.03, 1.44, 0.02], 0.024, { round: 0.008 })), armor(135)),
]);

const chestShape = smoothUnion(
  0.04,
  box([-0.17, 0.75, -0.11], [0.17, 0.99, 0.08], { round: 0.06 }),
  ellipsoid([0, 0.865, 0.035], [0.15, 0.11, 0.09]),
);

const body = part("body", { pivot: [0, 0.63, 0] }, [
  add("waist", box([-0.15, 0.58, -0.08], [0.15, 0.68, 0.08], { round: 0.02 }), joint),
  add("abdomen", box([-0.115, 0.66, -0.075], [0.115, 0.78, 0.07], { round: 0.02 }), joint),
  add("chest", chestShape, armor(140)),
  paint("chest seam", intersect(chestShape, slab("y", 0.79, 0.795), slab("z", -0.05, 0.3)), seam),
  add("collar", torus([0, 0.985, 0], 0.075, 0.022), armor(141)),
  add("ring", torus([0, 0.865, 0.11], 0.068, 0.02, { axis: "z" }), armor(142)),
  carve("socket", sphere([0, 0.865, 0.135], 0.058)),
  add("core", sphere([0, 0.865, 0.1], 0.058), black),
  add("core glint", intersect(sphere([0, 0.865, 0.1], 0.059), sphere([-0.022, 0.89, 0.15], 0.012)), glint),
  add("crotch plate", rounded(polygon([[-0.12, 0.715], [0.12, 0.715], [0.12, 0.655], [0.035, 0.575], [-0.035, 0.575], [-0.12, 0.655]]), "z", 0.02, 0.11, 0.012), armor(143)),
  add("buckle", box([-0.045, 0.625, 0.09], [0.045, 0.705, 0.125], { round: 0.012 }), armor(144)),
  carve("buckle slot", box([-0.02, 0.685, 0.11], [0.02, 0.695, 0.13])),
  add("hip plates", box([0.12, 0.6, -0.075], [0.205, 0.715, 0.085], { round: 0.022 }).mirror("x"), armor(145)),
  add("back plate", box([-0.12, 0.6, -0.11], [0.12, 0.7, -0.04], { round: 0.02 }), armor(146)),
  add("backpack", box([-0.15, 0.72, -0.25], [0.15, 1.05, -0.09], { round: 0.035 }), pack),
  carve("pack panel", boxFrame([-0.1, 0.8, -0.26], [0.1, 0.97, -0.24], 0.01)),
  add("bolts", cylinder([0.115, 0.765, -0.255], [0.115, 0.765, -0.245], 0.011).mirror("x").repeat([0, 0.24, 0], [1, 2, 1]), bolt),
  head,
  arm("L", 1),
  arm("R", -1),
]);

export default [body, leg("L", 1), leg("R", -1)];
