import Markdoc, { type Config, type Node } from "@markdoc/markdoc";
import React from "react";
import type { Lang } from "@/lib/i18n";
import { typeset } from "@/lib/typography";
import { getImageSize } from "@/lib/image-size";
import type { WorkSection } from "@/lib/work-sections";
import { Accordion } from "@/components/Accordion/Accordion";
import {
  CaseBeforeAfter,
  CaseCards,
  CaseContrast,
  CaseDecision,
  CaseHypotheses,
  CasePicture,
  CaseRows,
  CaseScreens,
  CaseSteps,
  CaseVideo,
  type CaseHypothesesProps,
  type CaseScreensProps,
  type CaseVideoProps,
} from "./CaseBlocks";
import { CaseChat, CaseChecklist, CaseTools, type CaseChatProps, type CaseChecklistProps, type CaseToolsProps } from "./CaseAutomation";
import { CaseScheme, type CaseSchemeProps, type SchemeItem } from "./CaseScheme";

/** Колонка тексту: з `md` підпис зліва 220 px і проміжок 24, текст — справа. */
const textColumn = "md:ml-61";

/** Текст у колонці, а всередині акордеона (`nested`) — на всю його ширину й дрібніше. */
const text = (config: Config) =>
  config.variables?.nested ? "text-body text-ink-muted" : `text-body text-ink-muted md:text-lead ${textColumn}`;
const link =
  "text-accent underline underline-fade decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const tag = (name: string, attributes: Record<string, unknown>, node: Node, config: Config) =>
  new Markdoc.Tag(name, attributes, node.transformChildren(config));

/** Вигляд кейсу для вставних блоків. */
export interface CaseLook {
  /** Клас підкладки. */
  tint: string;
  /** Рамки монітора й телефона навколо скрінів (`CasePicture`). */
  frames: boolean;
  /** Кнопка відео — «Дивитися демо» (`CaseVideo`): кейс автоматизації. */
  demo: boolean;
  lang: Lang;
}

/** Вставний блок: атрибути з .mdoc і вигляд кейсу (`CaseLook`) стають пропсами компонента. */
const block = (name: string, variables?: Record<string, unknown>) => ({
  transform: (node: Node, config: Config) =>
    new Markdoc.Tag(
      name,
      {
        ...node.attributes,
        tint: config.variables?.tint,
        frames: config.variables?.frames,
        demo: config.variables?.demo,
        lang: config.variables?.lang,
      },
      node.transformChildren({ ...config, variables: { ...config.variables, ...variables } }),
    ),
});

/** Файл картинки разом із розміром; порожнє поле — `undefined`. */
const sized = async (src?: string | null) => (src ? { src, ...(await getImageSize(src)) } : undefined);

/** Компоненти вставних блоків. Картинкам і відео розмір читаємо з файлу: місце під них є ще до завантаження. */
const components = {
  Rows: ({ items = [], hypotheses, title, intro }: Partial<CaseHypothesesProps> & { hypotheses?: boolean }) =>
    hypotheses ? <CaseHypotheses items={items} title={title} intro={intro} /> : <CaseRows items={items} />,
  Cards: CaseCards,
  Decision: ({ rows = [], ...props }: Parameters<typeof CaseDecision>[0]) => <CaseDecision rows={rows} {...props} />,
  Steps: CaseSteps,
  Contrast: CaseContrast,
  Accordion: ({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) => (
    <Accordion title={typeset(title, { wide: true })} defaultOpen={open} headingLevel={3}>
      <div className="flex flex-col gap-4">{children}</div>
    </Accordion>
  ),
  Picture: async ({ phoneCrop, full, ...props }: PictureAttributes) => (
    <CasePicture
      {...props}
      phoneCrop={await sized(phoneCrop)}
      full={await sized(full)}
      {...await getImageSize(props.src)}
      phoneSize={props.phone ? await getImageSize(props.phone) : undefined}
    />
  ),
  Screens: async ({ items = [], ...props }: ScreensAttributes) => (
    <CaseScreens
      {...props}
      items={await Promise.all(
        items.map(async ({ image, phoneCrop, full, ...item }) => ({
          ...item,
          image: { src: image, ...(await getImageSize(image)) },
          phoneCrop: await sized(phoneCrop),
          full: await sized(full),
        })),
      )}
    />
  ),
  Scheme: async ({ steps = [], ...props }: SchemeAttributes) => (
    <CaseScheme
      {...props}
      steps={await Promise.all(
        steps.map(async ({ image, items = [], ...step }) => ({
          ...step,
          image: await sized(image),
          items: await Promise.all(items.map(async ({ image, ...item }) => ({ ...item, image: await sized(image) }))),
        })),
      )}
    />
  ),
  Chat: async ({ messages = [], groups = [], full, ...props }: ChatAttributes) => (
    <CaseChat
      {...props}
      messages={await Promise.all(messages.map(async ({ image, ...message }) => ({ ...message, image: await sized(image) })))}
      groups={await Promise.all(
        groups.map(async ({ images = [], ...group }) => ({
          ...group,
          images: (await Promise.all(images.map(sized))).filter((image) => image !== undefined),
        })),
      )}
      full={await sized(full)}
    />
  ),
  Tools: async ({ main, items = [], tint }: ToolsAttributes) => {
    const withIcon = async ({ icon, ...tool }: ToolAttributes) => ({ ...tool, icon: await sized(icon) });
    return <CaseTools tint={tint} main={main && (await withIcon(main))} items={await Promise.all(items.map(withIcon))} />;
  },
  Checklist: ({ groups = [], ...props }: Partial<CaseChecklistProps> & { tint: string }) => (
    <CaseChecklist {...props} groups={groups.map(({ items = [], ...group }) => ({ ...group, items }))} />
  ),
  BeforeAfter: async ({ before, beforeAlt, after, afterAlt, beforeLabel, afterLabel, caption }: BeforeAfterAttributes) => (
    <CaseBeforeAfter
      caption={caption}
      beforeLabel={beforeLabel}
      afterLabel={afterLabel}
      before={{ src: before, alt: beforeAlt }}
      after={{ src: after, alt: afterAlt }}
      {...await getImageSize(after)}
    />
  ),
  Video: async (props: Omit<CaseVideoProps, "width" | "height">) => (
    <CaseVideo {...props} {...await getImageSize(props.poster)} />
  ),
};

/** Поля з .mdoc: замість картинок із розміром — лише адреси. */
type Files = { phoneCrop?: string | null; full?: string | null };
type PictureAttributes = Omit<Parameters<typeof CasePicture>[0], "width" | "height" | "phoneSize" | keyof Files> & Files;
type ScreensAttributes = Omit<CaseScreensProps, "items"> & {
  items?: (Omit<CaseScreensProps["items"][number], "image" | keyof Files> & Files & { image: string })[];
};

type SchemeAttributes = Omit<CaseSchemeProps, "steps" | "action"> & {
  steps?: (Omit<CaseSchemeProps["steps"][number], "image" | "items"> & {
    image?: string | null;
    items?: (Omit<SchemeItem, "image"> & { image?: string | null })[];
  })[];
};

type ChatAttributes = Omit<CaseChatProps, "messages" | "groups" | "full"> & {
  messages?: (Omit<CaseChatProps["messages"][number], "image"> & { image?: string | null })[];
  groups?: { images?: (string | null)[]; title: string; text?: string }[];
  full?: string | null;
};

type ToolAttributes = Omit<CaseToolsProps["items"][number], "icon"> & { icon?: string | null };
type ToolsAttributes = { main?: ToolAttributes; items?: ToolAttributes[]; tint: string };

interface BeforeAfterAttributes {
  before: string;
  beforeAlt: string;
  after: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
}

/** Вигляд тексту кейсу. Ключі `tags` — ті самі, що у `workComponents` (keystatic.components.ts). */
const config: Config = {
  nodes: {
    text: { attributes: { content: {} }, transform: (node) => typeset(node.attributes.content, { wide: true }) },
    paragraph: { transform: (node, config) => tag("p", { className: text(config) }, node, config) },
    heading: {
      attributes: { level: {} },
      transform: (node, config) =>
        // h1 на сторінці один — назва кейсу.
        tag(
          `h${Math.max(3, node.attributes.level)}`,
          { className: `${text(config)} font-semibold text-balance` },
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
            className: `flex flex-col gap-2 pl-6 marker:text-accent ${text(config)} ${
              node.attributes.ordered ? "list-decimal" : "list-disc"
            }`,
          },
          node,
          config,
        ),
    },
    // Цитата (промпти в акордеонах): лінія зліва, текст — як в абзацах довкола. Довгі слова переносяться на 375.
    blockquote: {
      transform: (node, config) =>
        tag(
          "blockquote",
          {
            className: `flex flex-col gap-4 border-l-2 border-ink-muted pl-4 wrap-break-word ${config.variables?.nested ? "" : textColumn}`,
          },
          node,
          { ...config, variables: { ...config.variables, nested: true } },
        ),
    },
    strong: { transform: (node, config) => tag("strong", { className: "font-semibold text-ink" }, node, config) },
    link: {
      attributes: { href: {}, title: {} },
      transform: (node, config) => tag("a", { href: node.attributes.href, className: link }, node, config),
    },
  },
  tags: {
    rows: block("Rows"),
    cards: block("Cards"),
    decision: block("Decision"),
    picture: block("Picture"),
    screens: block("Screens"),
    scheme: block("Scheme"),
    chat: block("Chat"),
    tools: block("Tools"),
    checklist: block("Checklist"),
    beforeAfter: block("BeforeAfter"),
    accordion: block("Accordion", { nested: true }),
    steps: block("Steps"),
    contrast: block("Contrast"),
    video: block("Video"),
  },
};

export function CaseContent({ nodes, look }: { nodes: Node[]; look: CaseLook }) {
  const withLook: Config = { ...config, variables: { ...look } };
  return nodes.map((node, index) => (
    <React.Fragment key={index}>{Markdoc.renderers.react(Markdoc.transform(node, withLook), React, { components })}</React.Fragment>
  ));
}

/** Розділ кейсу: рукописна назва зліва, головна думка справа, далі — текст і вставні блоки. */
export function CaseSection({
  section,
  look,
  children,
}: {
  section: WorkSection;
  look: CaseLook;
  /** Після тексту: кнопки-картки в останньому розділі. */
  children?: React.ReactNode;
}) {
  const titleId = `${section.id}-title`;

  return (
    // tabIndex: після переходу зі змісту клавіатура продовжує з розділу, а не з початку сторінки.
    <section id={section.id} aria-labelledby={titleId} tabIndex={-1} className="flex flex-col gap-8 outline-none">
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-6">
        <h2 id={titleId} data-reveal="title" className="font-hand text-heading font-bold text-balance md:w-55 md:shrink-0">
          {section.title}
        </h2>
        {section.lead && (
          <p className="min-w-0 flex-1 text-lead font-semibold text-balance xl:text-heading">{section.lead}</p>
        )}
      </div>
      <CaseContent nodes={section.nodes} look={look} />
      {children}
    </section>
  );
}
