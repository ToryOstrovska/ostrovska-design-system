import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";
import aboutPagePhoto from "@/src/assets/about-page.jpg";
import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 375 — куточок над заголовком; 768 — порожнє місце праворуч від фото; з 1024 — середина проміжку між текстом і фото (64, з 1280 — 96) та ліве поле. */
const stars = [
  "md:hidden right-1 -top-7 size-1.5 text-decor-star-2",
  "hidden md:block lg:hidden right-40 bottom-64 size-3.75 text-decor-star-2",
  "hidden md:block lg:hidden right-16 bottom-24 size-1.5 text-decor-star-3",
  "hidden lg:block right-86.5 top-6 size-3 xl:right-111 text-decor-star-2",
  "hidden lg:block -left-10 bottom-16 size-1.5 text-decor-star-4",
];

/**
 * Вступ сторінки /about: H1, лід, абзац, дві кнопки й фото. Тексти — дослівно з docs/about.md, розділ about-intro.
 *
 * 1440 (з 1280) — текст ліворуч, фото 400×480 праворуч, проміжок 96 (макет 446:151128). 1024 — фото 320×384, проміжок 64
 * і вужчі поля кнопок, щоб обидві стояли в один ряд. З 1024 низ кнопок і низ фото — на одній лінії.
 * 768 — одна колонка, під текстом фото 360 ліворуч; 375 — фото й кнопки на всю ширину.
 */
export function AboutIntro() {
  return (
    <Section
      id="about-intro"
      labelledBy="about-intro-title"
      tone="none"
      stars={stars}
      className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:gap-16 xl:gap-24"
    >
      <div className="flex w-full min-w-0 flex-col gap-6 lg:w-auto lg:flex-1">
        <SectionHeading id="about-intro-title" headingLevel={1}>
          Про мене
        </SectionHeading>
        {/* Без data-enter: найбільший текст першого екрана видно одразу (docs/motion.md, «Перший екран»). */}
        <div className="flex flex-col gap-6">
          <p className="text-lead text-pretty text-ink">
            Я Вікторія, для друзів Торі. <span className="whitespace-nowrap">UX/UI-дизайнерка</span>: проєктую сайти й застосунки для{" "}
            {/* Без розриву рядка після «e-». */}
            <span className="whitespace-nowrap">e-commerce</span>-команд, від дослідження й user flow до
            макетів у Figma, дизайн-системи і мобільної версії з усіма станами.
          </p>
          <p className="text-body text-pretty text-ink-muted">
            До дизайну я 8 років працювала в підтримці клієнтів, а зараз паралельно працюю в клінінгу. Це теж сервіс, тільки
            тепер я бачу клієнтів з іншого боку, наживо. Тож коли дивлюся на макет, уже чую питання, які люди потім
            поставлять у підтримку 😅 Тепер намагаюся відповісти на них ще в дизайні. Живу й працюю в Німеччині, тож знаю
            європейські вимоги до сайтів <span className="whitespace-nowrap">(DSGVO / GDPR)</span> і закладаю їх у дизайн із самого початку.
          </p>
          {/* 375 — кнопки одна під одною на всю ширину; з md — у рядок (на 1024 поля й проміжок менші, щоб обидві вмістилися). */}
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap lg:gap-3 xl:gap-4">
            <Button size="lg" href="/Viktoriia-Ostrovska-CV.pdf" download className="w-full md:w-auto lg:px-6 xl:px-8">
              Завантажити резюме
            </Button>
            <Button
              size="lg"
              variant="secondary"
              href="https://www.linkedin.com/in/viktoriia-ostrovska-designer"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto lg:px-6 xl:px-8"
            >
              <span>
                Написати в LinkedIn <span aria-hidden="true" className="arrow-nudge">↗</span>
                <NewTabHint />
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div data-enter="photo" className="relative aspect-photo w-full shrink-0 overflow-hidden rounded-card bg-surface md:w-90 lg:w-80 xl:w-100">
        <Image
          src={aboutPagePhoto}
          alt="Вікторія Островська в солом’яному капелюсі"
          fill
          // Ширина рамки: контейнер мінус поля (375), 360 (768), 320 (1024), 400 (з 1280).
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 320px, (min-width: 768px) 360px, calc(100vw - 32px)"
          placeholder="blur"
          // Найбільша картинка першого екрана.
          preload
          className="object-cover"
        />
      </div>
    </Section>
  );
}
