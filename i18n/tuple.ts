/** Перелік сталої довжини: якщо в перекладі бракує пункту, TypeScript зупинить збірку. */
export const tuple = <T extends unknown[]>(...items: T) => items;
