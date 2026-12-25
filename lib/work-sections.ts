import type { Node } from "@markdoc/markdoc";
import { typeset } from "./typography";

export interface WorkSection {
  /** Якір розділу: `#було-стало`. */
  id: string;
  title: string;
  /** Головна думка розділу: заголовок 3 рівня одразу під заголовком розділу. */
  lead?: string;
  nodes: Node[];
}

/** Увесь текст вузла Markdoc без розмітки. */
const textOf = (node: Node) =>
  [...node.walk()]
    .filter((child) => child.type === "text")
    .map((child) => child.attributes.content)
    .join("");

const anchorOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "") || "розділ";

/**
 * Ділить текст кейсу на розділи: заголовок 2 рівня починає розділ і стає пунктом змісту,
 * заголовок 3 рівня одразу під ним — головна думка. Усе до першого заголовка — `intro`.
 */
export function splitSections(root: Node) {
  const intro: Node[] = [];
  const sections: WorkSection[] = [];

  for (const node of root.children) {
    const current = sections.at(-1);
    const level = node.type === "heading" ? node.attributes.level : 0;

    if (level === 2) {
      const title = textOf(node);
      const anchor = anchorOf(title);
      const same = sections.filter(({ id }) => id === anchor || id.startsWith(`${anchor}~`)).length;
      sections.push({ id: same ? `${anchor}~${same + 1}` : anchor, title: typeset(title), nodes: [] });
    } else if (level === 3 && current && !current.lead && current.nodes.length === 0) {
      current.lead = typeset(textOf(node));
    } else {
      (current?.nodes ?? intro).push(node);
    }
  }

  return { intro, sections };
}
