"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang, useText } from "@/i18n/client";
import { Button } from "@/components/Button/Button";
import { Checkbox } from "@/components/Checkbox/Checkbox";
import { ErrorSummary } from "@/components/ErrorSummary/ErrorSummary";
import { FormField } from "@/components/FormField/FormField";
import { PageLink } from "@/components/PageLink/PageLink";
import { RadioChips } from "@/components/RadioChips/RadioChips";
import { cleanText, countCharacters, LANG_FIELD } from "@/lib/form";
import {
  FEEDBACK_FIELDS,
  FEEDBACK_MAX_LENGTH,
  readFeedbackForm,
  RELATIONS,
  validateFeedback,
  type FeedbackField,
  type FeedbackValues,
} from "@/lib/feedback-form";
import { sendFeedback } from "@/lib/send-feedback";
import sticker from "@/src/assets/fox-sticker-love.png";
import { FormFailure, formCard, formLink, NoScriptNote, TrapField } from "./FormParts";
import { SectionHeading } from "./Section";
import { useFormSubmit } from "./useFormSubmit";

/** id полів: на них ведуть label for, aria-describedby і посилання зі зведення помилок. */
const fieldId = (field: FeedbackField) => `feedback-${field}`;

export interface FeedbackFormProps {
  /** Імітувати збій сервера без запиту (історія «Збій» у Storybook). На сторінці не передається. */
  simulateFailure?: boolean;
  /** Початкові значення полів (історії Storybook). На сторінці не передається. */
  defaultValues?: Partial<FeedbackValues>;
}

/**
 * Форма відгуку, уся картка сторінки /feedback разом із `h1` (docs/feedback.md). Перевірки — lib/feedback-form.ts,
 * стани, фокус і подвійне натискання — useFormSubmit, спільний із формою заявки. Лист іде Вікторії, на сайт нічого не потрапляє саме.
 * Успіх — картка «Дякую» замість форми, фокус на її заголовку.
 */
export function FeedbackForm({ simulateFailure = false, defaultValues = {} }: FeedbackFormProps) {
  const text = useText("feedback");
  const { form, work: workText } = useText("common");
  const lang = useLang();
  const [relation, setRelation] = useState(defaultValues.relation ?? "");
  const [length, setLength] = useState(() => countCharacters(cleanText(defaultValues.message)));
  const { errors, status, handleSubmit, summaryRef, failureRef, successRef } = useFormSubmit<FeedbackField, HTMLHeadingElement>({
    validate: (formData) => validateFeedback(readFeedbackForm(formData), { ...text.errors, email: form.emailErrors }),
    send: (formData) => {
      formData.set(LANG_FIELD, lang);
      return sendFeedback(formData, { simulateFailure });
    },
  });

  if (status === "success") {
    return (
      <div className={`${formCard} mx-auto w-full max-w-status items-center text-center`}>
        <Image src={sticker} alt={text.stickerAlt} sizes="220px" className="size-32 md:size-55" />
        <h1
          ref={successRef}
          tabIndex={-1}
          className="font-display text-heading-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:text-heading"
        >
          {text.successTitle}
        </h1>
        <p className="text-body text-pretty text-ink-muted">{text.successText}</p>
        <div className="grid w-full gap-3 md:grid-cols-2">
          <Button href="/">{text.successHome}</Button>
          <Button href="/work" variant="secondary">
            {workText.title}
          </Button>
        </div>
      </div>
    );
  }

  /** Спільні пропси поля: id, назва, помилка. */
  const field = (name: FeedbackField) => ({
    id: fieldId(name),
    name,
    error: Boolean(errors[name]),
    errorMessage: errors[name],
  });

  const summaryItems = FEEDBACK_FIELDS.filter((name) => errors[name]).map((name) => ({
    fieldId: fieldId(name),
    message: errors[name] as string,
  }));

  return (
    <div className={formCard}>
      <div className="flex flex-col gap-2">
        <SectionHeading id="feedback-title" headingLevel={1}>
          {text.title}
        </SectionHeading>
        <p className="text-body text-pretty text-ink-muted">{text.lead}</p>
      </div>

      <NoScriptNote />

      {status === "error" ? <FormFailure ref={failureRef} title={text.failureTitle} /> : null}

      <ErrorSummary ref={summaryRef} title={form.summaryTitle} errors={summaryItems} headingLevel={2} />

      <form method="post" noValidate onSubmit={handleSubmit} aria-labelledby="feedback-title" className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2 md:gap-4">
          <FormField {...field("name")} {...text.name} autoComplete="name" required defaultValue={defaultValues.name} />
          <FormField
            {...field("position")}
            {...text.position}
            autoComplete="organization-title"
            required
            defaultValue={defaultValues.position}
          />
        </div>

        <FormField
          {...field("email")}
          {...text.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          defaultValue={defaultValues.email}
        />

        <RadioChips
          {...field("relation")}
          legend={text.relation}
          options={RELATIONS.map((value) => ({ value, label: text.relations[value] }))}
          value={relation}
          onChange={setRelation}
          required
        />

        {relation === "other" ? (
          <FormField
            {...field("relationOther")}
            {...text.relationOther}
            autoComplete="off"
            required
            defaultValue={defaultValues.relationOther}
          />
        ) : null}

        <FormField
          multiline
          {...field("message")}
          {...text.message}
          rows={5}
          autoComplete="off"
          required
          counter={{ value: length, max: FEEDBACK_MAX_LENGTH }}
          defaultValue={defaultValues.message}
          onChange={(event) => setLength(countCharacters(cleanText(event.target.value)))}
        />

        <div className="flex flex-col items-start gap-2">
          <Checkbox {...field("consent")} label={text.consent} value="yes" required defaultChecked={defaultValues.consent} />
          {/* Під текстом згоди, а не під галочкою: 24 px квадрат + 12 px проміжок. */}
          <PageLink href="/datenschutz" className={`ml-9 inline-flex min-h-6 items-center text-small ${formLink}`}>
            {text.privacy}
          </PageLink>
        </div>

        <TrapField />

        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
          <Button type="submit" loading={status === "sending"} loadingText={form.sending} className="w-full md:w-auto">
            {text.submit}
          </Button>
          <PageLink href="/" className={`inline-flex min-h-11 items-center px-2 text-button ${formLink}`}>
            {text.cancel}
          </PageLink>
        </div>
      </form>
    </div>
  );
}
