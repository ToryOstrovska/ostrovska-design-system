import { cloudColors, critterColors, forestColors } from "./palette";

/**
 * Піксельні спрайти гри: рядок – ряд пікселів, літера – колір із палітри (palette.ts), крапка – порожньо.
 * У грі піксель спрайта – 2 одиниці сцени (вовк, кролик, лисичка, капкан, перешкоди, курочка, монетка, сердечко).
 */
const forest = {
  mush: [
    "...DDDD...",
    ".DDRRRRDD.",
    "DRRWRRRWRD",
    "DRRRRRRRRD",
    "DRWRRRWRRD",
    ".DDDDDDDD.",
    "...DSSD...",
    "...DSsD...",
    "..DSSSsD..",
    "..DDDDDD..",
  ],
  coinA: [
    "..yyy..",
    ".yYYYy.",
    "yYwYYYy",
    "yYwYYYy",
    "yYYYYYy",
    ".yYYYy.",
    "..yyy..",
  ],
  coinB: [
    "...y...",
    "..yYy..",
    "..ywy..",
    "..ywy..",
    "..yYy..",
    "..yYy..",
    "...y...",
  ],
  heart: [
    ".RR.RR.",
    "RRRRRRR",
    "RRRRRRR",
    ".RRRRR.",
    "..RRR..",
    "...R...",
  ],
  heartE: [
    ".DD.DD.",
    "D..D..D",
    "D.....D",
    ".D...D.",
    "..D.D..",
    "...D...",
  ],
  fir: [
    ".....G.....",
    "....GGG....",
    "...GGgGG...",
    "....GGG....",
    "...GGGGG...",
    "..GGgGGGG..",
    "...GGGGG...",
    "..GGGGgGG..",
    ".GGGGGGGGG.",
    "..GGGGGGG..",
    ".GGGgGGGGG.",
    "GGGGGGGgGGG",
    ".GGGGGGGGG.",
    "....TTT....",
    "....TTT....",
    "....TTT....",
  ],
};

const critters = {
  foxA: [
    "..............K..K....",
    ".............KOKKOK...",
    ".............KOOOOOK..",
    "............KOOOOOOOK.",
    "............KOOEOOOOOK",
    "..KK........KWOOOOOKKK",
    ".KWWK......KWWWOOK....",
    ".KOWK.KKKKKOWWWWK.....",
    "KOOOKKOOOOOOOWWWK.....",
    ".KOOOOOOOOOOOOOOK.....",
    "..KKOOOOOOOOOOOOK.....",
    "....KMOOOOOOOOOMK.....",
    "....KMMKKKKKKKMMK.....",
    "...KMK......KMK.......",
    "..KK..........KK......",
  ],
  foxB: [
    "..............K..K....",
    ".............KOKKOK...",
    ".............KOOOOOK..",
    "............KOOOOOOOK.",
    "............KOOEOOOOOK",
    "..KK........KWOOOOOKKK",
    ".KWWK......KWWWOOK....",
    ".KOWK.KKKKKOWWWWK.....",
    "KOOOKKOOOOOOOWWWK.....",
    ".KOOOOOOOOOOOOOOK.....",
    "..KKOOOOOOOOOOOOK.....",
    "....KMOOOOOOOOOMK.....",
    "....KMMKKKKKKKMMK.....",
    "......KMK.KMK.........",
    "......KK...KK.........",
  ],
  foxJ: [
    "..............K..K....",
    ".............KOKKOK...",
    ".............KOOOOOK..",
    "............KOOOOOOOK.",
    "............KOOEOOOOOK",
    "..KK........KWOOOOOKKK",
    ".KWWK......KWWWOOK....",
    ".KOWK.KKKKKOWWWWK.....",
    "KOOOKKOOOOOOOWWWK.....",
    ".KOOOOOOOOOOOOOOK.....",
    "..KKOOOOOOOOOOOOK.....",
    "....KMOOOOOOOOOMK.....",
    "....KMMMMMMMMMMMK.....",
    "...KKK........KKK.....",
    "......................",
  ],
  rabA: [
    "..........K.K...",
    ".........KBKBK..",
    ".........KBKBK..",
    ".........KBBBK..",
    "........KBBBBBK.",
    "........KBBEBBBK",
    "..KK...KBBBBBPK.",
    ".KWWK.KBBBBBBK..",
    ".KWWKKBBBBBBBK..",
    "..KKBBBBBBBLLK..",
    "...KBBBBBBLLK...",
    "....KbBBBBBK....",
    "....KbK..KbbK...",
    "...KKK...KKKK...",
  ],
  rabB: [
    "..........K.K...",
    ".........KBKBK..",
    ".........KBKBK..",
    ".........KBBBK..",
    "........KBBBBBK.",
    "........KBBEBBBK",
    "..KK...KBBBBBPK.",
    ".KWWK.KBBBBBBK..",
    ".KWWKKBBBBBBBK..",
    "..KKBBBBBBBLLK..",
    "...KBBBBBBLLK...",
    "....KbBBBBBK....",
    "...KbK....KbK...",
    "..KK.......KK...",
  ],
  hen: [
    "...CC.........",
    "..KCCK........",
    ".KHHHHK.......",
    "YKHEHHK.......",
    "YYKHHHK....K..",
    ".CKHHHK...KhK.",
    ".CKHHHHKKKhhK.",
    "..KHHHHHHhhhK.",
    "..KHHhHHHHhK..",
    "...KHHHHhHHK..",
    "....KHHHHHK...",
    ".....KKKKK....",
    "......Y..Y....",
    ".....YY.YY....",
  ],
  wolfA: [
    "....K..K..................",
    "...KGKKGK.................",
    "...KGGGGK.................",
    "..KGyGGGGK................",
    "KKGGGGGGGGK...............",
    "KGllGGGGGGGK..............",
    ".KKllgGGGGGGKKKKKKKKK.....",
    "...KllGGGGGGGGGGGGGGGK....",
    "....KlGGGGGGGGGGGGGGGGKK..",
    "....KllGGGGGGGGGGGGGGGGGK.",
    ".....KllGGGGGGGGGGGGGKKGGK",
    "......KgGGGGGGGGGGGGgK.KK.",
    "......KgGK.KKKKKKgGGK.....",
    ".....KgGK.........KgGK....",
    "....KKK............KKK....",
  ],
  wolfB: [
    "....K..K..................",
    "...KGKKGK.................",
    "...KGGGGK.................",
    "..KGyGGGGK................",
    "KKGGGGGGGGK...............",
    "KGllGGGGGGGK..............",
    ".KKllgGGGGGGKKKKKKKKK.....",
    "...KllGGGGGGGGGGGGGGGK....",
    "....KlGGGGGGGGGGGGGGGGKK..",
    "....KllGGGGGGGGGGGGGGGGGK.",
    ".....KllGGGGGGGGGGGGGKKGGK",
    "......KgGGGGGGGGGGGGgK.KK.",
    "......KgGK.KKKKKKgGGK.....",
    ".......KgGK......KgGK.....",
    "........KKK.....KKK.......",
  ],
  trap: [
    "..K...K....K...K..",
    ".KWK.KWK..KWK.KWK.",
    "KWWWKWWWKKWWWKWWWK",
    "KlllllllKKlllllllK",
    "KGGGGGKRRRRKGGGGGK",
    ".KgGGGGGGGGGGGGgK.",
    "..KKKKKKKKKKKKKK..",
  ],
  trapShut: [
    "......KKKKKK......",
    "....KKllllllKK....",
    "...KlGGGGGGGGGK...",
    "..KlGKGKGGKGKGGK..",
    "..KKWKWKWKWKWKWK..",
    "..KWKWKWKWKWKWKK..",
    "..KGKGGKGGKGGKGK..",
    "..KgGGGGGGGGGGgK..",
    "...KKggggggggKK...",
    "....KKKKKKKKKK....",
  ],
};

const cloud = [
  "..........WWWWW...........",
  ".......WWWWWWWWWW.........",
  "......WWWWWWWWWWWW.WWW....",
  "..WWWWWWWWWWWWWWWWWWWWWW..",
  ".WWWWWWWWWWWWWWWWWWWWWWWW.",
  "WWWWWWWWWWWWWWWWWWWWWWWWWW",
  "WWWWWWWWWWWWWWWWWWWWWWWWWW",
  ".SSSSSSSSSSSSSSSSSSSSSSSS.",
  "...SSSSSSSS..SSSSSSSSS....",
];

export type SpriteName = keyof typeof forest | keyof typeof critters;
export type CloudName = keyof typeof cloudColors;

export interface Sprite {
  rows: string[];
  colors: Record<string, string>;
}

const withColors = <Name extends string>(sprites: Record<Name, string[]>, colors: Record<string, string>) =>
  Object.fromEntries(Object.entries<string[]>(sprites).map(([name, rows]) => [name, { rows, colors }])) as Record<Name, Sprite>;

export const sprites: Record<SpriteName, Sprite> = { ...withColors(forest, forestColors), ...withColors(critters, critterColors) };

const cloudSprite = (colors: Record<string, string>): Sprite => ({ rows: cloud, colors });
const clouds = Object.fromEntries(Object.entries(cloudColors).map(([name, colors]) => [name, cloudSprite(colors)])) as Record<CloudName, Sprite>;

/** Розмір спрайта в його власних пікселях. */
export const spriteSize = (name: SpriteName) => ({ w: sprites[name].rows[0].length, h: sprites[name].rows.length });

function paint({ rows, colors }: Sprite) {
  const canvas = document.createElement("canvas");
  canvas.width = rows[0].length;
  canvas.height = rows.length;
  const ctx = canvas.getContext("2d")!;
  rows.forEach((row, y) =>
    [...row].forEach((letter, x) => {
      if (!colors[letter]) return;
      ctx.fillStyle = colors[letter];
      ctx.fillRect(x, y, 1, 1);
    }),
  );
  return canvas;
}

export type SpriteImages = Record<SpriteName | CloudName, HTMLCanvasElement>;

/** Кожен спрайт – готова картинка: у кадрі її лише копіюють на полотно. Лише в браузері. */
export const paintSprites = () =>
  Object.fromEntries(Object.entries({ ...sprites, ...clouds }).map(([name, sprite]) => [name, paint(sprite)])) as SpriteImages;
