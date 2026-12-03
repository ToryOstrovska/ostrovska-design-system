import { pageContainer, pageGutters } from "./layout";

/**
 * Футер сторінки. Поки лише рядок авторства з docs/homepage.md;
 * піксельний край з лисичкою й посилання — далі.
 */
export function Footer() {
  return (
    <footer id="footer" className={`py-8 ${pageGutters}`}>
      <p className={`${pageContainer} text-small text-ink-muted`}>
        © 2026 Вікторія Островська · Стікери: Tosha · nomotakitoga.straw.page
      </p>
    </footer>
  );
}
