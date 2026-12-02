"use server";

import { Resend } from "resend";
import { contactSchema, screenSubmission, type ContactInput } from "@/lib/contact-schema";
import { ContactEmail } from "@/emails/ContactEmail";
import { contact, siteConfig } from "@/data/content";

/** Error codes map to copy in `contact.errors` (CV-08). */
export type ContactErrorCode = "invalid" | "tooFast" | "failed";

export type ContactResult = { ok: true } | { ok: false; code: ContactErrorCode };

export async function sendContactMessage(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, code: "invalid" };

  const screen = screenSubmission(parsed.data);
  // Honeypot filled: a bot. Pretend success, send nothing.
  if (screen === "spam") return { ok: true };
  if (screen === "tooFast") return { ok: false, code: "tooFast" };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, code: "failed" };

  const { name, email, budget, projectType, message } = parsed.data;
  // Only a known engagement label reaches the subject line.
  const engagement = Object.values(contact.plans).some((p) => p.label === parsed.data.engagement)
    ? parsed.data.engagement
    : undefined;

  try {
    const resend = new Resend(apiKey);
    // Resend's shared test sender only delivers to the Resend account owner.
    // Set CONTACT_FROM_EMAIL to an address on a domain verified in Resend
    // (e.g. "Portfolio <contact@vectanix.com>") for reliable delivery.
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: siteConfig.email,
      replyTo: email,
      subject: `New inquiry from ${name}: ${engagement ? `${engagement}, ` : ""}${projectType}`,
      react: ContactEmail({ name, email, budget, projectType, message, engagement }),
    });
    return error ? { ok: false, code: "failed" } : { ok: true };
  } catch {
    return { ok: false, code: "failed" };
  }
}
