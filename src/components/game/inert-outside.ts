/** Робить `inert` усе на сторінці, крім `element`: ні фокусу, ні клавіатури, ні кліків. Повертає функцію, що це знімає. */
export function inertOutside(element: Element | null) {
  const outside: Element[] = [];
  for (let node = element; node && node !== document.body; node = node.parentElement) {
    for (const sibling of node.parentElement?.children ?? []) {
      if (sibling !== node && !sibling.matches("[inert], script, next-route-announcer")) outside.push(sibling);
    }
  }
  for (const item of outside) item.setAttribute("inert", "");
  return () => outside.forEach((item) => item.removeAttribute("inert"));
}
