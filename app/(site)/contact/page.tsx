import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { ContactChannels } from "@/src/components/sections/ContactChannels";
import { ContactFormSection } from "@/src/components/sections/ContactFormSection";
import { ContactIntro } from "@/src/components/sections/ContactIntro";
import { pageContainer, pageGutters, sectionSpacing } from "@/src/components/sections/layout";
import { StarLayer } from "@/src/components/sections/StarLayer";

export const metadata: Metadata = pageMetadata({
  title: "Контакти – Вікторія Островська",
  path: "/contact",
  description:
    "Напишіть мені українською або англійською: форма, пошта, LinkedIn або Telegram. Відповідаю протягом двох робочих днів.",
});

/** Зірочки на полях і в порожніх місцях (docs/layout.md, «Зірочки»). Відлік від країв контейнера. */
const stars = [
  // 375: куточки над заголовком і під формою
  "md:hidden right-1 -top-7 size-1.5 text-decor-star-2",
  "md:hidden left-1 -bottom-7 size-1.5 text-decor-star-3",
  // 768: рядок заголовка
  "hidden md:block lg:hidden right-40 -top-6 size-1.5 text-decor-star-4",
  "hidden md:block lg:hidden right-12 top-5 size-3 text-decor-star-2",
  "hidden md:block lg:hidden right-6 -bottom-10 size-3 text-decor-star-3",
  // З 1024: рядок заголовка й поля
  "hidden lg:block left-3 -top-14 size-1.5 text-decor-star-2",
  "hidden lg:block right-64 top-4 size-3.75 text-decor-star-3",
  "hidden lg:block -right-12 top-40 size-1.5 text-decor-star-4",
  "hidden lg:block -left-11 top-80 size-3 text-decor-star-1",
  "hidden lg:block right-40 -bottom-10 size-3 text-decor-star-2",
];

/**
 * Сторінка «Контакти»: секції в порядку з docs/contact.md. Шапка й футер — в app/SiteShell.tsx.
 * Фон — одна смуга `bg-grid-end`: тексту мало, а клітинка переходить у верх футера без стику.
 * Канали й форма з 1024 стоять поруч, тож відступи й контейнер дає сторінка, а не `Section`.
 */
export default function ContactPage() {
  return (
    <MotionMain className={`flex-1 bg-grid-end under-header ${pageGutters} ${sectionSpacing}`}>
      <div className={`${pageContainer} relative flex flex-col gap-6 md:gap-8`}>
        <StarLayer items={stars} />
        <ContactIntro />
        {/* 1440: 480 + 56 + 760 = 1296, як у макеті; 1024: 304 + 24 + решта. */}
        <div className="relative flex flex-col gap-6 md:gap-8 lg:flex-row lg:items-start lg:gap-6 xl:gap-14">
          <ContactChannels />
          <ContactFormSection />
        </div>
      </div>
    </MotionMain>
  );
}
