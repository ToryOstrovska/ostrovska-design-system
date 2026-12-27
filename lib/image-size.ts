import { readFile } from "node:fs/promises";
import path from "node:path";
import { readPreviewFileHead } from "./preview";

export interface ImageSize {
  width: number;
  height: number;
}

/** Розмір із заголовка файлу: PNG, JPEG або WebP. Інший формат — `null`. */
export function parseImageSize(data: Buffer): ImageSize | null {
  if (data.length < 30) return null;

  if (data.readUInt32BE(0) === 0x89504e47) return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };

  if (data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP") {
    const format = data.toString("latin1", 12, 16);
    if (format === "VP8X") return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 };
    if (format === "VP8 ") return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
    if (format === "VP8L") {
      const bits = data.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    return null;
  }

  if (data.readUInt16BE(0) === 0xffd8) {
    let offset = 2;
    while (offset + 9 <= data.length && data[offset] === 0xff) {
      const marker = data[offset + 1];
      // SOF0–SOF15, крім DHT (C4), JPG (C8) і DAC (CC): у них розміри кадру.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
      }
      offset += 2 + data.readUInt16BE(offset + 2);
    }
  }
  return null;
}

/** Якщо розмір не прочитався: екран 16:10, щоб місце під картинку все одно було. */
const fallback: ImageSize = { width: 1600, height: 1000 };

/** Розмір картинки кейсу за її адресою на сайті (`/images/work/…`, `/images/work-en/…`): без нього сторінка стрибала б під час завантаження. */
export async function getImageSize(src: string): Promise<ImageSize> {
  try {
    // Превʼю чернетки: файл лежить у гілці на GitHub, а не на диску.
    const previewHead = await readPreviewFileHead(src);
    if (previewHead) return parseImageSize(previewHead) ?? fallback;
    const name = path.posix.normalize(src).replace(/^\/images\//, "");
    return parseImageSize(await readFile(path.join(process.cwd(), "public/images", name))) ?? fallback;
  } catch {
    return fallback;
  }
}
