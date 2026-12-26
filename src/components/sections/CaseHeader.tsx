import Link from "next/link";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { uiText } from "@/lib/ui-text";
import { CaseIntro, type CaseIntroProps } from "./CaseIntro";
import { CoverScene, type Scene } from "./CoverScene";

export interface CaseHeaderProps {
  title: string;
  /** Рядок над назвою: «Кейс · Концепція сайту · 2026». */
  kicker: string;
  summary: string;
  /** Роль, Команда, Платформа, Період, Статус. Порожні поля сторінка сюди не передає. */
  facts: { label: string; value: string }[];
  /** Відео на початку. Немає — показуємо `scene`, немає й її — `cover`. */
  intro?: Omit<CaseIntroProps, "alt">;
  /** Обкладинка-сцена за темою. */
  scene?: Scene;
  /** Обкладинка: екран компʼютера і, якщо є, телефона. Рамки малює `DeviceMockup`. */
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки обкладинки: `bg-tint-blue`, `bg-tint-green` або `bg-tint-cream`. */
  tint: string;
}

/** Шапка кейсу: хлібні крихти, назва, опис, поля проєкту й відео, обкладинка-сцена або екрани на підкладці. */
export function CaseHeader({ title, kicker, summary, facts, intro, scene, cover, tint }: CaseHeaderProps) {
  return (
    <header className="flex flex-col gap-6 md:gap-8">
      <nav aria-label={uiText.case.breadcrumbsLabel} data-enter="label">
        <ol className="flex flex-wrap gap-2 text-small text-ink-muted">
          <li>
            <Link
              href="/work"
              className="inline-block min-h-6 underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {uiText.case.breadcrumbsWork}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <div className="flex flex-col gap-4">
        <p data-enter="label" className="text-small font-semibold text-accent">{kicker}</p>
        <h1 data-enter="title" className="font-display text-title-sm text-balance wrap-break-word xl:text-title">{title}</h1>
        <p data-enter="text" className="max-w-205 text-body md:text-lead">{summary}</p>
      </div>

      <dl data-enter="text" className="grid border-t border-line pt-3 md:grid-cols-3 md:gap-x-4 md:gap-y-6 md:pt-5 lg:grid-cols-5 xl:gap-x-6">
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
        // Без data-enter: відео не чекає на вихід першого екрана.
        <CaseIntro {...intro} alt={cover.desktop.alt} />
      ) : scene ? (
        <div data-enter="photo" className="scene-stage relative overflow-hidden rounded-field">
          <CoverScene
            scene={scene}
            alt={cover.desktop.alt}
            sizes={{ wide: "(min-width: 1440px) 1152px, (min-width: 640px) 90vw, 135vw", phone: "135vw" }}
            first
          />
        </div>
      ) : (
        // Поля довкола мокапа — з макета: 16 / 22 на телефоні, 110 / 50 на 1440.
        <div data-enter="photo" className={`rounded-field px-4 py-6 md:px-12 md:py-8 xl:py-12 ${tint}`}>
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
      )}
    </header>
  );
}
