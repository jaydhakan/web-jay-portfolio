import * as z from "zod/mini";

// zod/mini: the same validation core with a tree-shakable functional API, so
// the client form ships far less of Zod. No eval-based JIT: the site's CSP has
// no 'unsafe-eval', and Zod's `Function("")` capability probe would otherwise
// log a CSP violation.
z.config({ jitless: true });

export const MESSAGE_MIN = 20;

/** Faster than this from form render to submit is a script, not a person.
    Answered with "send it again", never a silent drop (CV-15). */
export const MIN_FILL_MS = 3000;

/** Shared by the client form and the server action so rules never drift. */
export const contactSchema = z.object({
  name: z.string().check(z.minLength(2, "Please tell me your name.")),
  // Empty and malformed get different messages (CV-L1).
  email: z.email({
    error: (iss) => (iss.input === "" ? "Enter your email." : "Enter a valid email address."),
  }),
  budget: z.string().check(z.minLength(1, "Pick a budget range.")),
  projectType: z.string().check(z.minLength(1, "Pick a project type.")),
  message: z
    .string()
    .check(z.minLength(MESSAGE_MIN, "Give me at least a couple of sentences about the project.")),
  /** Honeypot: humans never see or fill this. Not named like a real field, so
      autofill and password managers leave it alone (CV-15). */
  hp_ref: z.optional(z.string()),
  /** The /services engagement the visitor came from (?plan=), if any. */
  engagement: z.optional(z.string().check(z.maxLength(60))),
  /** Milliseconds from form render to submit. */
  elapsedMs: z.optional(z.number()),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Bot screening on already-valid input: a filled honeypot is dropped
    silently; a too-fast submit is asked to resend. */
export function screenSubmission(data: Pick<ContactInput, "hp_ref" | "elapsedMs">): "ok" | "spam" | "tooFast" {
  if (data.hp_ref) return "spam";
  if (data.elapsedMs !== undefined && data.elapsedMs < MIN_FILL_MS) return "tooFast";
  return "ok";
}
