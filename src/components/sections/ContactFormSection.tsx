import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
import { SpeechBubble } from "./SpeechBubble";

/**
 * Форма на сторінці /contact: той самий `ContactForm`, що на головній, і бульбашка (docs/contact.md, розділ contact-form).
 * До lg бульбашка над формою ліворуч; з lg — над правим верхнім кутом: тіло стоїть на краю картки,
 * а хвостик (24 px, `-mb-6`) заходить у її верхнє поле 32 px і не торкається тексту.
 */
export function ContactFormSection({ lang }: { lang: Lang }) {
  const text = getText(lang, "contact").form;
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      data-reveal="text"
      className="relative flex flex-col gap-2 lg:min-w-0 lg:flex-1 lg:self-stretch"
    >
      <h2 id="contact-form-title" className="sr-only">
        {text.title}
      </h2>
      <div className="pointer-events-none lg:absolute lg:right-6 lg:bottom-full lg:z-10 lg:-mb-6">
        <SpeechBubble>{text.bubble}</SpeechBubble>
      </div>
      <div className="flex flex-col lg:flex-1">
        <ContactForm fill />
      </div>
    </section>
  );
}
