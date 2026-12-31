import infoIcon from "@/assets/icon-info.svg";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { PageLink } from "@/components/PageLink/PageLink";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";
import { CaseIntro, type CaseIntroProps } from "./CaseIntro";
import { CoverScene, type Scene } from "./CoverScene";

export interface CaseHeaderProps {
  /** Перша хлібна крихта: «Роботи» → /work або «Автоматизації» → /automation. */
  section: { label: string; href: string };
  title: string;
  /** Рядок над назвою: «Концепція сайту, 2026». */
  kicker: string;
  summary: string;
  /** Роль, Команда, Платформа, Період, Статус. Порожні поля сторінка сюди не передає. */
  facts: { label: string; value: string }[];
  /** Відео на початку. Немає — показуємо `scene`, немає й її — `cover`. */
  intro?: Omit<CaseIntroProps, "alt">;
  /** Обкладинка-сцена за темою. */
  scene?: Scene;
  /** Обкладинка: екран компʼютера і, якщо є, телефона. Рамки малює `DeviceMockup`. */
  cover?: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Опис відео й обкладинки-сцени для скрінрідера. */
  alt: string;
  /** Клас підкладки обкладинки: `bg-tint-blue`, `bg-tint-green` або `bg-tint-cream`. */
  tint: string;
  /** Рядок під обкладинкою: в автоматизації — про вигаданого клієнта (поле `disclaimer`). */
  note?: string;
  lang?: Lang;
}

/** Шапка кейсу: хлібні крихти, назва, опис, поля проєкту й відео, обкладинка-сцена або екрани на підкладці. Без появи: усе видно одразу. */
export function CaseHeader({ section, title, kicker, summary, facts, intro, scene, cover, alt, tint, note, lang = defaultLang }: CaseHeaderProps) {
  return (
    <header className="flex flex-col gap-6 md:gap-8">
      <nav aria-label={getText(lang, "work").case.breadcrumbsLabel}>
        <ol className="flex flex-wrap gap-2 text-small text-ink-muted">
          <li>
            <PageLink
              href={section.href}
              className="inline-block min-h-6 underline transition-fade decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {section.label}
            </PageLink>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <div className="flex flex-col gap-4">
        <p className="text-small font-semibold text-accent">{kicker}</p>
        <h1 className="font-display text-title-sm text-balance wrap-break-word xl:text-title">{title}</h1>
        <p className="max-w-205 text-body md:text-lead">{summary}</p>
      </div>

      <dl className="grid border-t border-line pt-3 md:grid-cols-3 md:gap-x-4 md:gap-y-6 md:pt-5 lg:grid-cols-5 xl:gap-x-6">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="flex justify-between gap-3 border-b border-line py-2 last:border-b-0 md:flex-col md:justify-start md:gap-1.5 md:border-b-0 md:py-0"
          >
            <dt className="shrink-0 text-body text-ink-muted md:text-small">{label}</dt>
            <dd className="min-w-0 text-right text-body font-semibold md:text-left">{value}</dd>
          </div>
        ))}
      </dl>

      {intro ? (
        <CaseIntro {...intro} alt={alt} />
      ) : scene ? (
        <div className="scene-stage relative overflow-hidden rounded-field">
          <CoverScene
            scene={scene}
            alt={alt}
            sizes={{ wide: "(min-width: 1440px) 1152px, (min-width: 640px) 90vw, 135vw", phone: "135vw" }}
            first
          />
        </div>
      ) : cover ? (
        // Поля довкола мокапа — з макета: 16 / 22 на телефоні, 110 / 50 на 1440.
        <div className={`rounded-field px-4 py-6 md:px-12 md:py-8 xl:py-12 ${tint}`}>
          <div className="mx-auto max-w-233">
            <DeviceMockup
              {...cover}
              preload
              sizes={{
                desktop: "(min-width: 1440px) 800px, 80vw",
                phone: "(min-width: 1440px) 206px, (min-width: 768px) 20vw, 28vw",
              }}
            />
          </div>
        </div>
      ) : null}
      {note && (
        <p className={`flex items-center gap-3 rounded-field p-4 text-body md:px-6 ${tint}`}>
          <Icon src={infoIcon.src} size={20} />
          <span className="min-w-0">{note}</span>
        </p>
      )}
    </header>
  );
}
