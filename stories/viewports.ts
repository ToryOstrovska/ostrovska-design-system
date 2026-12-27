/** Ширини макета для історій сторінок: ті самі назви в тулбарі (Viewport). */
export const viewports = {
  w375: { name: "375 · телефон", styles: { width: "375px", height: "844px" } },
  w768: { name: "768 · планшет", styles: { width: "768px", height: "1024px" } },
  w1024: { name: "1024 · ноутбук", styles: { width: "1024px", height: "768px" } },
  w1440: { name: "1440 · компʼютер", styles: { width: "1440px", height: "900px" } },
};

/** Тему й ширину історії задано, тож вигляд завжди той самий, що в макеті. */
export const at = (viewport: keyof typeof viewports, theme: "light" | "dark") => ({
  theme,
  viewport: { value: viewport, isRotated: false },
});
