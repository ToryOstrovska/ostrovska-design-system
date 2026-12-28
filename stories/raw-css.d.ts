/** Vite віддає файл стилів текстом: з нього stories/placeholder.ts читає кольори токенів. */
declare module "*.css?raw" {
  const css: string;
  export default css;
}
