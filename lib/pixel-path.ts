/**
 * Піксельна графіка одним контуром: рядки, де «#» — піксель, → атрибут `d` для одного `<path>`.
 * Обводиться лише зовнішня межа: спільних країв між сусідніми пікселями немає взагалі,
 * тож на дробовому DPR (2.625 тощо) між ними не буває світлих ліній.
 */
export function pixelPath(rows: string[], cell = 1, offsetX = 0, offsetY = 0) {
  const filled = (x: number, y: number) => rows[y]?.[x] === "#";
  // Межі за годинниковою стрілкою: початок → кінці. Межу між двома пікселями пропускаємо.
  const edges = new Map<string, [number, number][]>();
  const add = (x1: number, y1: number, x2: number, y2: number) => {
    const key = `${x1},${y1}`;
    edges.set(key, [...(edges.get(key) ?? []), [x2, y2]]);
  };
  rows.forEach((row, y) =>
    [...row].forEach((_, x) => {
      if (!filled(x, y)) return;
      if (!filled(x, y - 1)) add(x, y, x + 1, y);
      if (!filled(x + 1, y)) add(x + 1, y, x + 1, y + 1);
      if (!filled(x, y + 1)) add(x + 1, y + 1, x, y + 1);
      if (!filled(x - 1, y)) add(x, y + 1, x, y);
    }),
  );

  let d = "";
  for (const [start, ends] of edges) {
    while (ends.length > 0) {
      const [startX, startY] = start.split(",").map(Number);
      d += `M${startX * cell + offsetX} ${startY * cell + offsetY}`;
      let [x, y] = [startX, startY];
      let run = 0;
      let horizontal = true;
      const flush = () => {
        if (run !== 0) d += `${horizontal ? "h" : "v"}${run * cell}`;
        run = 0;
      };
      do {
        const [nextX, nextY] = edges.get(`${x},${y}`)!.pop()!;
        const nextHorizontal = nextY === y;
        if (nextHorizontal !== horizontal) {
          flush();
          horizontal = nextHorizontal;
        }
        run += nextHorizontal ? nextX - x : nextY - y;
        [x, y] = [nextX, nextY];
      } while (x !== startX || y !== startY);
      flush();
      d += "z";
    }
  }
  return d;
}
