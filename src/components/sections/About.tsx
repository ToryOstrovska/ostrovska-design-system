import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import aboutPhoto from "@/src/assets/about.jpg";
import "@/components/Button/Arrow.css";
import { Section, SectionHeading } from "./Section";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Окреме посилання-рядок: «Більше про мене» (головне, `text-accent`) і «Мої кейси на Behance» (другорядне, `text-ink`). */
const actionLink =
  "inline-flex min-h-6 items-center gap-2 text-button decoration-2 underline-offset-4 hover:underline";

/** Зовнішнє посилання в новій вкладці; скрінрідер чує про це в кінці підпису. */
function ExternalLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${className} ${focusRing}`}>
      {children}
      <span className="sr-only"> (відкривається в новій вкладці)</span>
    </a>
  );
}

/**
 * Секція «Про мене»: фото, заголовок, абзац, рядок про маскота, посилання на /about і на Behance.
 * Тексти — дослівно з docs/homepage.md, розділ about; «з-поміж» у whitespace-nowrap, щоб слово не рвалося
 * (не U+2011: у шрифтах сайту його немає).
 *
 * 1024 і 1440 — як у макеті (353:76840, 355:135691): фото 400×480 ліворуч, проміжок 96, текст праворуч.
 * 768 і 375 — відступ від макета: замість горизонтальної рамки 704×420 / 343×300 фото над текстом
 * у вертикальній рамці 5:6 (`aspect-photo`, як саме фото), щоб не різати обличчя й вушка;
 * на 375 — на ширину контейнера, на 768 — 360 px, ліворуч, як текст.
 */
export function About() {
  return (
    <Section
      id="about"
      labelledBy="about-title"
      tone="surface"
      className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-24"
    >
      <div data-reveal="photo" className="relative aspect-photo w-full shrink-0 overflow-hidden rounded-card bg-canvas md:w-90 lg:w-100">
        <Image
          src={aboutPhoto}
          alt="Вікторія Островська в шапці з вушками"
          fill
          // Ширина рамки: контейнер мінус поля (375), 360 (768), 400 (з 1024).
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 360px, calc(100vw - 32px)"
          placeholder="blur"
          className="object-cover object-top"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
        <SectionHeading id="about-title">Про мене</SectionHeading>
        <div className="flex flex-col gap-4">
          <p data-reveal="text" className="text-lead text-ink-muted">
            Я Вікторія, UX/UI дизайнерка, живу в Німеччині й закладаю європейські вимоги до сайтів (DSGVO / GDPR) у дизайн
            із самого початку. 8 років я пояснювала людям у підтримці, як усе працює, а тепер проєктую сайти від
            дослідження до мобільної версії. Благодійний фонд «Ранок Відродження» обрав мою концепцію сайту{" "}
            <span className="whitespace-nowrap">з-поміж</span> робіт 17 учасників, і тепер ми разом його доробляємо.
          </p>
          <p data-reveal="text" className="text-small text-ink-muted">
            Лисичка – мій маскот. Її намалювала художниця Тоша (
            <ExternalLink
              href="https://nomotakitoga.straw.page"
              className="text-ink underline decoration-1 underline-offset-2 hover:decoration-2"
            >
              nomotakitoga.straw.page
            </ExternalLink>
            ).
          </p>
          <p data-reveal="actions">
            <Link href="/about" className={`${actionLink} text-accent ${focusRing}`}>
              Більше про мене<span aria-hidden="true" className="arrow-nudge">→</span>
            </Link>
          </p>
          <p data-reveal="actions">
            <ExternalLink href="https://www.behance.net/viktoriiaostrovska" className={`${actionLink} text-ink`}>
              Мої кейси на Behance<span aria-hidden="true" className="arrow-nudge">↗</span>
            </ExternalLink>
          </p>
        </div>
      </div>
    </Section>
  );
}
