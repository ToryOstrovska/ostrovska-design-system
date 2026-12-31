import { pageContainer, pageGutters, sectionSpacing } from "@/src/components/sections/layout";
import { PlayArea } from "@/src/components/sections/PlayArea";
import { StarLayer } from "@/src/components/sections/StarLayer";

/** Зірочки на полях і в порожніх місцях (docs/layout.md, «Зірочки»). Відлік від країв контейнера. */
const stars = [
  // 375: над заголовком і під правилами
  "md:hidden right-1 -top-7 size-1.5 text-decor-star-2",
  "md:hidden left-1 -bottom-7 size-1.5 text-decor-star-3",
  // 768: рядок заголовка й під правилами
  "hidden md:block lg:hidden right-40 -top-6 size-1.5 text-decor-star-4",
  "hidden md:block lg:hidden right-12 top-5 size-3 text-decor-star-2",
  "hidden md:block lg:hidden right-6 -bottom-10 size-3 text-decor-star-3",
  // З 1024: рядок заголовка й поля
  "hidden lg:block left-3 -top-12 size-1.5 text-decor-star-2",
  "hidden lg:block right-64 top-4 size-3.75 text-decor-star-3",
  "hidden lg:block -right-12 top-40 size-1.5 text-decor-star-4",
  "hidden lg:block -left-11 top-80 size-3 text-decor-star-1",
  "hidden lg:block right-40 -bottom-10 size-3 text-decor-star-2",
];

/**
 * Сторінка гри «Лисичка-бігунка», /play. Перед грою – інтро (`GameIntro`), появи (`MotionMain`) немає.
 * `intro={false}` – лише для Storybook.
 * Бульбашку гри на цій сторінці ховає сам футер.
 */
export function PlayPage({ intro }: { intro?: boolean }) {
  return (
    <main className={`flex-1 bg-grid-end under-header ${pageGutters} ${sectionSpacing}`}>
      <div className={`${pageContainer} relative flex flex-col gap-6 md:gap-8`}>
        <StarLayer items={stars} />
        <PlayArea intro={intro} />
      </div>
    </main>
  );
}
