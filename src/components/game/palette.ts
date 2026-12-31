/*
  Кольори гри «Лисичка-бігунка»: спрайти, небо, хмари, погода, земля. Це ілюстрація, як піксельна лисичка в логотипі,
  тож токенами інтерфейсу вони не стають і поза грою не використовуються. Усі кольори полотна – лише тут.
*/

/** Перешкоди, монетка, сердечко: літера спрайта → колір. */
export const forestColors: Record<string, string> = {
  D: "#7A3D1A",
  R: "#C4372C",
  W: "#FFFFFF",
  S: "#F3E6CC",
  s: "#D9C7A3",
  G: "#3E5A2A",
  g: "#7A9A44",
  T: "#7A3D1A",
  Y: "#F2B632",
  y: "#B9800F",
  w: "#FFF4C9",
};

/** Лисичка, кролик, курочка, вовк, капкан. */
export const critterColors: Record<string, string> = {
  K: "#2B1A12",
  O: "#E8792B",
  M: "#B5531A",
  W: "#FFFFFF",
  E: "#1A1A2E",
  B: "#9C7B5E",
  b: "#6F5440",
  L: "#EADFCB",
  P: "#E89AA0",
  H: "#C8763A",
  h: "#8A4B22",
  C: "#D8322B",
  Y: "#F2B632",
  G: "#7B818C",
  g: "#545A64",
  l: "#C9CDD3",
  y: "#F2C230",
  R: "#C4372C",
};

/** Хмаринки: біла з персиковим, блакитна, рожева; Rain – дощова. W – верх, S – низ. */
export const cloudColors = {
  cloudDay0: { W: "#ffffff", S: "#f6d3b3" },
  cloudDay1: { W: "#dcebf2", S: "#b9d3df" },
  cloudDay2: { W: "#fbe1d8", S: "#eebfae" },
  cloudDayRain: { W: "#9aa9b1", S: "#7c8c95" },
  cloudNight0: { W: "#3b3946", S: "#2f2d39" },
  cloudNight1: { W: "#2f3d47", S: "#26323b" },
  cloudNight2: { W: "#453640", S: "#372b34" },
  cloudNightRain: { W: "#23262d", S: "#1b1d23" },
};

export type Rgb = [number, number, number];

/** Небо змішується з погодою, тому складниками: ясне, дощове, а вдень ще й яскраве сонце. */
export const sky: Record<"day" | "night", { clear: Rgb; rain: Rgb; glare: Rgb }> = {
  day: { clear: [251, 246, 236], rain: [214, 221, 222], glare: [255, 241, 204] },
  night: { clear: [30, 27, 22], rain: [24, 26, 32], glare: [30, 27, 22] },
};

/** Кольори сцени за темою сайту: світла – день, темна – ніч. */
export const scene = {
  day: {
    halo: "#ffd77a",
    orb: "#ffc94d",
    hillsFar: "#f1e6d2",
    hillsNear: "#e6d9bf",
    rain: "#6f8796",
    grass: "#5b6634",
    grassBlade: "#7a8644",
    ground: "#d9c7a3",
    pebble: "#c4b08a",
    text: "#1e1b16",
    textMuted: "#5e574c",
  },
  night: {
    halo: "#d9d4e8",
    orb: "#e9e3d3",
    hillsFar: "#24201a",
    hillsNear: "#2a2620",
    rain: "#8fa3b5",
    grass: "#3a4a22",
    grassBlade: "#4d5d2c",
    ground: "#2a2620",
    pebble: "#3e372d",
    text: "#f6efe2",
    textMuted: "#c9bfae",
  },
};

/** Тінь на місяці, зірки, знак «!» перед вовком, табличка «200 монет». */
export const details = {
  moonShade: "#2b2830",
  star: "#f6efe2",
  warning: "#C4372C",
  banner: "#1e1b16",
  bannerTitle: "#f0894a",
  bannerText: "#f6efe2",
};

/** Написи, що злітають над лисичкою: сердечко, монетки, кролик утік. */
export const popColors = { heart: "#C4372C", coin: "#B9800F", missed: "#8a8172" };

/** Інтро: кольори малюнків за номером, intro-figures.ts. */
export const introFigureColors = {
  stop: ["#1e1b16", "#e8742a", "#fbf6ec", "#ede5d6", "#d9c7a3"],
  torii: ["#e8742a", "#e8742a"],
  truckFox: ["#fbf6ec", "#ede5d6", "#e8742a", "#1e1b16", "#d9c7a3", "#7a3d1a", "#b5531a", "#e8792b", "#1a1a2e", "#ffffff"],
  truckEmpty: ["#fbf6ec", "#ede5d6", "#e8742a", "#1e1b16", "#d9c7a3"],
  umb: ["#fbf6ec", "#e8742a"],
  fox: ["#7a3d1a", "#b5531a", "#e8792b", "#1a1a2e", "#ffffff"],
  umbClosed: { W: "#fbf6ec", O: "#e8742a" },
};

/** Інтро: небо, дорога, світло фар, дощ. Сцена нічна в обох темах. */
export const introScene = {
  sky: "#1e1b16",
  stars: ["#fbf6ec", "#f0894a", "#d9c7a3"],
  road: "#2a2620",
  roadLine: "#4a4338",
  wheelMark: "#1e1b16",
  beam: [255, 244, 201] as Rgb,
  speedLine: "#ede5d6",
  rain: "rgba(201, 191, 174, 0.42)",
};
