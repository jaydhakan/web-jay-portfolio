import * as z from "zod/mini";

// zod/mini: the same validation core with a tree-shakable functional API, so
// the client form ships far less of Zod. No eval-based JIT: the site's CSP has
// no 'unsafe-eval', and Zod's `Function("")` capability probe would otherwise
// log a CSP violation.
z.config({ jitless: true });

/** Shared by the client form and the server action so rules never drift. */
export const contactSchema = z.object({
  name: z.string().check(z.minLength(2, "Please tell me your name.")),
  email: z.email("Enter a valid email address."),
  budget: z.string().check(z.minLength(1, "Pick a budget range.")),
  projectType: z.string().check(z.minLength(1, "Pick a project type.")),
  message: z
    .string()
    .check(z.minLength(20, "Give me at least a couple of sentences about the project.")),
  /** Honeypot: humans never see or fill this. */
  website: z.optional(z.string()),
});

export type ContactInput = z.infer<typeof contactSchema>;
