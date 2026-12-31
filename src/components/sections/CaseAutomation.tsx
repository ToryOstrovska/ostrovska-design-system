import Image from "next/image";
import checkIcon from "@/assets/icon-check.svg";
import { FullscreenView } from "@/components/FullscreenView/FullscreenView";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";
import { typeset } from "@/lib/typography";
import { CaseCaption, type SizedImage } from "./CaseBlocks";

export interface CaseChatProps {
  messages: {
    /** Хто пише: «Керівник питає». */
    from?: string;
    /** Перше слово команди кольором акценту: «insta». */
    keyword?: string;
    text: string;
    /** Бульбашка праворуч, як власне повідомлення в месенджері. */
    right?: boolean;
    /** Картинка у відповідь; хоч одна — і повідомлення з `md` стоять колонками. */
    image?: SizedImage;
    alt?: string;
    /** Під картинкою: «Instagram» і «вертикальна, 1024 × 1536». */
    format?: string;
    size?: string;
  }[];
  /** Ряд малюнків під повідомленнями: те саме число картинками. */
  groups?: { images: SizedImage[]; title: string; text?: string }[];
  caption?: string;
  phoneCaption?: string;
  /** Повний скрін чату: до `md` його відкриває кнопка під блоком. */
  full?: SizedImage;
  fullAlt?: string;
  tint: string;
}

/** Найбільша висота картинки в чаті. */
const chatImageHeight = 320;

/** Повідомлення чату: справжній текст у бульбашках, картинки-відповіді й малюнки-підсумок. */
export function CaseChat({ messages, groups = [], caption, phoneCaption, full, fullAlt = "", tint }: CaseChatProps) {
  const columns = messages.some(({ image }) => image);
  return (
    <figure className="flex flex-col gap-3">
      <div className={`flex flex-col gap-6 rounded-field p-4 text-ink md:p-8 ${tint}`}>
        <ol role="list" className={`flex flex-col ${columns ? "gap-8 md:flex-row" : "gap-6"}`}>
          {messages.map(({ from, keyword, text, right, image, alt = "", format, size }, index) => {
            const ratio = image ? image.width / image.height : 1;
            const height = image ? Math.min(chatImageHeight, image.height) : 0;
            return (
              <li
                key={index}
                // Ширша картинка отримує ширшу колонку: тоді висота картинок у ряду однакова.
                style={columns ? { flexGrow: ratio } : undefined}
                className={`flex min-w-0 flex-col gap-2 ${columns ? "md:basis-48" : ""} ${right ? "items-end" : "items-start"}`}
              >
                {from && <p className="text-body font-semibold">{typeset(from)}</p>}
                <p
                  className={`max-w-full rounded-field border border-ink bg-surface px-4 py-3 text-body wrap-break-word ${
                    right ? "rounded-br-none" : "rounded-bl-none"
                  }`}
                >
                  {keyword && <span className="font-semibold text-accent">{keyword} </span>}
                  {typeset(text)}
                </p>
                {image && (
                  <Image
                    src={image.src}
                    alt={alt}
                    width={Math.round(height * ratio)}
                    height={height}
                    className="mt-2 h-auto max-w-full rounded-field"
                  />
                )}
                {(format || size) && (
                  <div className="text-body">
                    {format && <p className="font-semibold">{typeset(format)}</p>}
                    {size && <p className="text-ink-muted">{typeset(size)}</p>}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {groups.length > 0 && (
          <ul role="list" className="flex flex-col gap-6 md:flex-row md:gap-8">
            {groups.map(({ images, title, text }, index) => (
              <li key={index} className="flex min-w-0 flex-col gap-2 md:flex-1">
                <div className="flex gap-2">
                  {images.map((image, imageIndex) => (
                    // Декор: число й пояснення — у підписі.
                    <div key={imageIndex} className="w-24 min-w-0">
                      <Image {...image} alt="" className="h-auto w-full" />
                    </div>
                  ))}
                </div>
                <div className="text-body">
                  <p className="font-semibold">{typeset(title)}</p>
                  {text && <p className="text-ink-muted">{typeset(text)}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {(caption || phoneCaption) && (
        <figcaption>
          <CaseCaption caption={caption} phoneCaption={phoneCaption} />
        </figcaption>
      )}
      {full && (
        <div className="md:hidden">
          <FullscreenView
            label={fullAlt}
            ratio={full.width / full.height}
            content={<Image {...full} alt={fullAlt} sizes="100vw" className="h-auto w-full" />}
          >
            {null}
          </FullscreenView>
        </div>
      )}
    </figure>
  );
}

interface Tool {
  icon?: SizedImage;
  name: string;
  text?: string;
}

export interface CaseToolsProps {
  /** Головний інструмент: картка на всю ширину. */
  main?: Tool;
  items: Tool[];
  tint: string;
}

function ToolCard({ icon, name, text, tint, wide }: Tool & { tint: string; wide?: boolean }) {
  return (
    <li className={`flex items-center gap-4 rounded-field p-4 text-ink xl:p-6 ${wide ? "md:col-span-3" : "md:flex-col md:items-start"} ${tint}`}>
      {icon && <Image {...icon} alt="" className="shrink-0" />}
      <div className="min-w-0">
        <p className="text-body font-semibold wrap-break-word md:text-lead">{name}</p>
        {text && <p className="text-body text-pretty text-ink-muted">{typeset(text)}</p>}
      </div>
    </li>
  );
}

/** Картки інструментів: головний на всю ширину, решта по три в ряд; до `md` — стовпчиком, іконка ліворуч. */
export function CaseTools({ main, items, tint }: CaseToolsProps) {
  return (
    <ul role="list" className="grid gap-3 md:grid-cols-3 md:gap-4">
      {main?.name && <ToolCard {...main} tint={tint} wide />}
      {items.map((item, index) => (
        <ToolCard key={index} {...item} tint={tint} />
      ))}
    </ul>
  );
}

export interface CaseChecklistProps {
  groups: {
    title?: string;
    state: "done" | "todo";
    items: { title: string; text?: string }[];
  }[];
  tint: string;
  lang?: Lang;
}

/** Чек-лист: стан кожної картки написано словами, значок і рамка його лише повторюють. */
export function CaseChecklist({ groups, tint, lang = defaultLang }: CaseChecklistProps) {
  return (
    <div className={`grid gap-3 md:gap-4 ${groups.length > 1 ? "md:grid-cols-2" : ""}`}>
      {groups.map(({ title, state, items }, index) => {
        const done = state === "done";
        const label = getText(lang, "work").case.checklist[state];
        return (
          <div
            key={index}
            className={`flex min-w-0 flex-col gap-4 rounded-field border p-4 text-ink md:p-6 ${
              done ? `border-transparent ${tint}` : "border-dashed border-ink-muted bg-surface"
            }`}
          >
            {title && <h3 className="text-lead font-semibold text-balance">{typeset(title)}</h3>}
            {/* Заголовок уже називає стан — позначка його не повторює. */}
            {title !== label && (
              <p className="w-fit rounded-control border border-ink-muted px-3 py-1 text-small text-ink-muted">{label}</p>
            )}
            <ul role="list" className="flex flex-col gap-4">
              {items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex size-6 shrink-0 items-center justify-center rounded-control ${
                      done ? "bg-ink text-canvas" : "border-2 border-dashed border-ink"
                    }`}
                  >
                    {done && <Icon src={checkIcon.src} size={16} />}
                  </span>
                  <div className="min-w-0 text-body">
                    <p className="font-semibold">{typeset(item.title)}</p>
                    {item.text && <p className="text-pretty text-ink-muted">{typeset(item.text)}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
