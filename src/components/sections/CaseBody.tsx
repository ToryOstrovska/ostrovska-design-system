import Markdoc, { type Config, type Node } from "@markdoc/markdoc";
import React from "react";
import { typeset } from "@/lib/typography";
import type { WorkSection } from "@/lib/work-sections";

/** Колонка тексту: з `md` підпис зліва 220 px і проміжок 24, текст — справа. */
const textColumn = "md:ml-61";

const paragraph = `text-body text-ink-muted md:text-lead ${textColumn}`;
const link =
  "text-accent underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const tag = (name: string, attributes: Record<string, unknown>, node: Node, config: Config) =>
  new Markdoc.Tag(name, attributes, node.transformChildren(config));

/** Вигляд тексту кейсу. Вставних блоків тут ще немає: Markdoc їх мовчки пропускає. */
const config: Config = {
  nodes: {
    text: { attributes: { content: {} }, transform: (node) => typeset(node.attributes.content) },
    paragraph: { transform: (node, config) => tag("p", { className: paragraph }, node, config) },
    heading: {
      attributes: { level: {} },
      transform: (node, config) =>
        // h1 на сторінці один — назва кейсу.
        tag(
          `h${Math.max(3, node.attributes.level)}`,
          { className: `text-body font-semibold text-balance text-ink md:text-lead ${textColumn}` },
          node,
          config,
        ),
    },
    list: {
      attributes: { ordered: {} },
      transform: (node, config) =>
        tag(
          node.attributes.ordered ? "ol" : "ul",
          {
            className: `flex flex-col gap-2 pl-6 text-body text-ink-muted marker:text-accent md:text-lead ${textColumn} ${
              node.attributes.ordered ? "list-decimal" : "list-disc"
            }`,
          },
          node,
          config,
        ),
    },
    strong: { transform: (node, config) => tag("strong", { className: "font-semibold text-ink" }, node, config) },
    link: {
      attributes: { href: {}, title: {} },
      transform: (node, config) => tag("a", { href: node.attributes.href, className: link }, node, config),
    },
  },
};

export function CaseContent({ nodes }: { nodes: Node[] }) {
  return nodes.map((node, index) => (
    <React.Fragment key={index}>{Markdoc.renderers.react(Markdoc.transform(node, config), React)}</React.Fragment>
  ));
}

/** Розділ кейсу: рукописна назва зліва, головна думка справа, далі — текст і вставні блоки. */
export function CaseSection({ section }: { section: WorkSection }) {
  const titleId = `${section.id}-title`;

  return (
    // tabIndex: після переходу зі змісту клавіатура продовжує з розділу, а не з початку сторінки.
    <section id={section.id} aria-labelledby={titleId} tabIndex={-1} className="flex flex-col gap-8 outline-none">
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-6">
        <h2 id={titleId} className="font-hand text-heading font-bold text-balance md:w-55 md:shrink-0">
          {section.title}
        </h2>
        {section.lead && (
          <p className="min-w-0 flex-1 text-lead font-semibold text-balance xl:text-heading">{section.lead}</p>
        )}
      </div>
      <CaseContent nodes={section.nodes} />
    </section>
  );
}
