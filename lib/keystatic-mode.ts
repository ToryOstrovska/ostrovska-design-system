/**
 * Де адмінка зберігає зміни. На живому сайті — GitHub: вхід через GitHub, збереження — коміт у репозиторій.
 * У `npm run dev` — файли на цьому компʼютері, а з NEXT_PUBLIC_KEYSTATIC_GITHUB=1 — теж GitHub.
 * Змінну й NODE_ENV Next вписує в код під час збірки, тож сервер і браузер завжди в одному режимі.
 */
export const isGitHubMode =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";
