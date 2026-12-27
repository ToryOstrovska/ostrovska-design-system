/** Вигляд перемикача мов: `row` — коди в рядок, `menu` — кнопка з меню повних назв. Обидва — у Storybook, Components → LanguageSwitch. */
export type LanguageSwitchVariant = "row" | "menu";

/**
 * Перемикач мов у шапці й мобільному меню. `null` — схований: доки перекладів немає.
 * Щоб показати на всьому сайті, постав тут вибраний вигляд: `"row"` або `"menu"`.
 */
export const languageSwitch: LanguageSwitchVariant | null = null;
