"use client";

import type { Ref } from "react";
import { useText } from "@/i18n/client";
import { PageLink } from "@/components/PageLink/PageLink";
import { FormMessage } from "@/components/FormMessage/FormMessage";
import { OWNER_EMAIL, TRAP_AUTOCOMPLETE, TRAP_FIELD } from "@/lib/form";

/* Частини, спільні для форм заявки (ContactForm) і відгуку (FeedbackForm). */

/** Біла картка форми. */
export const formCard = "flex flex-col gap-6 rounded-card border border-line bg-surface p-6 md:p-8";

/** Підкреслене посилання в тексті форми. */
export const formLink =
  "underline underline-fade decoration-1 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Посилання на /datenschutz, зона натискання від 24 px. */
export function PrivacyLink({ className = "" }: { className?: string }) {
  return (
    <PageLink href="/datenschutz" className={`inline-flex min-h-6 items-center text-small ${formLink} ${className}`}>
      {useText("common").form.privacyPolicy}
    </PageLink>
  );
}

export function MailLink() {
  return (
    <a href={`mailto:${OWNER_EMAIL}`} className={formLink}>
      {OWNER_EMAIL}
    </a>
  );
}

/** Лист не пішов: повідомлення над формою із запасною поштою. */
export function FormFailure({ title, ref }: { title: string; ref: Ref<HTMLDivElement> }) {
  const text = useText("common").form.failure;
  return (
    <FormMessage ref={ref} tone="error" title={title}>
      <p>
        {text.before} <MailLink />
        {text.after}
      </p>
    </FormMessage>
  );
}

/**
 * Пастка для ботів: людина її не бачить і не потрапляє в неї клавішею Tab.
 * inert — поле не фокусується, а Chrome автозаповнює лише поля, які можна сфокусувати;
 * autocomplete — нерозпізнане значення, тип поля Chrome не вгадує. Підпис без слів
 * «сайт», «компанія», «адреса» тощо. Бот, що читає HTML, поле однаково бачить і заповнює.
 */
export function TrapField() {
  const text = useText("common").form;
  return (
    <div aria-hidden="true" inert className="sr-only">
      <label htmlFor="fox-snack">{text.trap}</label>
      <input id="fox-snack" type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete={TRAP_AUTOCOMPLETE} defaultValue="" />
    </div>
  );
}

/** Форми надсилає JavaScript: без нього кажемо про це одразу, з поштою. */
export function NoScriptNote() {
  const text = useText("common").form.noScript;
  return (
    <noscript>
      <p className="text-body text-ink">
        {text.before} <MailLink />
        {text.after}
      </p>
    </noscript>
  );
}
