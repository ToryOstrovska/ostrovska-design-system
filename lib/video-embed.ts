/**
 * Посилання Vimeo або Loom → адреса плеєра. Інші сервіси не підтримуємо: в `<iframe>` іде лише адреса,
 * складена тут, а не та, що введена в Keystatic.
 */
const vimeo = /^https:\/\/(?:www\.)?(?:vimeo\.com|player\.vimeo\.com\/video)\/(\d+)(?:\/([\da-f]+))?\/?(?:[?#].*)?$/;
const loom = /^https:\/\/(?:www\.)?loom\.com\/(?:share|embed)\/([\da-f]{32})(?:[?#].*)?$/;

/** Перевірка поля в Keystatic: порожньо, Vimeo або Loom. */
export const videoUrlPattern = new RegExp(`^$|${vimeo.source}|${loom.source}`);

export interface VideoEmbed {
  service: "Vimeo" | "Loom";
  src: string;
}

export function parseVideoUrl(url: string | null | undefined): VideoEmbed | null {
  if (!url) return null;

  const vimeoMatch = url.match(vimeo);
  if (vimeoMatch) {
    // dnt: Vimeo не стежить за глядачем. h — ключ відео з доступом за посиланням.
    const params = new URLSearchParams({ autoplay: "1", muted: "1", dnt: "1" });
    const hash = vimeoMatch[2] ?? new URL(url).searchParams.get("h");
    if (hash) params.set("h", hash);
    return { service: "Vimeo", src: `https://player.vimeo.com/video/${vimeoMatch[1]}?${params}` };
  }

  const loomMatch = url.match(loom);
  if (loomMatch) return { service: "Loom", src: `https://www.loom.com/embed/${loomMatch[1]}?autoplay=1&muted=1` };

  return null;
}
