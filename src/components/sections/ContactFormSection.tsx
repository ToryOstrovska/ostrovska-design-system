import { ContactForm } from "./ContactForm";
import { SpeechBubble } from "./SpeechBubble";

/**
 * Форма на сторінці /contact: той самий `ContactForm`, що на головній, і бульбашка (docs/contact.md, розділ contact-form).
 * До lg бульбашка над формою ліворуч; з lg — над правим верхнім кутом: тіло стоїть на краю картки,
 * а хвостик (24 px, `-mb-6`) заходить у її верхнє поле 32 px і не торкається тексту.
 */
export function ContactFormSection() {
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="relative flex flex-col gap-2 lg:min-w-0 lg:flex-1 lg:self-stretch"
    >
      <h2 id="contact-form-title" className="sr-only">
        Форма заявки
      </h2>
      <div data-reveal="text" className="pointer-events-none lg:absolute lg:right-6 lg:bottom-full lg:z-10 lg:-mb-6">
        <SpeechBubble>{"Або напишіть\nпросто тут"}</SpeechBubble>
      </div>
      <div data-reveal="card" className="flex flex-col lg:flex-1">
        <ContactForm fill />
      </div>
    </section>
  );
}
