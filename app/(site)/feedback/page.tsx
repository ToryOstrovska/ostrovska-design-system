import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { FeedbackForm } from "@/src/components/sections/FeedbackForm";
import { pageContainer, pageGutters, sectionSpacing } from "@/src/components/sections/layout";
import { StarLayer } from "@/src/components/sections/StarLayer";

export const metadata: Metadata = pageMetadata({
  title: "Залишити відгук – Вікторія Островська",
  description:
    "Працювали разом зі мною? Напишіть кілька речень про нашу співпрацю. Відгук з’явиться на сайті після мого підтвердження.",
  path: "/feedback",
});

/** Зірочки на полях обабіч картки (docs/layout.md, «Зірочки»). Відлік від країв контейнера. */
const stars = [
  "md:hidden right-1 -top-7 size-1.5 text-decor-star-2",
  "md:hidden left-1 -bottom-7 size-1.5 text-decor-star-3",
  "hidden md:block lg:hidden left-12 -top-10 size-1.5 text-decor-star-4",
  "hidden md:block lg:hidden right-6 -bottom-10 size-3 text-decor-star-2",
  "hidden lg:block -left-9 top-24 size-3 text-decor-star-1",
  "hidden lg:block -right-10 top-48 size-1.5 text-decor-star-4",
  "hidden lg:block -left-6 bottom-32 size-1.5 text-decor-star-2",
  "hidden xl:block left-36 top-72 size-3.75 text-decor-star-3",
  "hidden xl:block right-32 top-20 size-3 text-decor-star-2",
  "hidden xl:block right-44 bottom-24 size-3 text-decor-star-1",
];

/** «Залишити відгук» (docs/feedback.md): біла картка з формою на клітинці, без стику з верхом футера. */
export default function FeedbackPage() {
  return (
    <MotionMain className={`flex-1 bg-grid-end under-header ${pageGutters} ${sectionSpacing}`}>
      <div className={`${pageContainer} relative`}>
        <StarLayer items={stars} />
        <div className="relative mx-auto w-full max-w-form">
          <FeedbackForm />
        </div>
      </div>
    </MotionMain>
  );
}
