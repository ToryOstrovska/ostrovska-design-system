/**
 * Ставить фокус у поле форми з помилкою й прокручує до нього. Прокручується весь блок поля (`data-field`:
 * підпис, поле, текст помилки), а не лише поле: інакше підпис лишився б під закріпленою шапкою.
 * Відступ від шапки дає `scroll-padding-top`, плавність — `scroll-behavior` (обидва у globals.css).
 */
export function focusField(fieldId: string): boolean {
  const field = document.getElementById(fieldId);
  if (!field) return false;
  // Фокус уже тут (Enter у самому полі): без blur читач екрана промовчав би.
  if (document.activeElement === field) field.blur();
  // focusVisible: контур видно й на галочці чи чипі після кліку мишею. У типах TypeScript його ще немає;
  // браузер, який його не знає, просто пропустить.
  field.focus({ preventScroll: true, focusVisible: true } as FocusOptions);
  (field.closest("[data-field]") ?? field).scrollIntoView({ block: "nearest" });
  return true;
}
