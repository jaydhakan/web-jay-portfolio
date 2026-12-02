"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, CircleAlert, CircleCheck, Mail } from "lucide-react";
import { booking, contact, siteConfig, uiCopy } from "@/data/content";
import { BookingButton } from "@/components/booking/BookingButton";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcon";
import { contactSchema, MESSAGE_MIN, type ContactInput } from "@/lib/contact-schema";
import { sendContactMessage, type ContactErrorCode } from "@/app/actions/contact";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/* Fields are 16px on touch (anything smaller makes iOS Safari zoom the page on
   focus) and step down to 14px from sm. The invalid state is driven by
   aria-invalid, so the visual and the accessible state can never disagree. */
const fieldClasses =
  "w-full rounded-field border border-line-strong bg-surface px-4 py-3 text-base text-ink sm:text-sm " +
  "placeholder:text-ink-dim/80 transition-[color,border-color] duration-(--duration-hover) " +
  "hover:border-ink-dim/80 focus:border-accent " +
  "aria-[invalid=true]:border-err/70 aria-[invalid=true]:outline-err";

const labelClasses = "block text-sm font-medium text-ink";
const hintClasses = "mt-2 text-xs text-ink-dim";

/** Inline field error: icon + message, linked via aria-describedby. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="anim-fade mt-2 flex items-start gap-1.5 text-sm text-err">
      <CircleAlert aria-hidden className="mt-0.5 size-(--icon-sm) shrink-0" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [serverError, setServerError] = useState<ContactErrorCode | null>(null);
  const [engagement, setEngagement] = useState<string | undefined>(undefined);
  const successRef = useRef<HTMLDivElement>(null);
  // Hydration time, for the time-to-submit check (CV-15).
  const [renderedAt, setRenderedAt] = useState(0);

  // onTouched: a field validates the first time the visitor leaves it, then
  // re-validates live as they fix it, so feedback is inline, not a wall of
  // errors on submit.
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { budget: "", projectType: "", hp_ref: "" },
  });

  // ?plan= (from the /services tiers) records the engagement and may pick a
  // project type; it never touches the budget (CV-05). ?type= (from the
  // service tiles) picks the project type. Client-side, so the page stays static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const plan = contact.plans[params.get("plan") ?? ""];
    const type = params.get("type") ?? plan?.projectType;
    /* eslint-disable react-hooks/set-state-in-effect -- one-time read after hydration */
    setRenderedAt(Date.now());
    if (plan) setEngagement(plan.label);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (type && contact.projectTypes.includes(type)) setValue("projectType", type);
  }, [setValue]);

  // Move focus to the confirmation so keyboard / screen-reader users land on it.
  useEffect(() => {
    if (sentTo) successRef.current?.focus();
  }, [sentTo]);

  const [budget, projectType, message = ""] = useWatch({
    control,
    name: ["budget", "projectType", "message"],
  });

  const onSubmit = (data: ContactInput) => {
    setServerError(null);
    startTransition(async () => {
      const result = await sendContactMessage({
        ...data,
        engagement,
        elapsedMs: Date.now() - renderedAt,
      });
      if (result.ok) {
        setSentTo(data.email);
        track("contact_sent", { budget: data.budget, type: data.projectType });
      } else {
        // The form keeps every value, so nothing typed is lost.
        setServerError(result.code);
      }
    });
  };

  const sending = isPending || isSubmitting;

  return (
    <div id="contact-form" className="relative scroll-mt-28">
      {sentTo ? (
          <div
            ref={successRef}
            tabIndex={-1}
            className="anim-rise flex min-h-96 flex-col items-center justify-center surface-card overflow-hidden p-10 [--card-edge:color-mix(in_oklab,var(--positive)_25%,transparent)] text-center focus:outline-none"
            role="status"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,oklch(85.5%_0.125_181/0.12),transparent_70%)]"
            />
            <CircleCheck
              aria-hidden
              className="relative size-14 text-positive motion-safe:animate-[success-pop_0.5s_var(--ease-out-expo)_both]"
            />
            <h2 className="relative mt-5 font-display text-2xl font-semibold text-ink">
              {contact.success.heading}
            </h2>
            <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-ink-dim">
              {contact.success.body.replace("{email}", sentTo)} {contact.success.urgent}{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-inline font-medium"
              >
                {siteConfig.email}
              </a>
              .
            </p>
            {siteConfig.bookingUrl && (
              <div className="relative mt-6 flex flex-col items-center gap-3">
                <p className="text-sm text-ink-dim">{booking.afterMessage}</p>
                <BookingButton />
              </div>
            )}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-busy={sending}
            className="flex flex-col gap-6"
          >
            {engagement && (
              <p className="text-sm text-ink-dim">
                {contact.form.engagementPrefix} <span className="font-medium text-ink">{engagement}</span>
              </p>
            )}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClasses}>
                  {contact.form.name}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={cn(fieldClasses, "mt-2")}
                  {...register("name")}
                />
                <FieldError id="contact-name-error" message={errors.name?.message} />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClasses}>
                  {contact.form.email}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  enterKeyHint="next"
                  spellCheck={false}
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={cn(fieldClasses, "mt-2")}
                  {...register("email")}
                />
                <FieldError id="contact-email-error" message={errors.email?.message} />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-budget" className={labelClasses}>
                  {contact.form.budget}
                </label>
                {/* appearance-none strips the native arrow, so draw our own —
                    without it the select doesn't read as a select at all. */}
                <div className="relative mt-2">
                  <select
                    id="contact-budget"
                    required
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={errors.budget ? "contact-budget-error" : undefined}
                    className={cn(fieldClasses, "cursor-pointer appearance-none pr-10", !budget && "text-ink-dim")}
                    {...register("budget")}
                  >
                    <option value="" disabled>
                      {contact.form.budgetPlaceholder}
                    </option>
                    {contact.budgetOptions.map((option) => (
                      <option key={option} value={option} className="text-ink">
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute right-3.5 top-1/2 size-(--icon-sm) -translate-y-1/2 text-ink-dim"
                  />
                </div>
                <FieldError id="contact-budget-error" message={errors.budget?.message} />
              </div>

              <div>
                <label htmlFor="contact-type" className={labelClasses}>
                  {contact.form.projectType}
                </label>
                <div className="relative mt-2">
                  <select
                    id="contact-type"
                    required
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? "contact-type-error" : undefined}
                    className={cn(fieldClasses, "cursor-pointer appearance-none pr-10", !projectType && "text-ink-dim")}
                    {...register("projectType")}
                  >
                    <option value="" disabled>
                      {contact.form.projectTypePlaceholder}
                    </option>
                    {contact.projectTypes.map((option) => (
                      <option key={option} value={option} className="text-ink">
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute right-3.5 top-1/2 size-(--icon-sm) -translate-y-1/2 text-ink-dim"
                  />
                </div>
                <FieldError id="contact-type-error" message={errors.projectType?.message} />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClasses}>
                {contact.form.message}
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                placeholder={contact.form.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
                className={cn(fieldClasses, "mt-2 min-h-32 resize-y leading-relaxed")}
                {...register("message")}
              />
              {/* The requirement is stated up front (CV-07); the counter stays
                  visible in the error state too. */}
              <div className="flex items-start justify-between gap-4">
                {errors.message ? (
                  <FieldError id="contact-message-error" message={errors.message.message} />
                ) : (
                  <p id="contact-message-hint" className={hintClasses}>
                    {contact.form.messageHint}
                  </p>
                )}
                <span
                  aria-hidden
                  className={cn(hintClasses, "shrink-0 tabular-nums", message.length >= MESSAGE_MIN && "text-ink")}
                >
                  {message.length < MESSAGE_MIN ? `${MESSAGE_MIN - message.length} ${contact.form.counterMore}` : "✓"}
                </span>
              </div>
            </div>

            {/* Honeypot: visually hidden, tab-skipped; bots fill it. The name
                and the ignore attributes keep autofill and password managers
                out of it, so a real lead is never dropped (CV-15). */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="contact-hp-ref">{contact.form.honeypotLabel}</label>
              <input
                id="contact-hp-ref"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                data-1p-ignore=""
                data-lpignore="true"
                data-bwignore=""
                data-form-type="other"
                {...register("hp_ref")}
              />
            </div>

            {serverError && (
              <div role="alert" className="anim-fade rounded-field border border-err/30 bg-err/[0.06] px-4 py-3 text-sm">
                <p className="flex items-start gap-2 text-err">
                  <CircleAlert aria-hidden className="mt-0.5 size-(--icon-sm) shrink-0" />
                  {contact.errors[serverError]}
                </p>
                {serverError === "failed" && (
                  <>
                    <p className="mt-2 text-ink-dim">{contact.errors.stillHere}</p>
                    <p className="mt-1 flex flex-wrap gap-x-5">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="link-inline inline-flex min-h-11 items-center gap-2 font-medium"
                      >
                        <Mail aria-hidden className="size-(--icon-sm)" />
                        {contact.errors.emailLabel}
                      </a>
                      <a
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-inline inline-flex min-h-11 items-center gap-2 font-medium"
                      >
                        <WhatsAppIcon className="size-(--icon-sm)" />
                        {contact.errors.whatsappLabel}
                        <span className="sr-only"> {uiCopy.newTab}</span>
                      </a>
                    </p>
                  </>
                )}
              </div>
            )}

            <Button type="submit" size="lg" className="w-full" loading={sending}>
              {contact.submitLabel}
            </Button>
            {/* Announce the pending state (CV-22). */}
            <p role="status" className="sr-only">
              {isPending ? contact.form.sending : ""}
            </p>
          </form>
        )}
    </div>
  );
}
