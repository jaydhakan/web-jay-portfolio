/**
 * /notes articles. Typed data rather than MDX: no extra build dependency, the
 * same content rules as data/content.ts (real figures only, no client names
 * beyond the allowed five, no confidential detail), and the draft flag and
 * metadata are type-checked.
 *
 * Drafts (`published: false`) render only under `next dev`, with a banner;
 * production builds never list, render or link them. Before publishing a note,
 * set `published: true` and `date` (ISO, the day it goes live), and resolve
 * every "[JAY: …]" marker in its body.
 *
 * Every figure below comes from the matching case study in data/content.ts.
 * No em dashes in copy; en dashes only in number ranges.
 */

export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Note = {
  slug: string;
  title: string;
  /** One or two sentences: card text, meta description and OG description. */
  description: string;
  published: boolean;
  /** ISO date it went live. Required once published (checked at build). */
  date: string;
  /** ISO date of a meaningful revision, if any. */
  updated?: string;
  /** Slug of the case study this note is drawn from. */
  projectSlug: string;
  /** Headline figure for the share card, from that case study. */
  metric: { value: string; label: string };
  body: NoteBlock[];
};

export const notes: Note[] = [
  // ───────────────────────────────────────────────────────────────── 1 ──
  {
    slug: "scoring-every-sales-call-with-evidence-backed-llm-grading",
    title: "Scoring 100% of sales calls with evidence-backed LLM grading",
    description:
      "How a travel agency went from a supervisor sampling under 2% of calls to every call scored on 21 parameters, and why every score has to quote the transcript.",
    published: false,
    date: "",
    projectSlug: "travel-agency-ai-platform",
    metric: { value: "100%", label: "of calls QA-scored, from ~2%" },
    body: [
      {
        type: "p",
        text: "At a global travel agency, call quality was measured by a supervisor listening to a handful of calls a week. That is under 2% coverage, with no consistency between reviewers and no trend data. An agent could have a bad month and nobody would know until a customer complained.",
      },
      {
        type: "p",
        text: "Scoring every call with an LLM is the obvious move. The hard part is not getting a score out of a model. It is getting a score that a supervisor will act on and an agent will accept when it goes against them.",
      },
      { type: "h2", text: "A score is only useful if it survives a dispute" },
      {
        type: "p",
        text: "The rubric has 21 parameters. [JAY: name two or three real ones, if that's not confidential.] For each one the model returns three things: a score, a verbatim quote from the transcript that justifies it, and a short explanation.",
      },
      {
        type: "p",
        text: "The quote is the important part. It is checked against the transcript, so a score cannot rest on something the agent never said. When an agent disputes a score, the conversation is about a line they can read, not about what the model \"thought\". [JAY: what happens when a quote fails validation: re-ask, mark the parameter unscored, or flag for review?]",
      },
      {
        type: "p",
        text: "This also changes how you debug the grader. A wrong score with a real quote is a rubric problem. A wrong score with a quote that is not in the transcript is a model problem. Without evidence, both look the same.",
      },
      { type: "h2", text: "One call, twenty-one calls, or something in between" },
      {
        type: "p",
        text: "There are two easy ways to run 21 parameters, and both are wrong at this volume.",
      },
      {
        type: "ul",
        items: [
          "One evaluation call for the whole rubric is cheap, but it asks one response to hold 21 scores, 21 quotes and 21 explanations. Long multi-part answers tend to get sloppier towards the end, and one malformed response loses every score in it.",
          "One call per parameter is clean, but it sends the full transcript 21 times. Most of the cost is the same transcript tokens, paid for again and again.",
        ],
      },
      {
        type: "p",
        text: "The parameters are grouped instead: related ones share an evaluation call, so there are a few calls per transcript rather than one or twenty-one. [JAY: how many groups, and what they were grouped by.] Each call is small enough to stay focused and to fail on its own, and the transcript is sent a handful of times rather than 21.",
      },
      { type: "h2", text: "Pin the prompt and the model on every row" },
      {
        type: "p",
        text: "Every score row stores the prompt version and the model version that produced it. That sounds like bookkeeping, but trends depend on it. If the rubric wording changes on the 10th, a dip in an agent's scores on the 11th might be the agent or might be the prompt. With versions on every row you can compare like with like, re-run a period under a new prompt, and explain any number on the dashboard.",
      },
      { type: "h2", text: "Nightly, not live" },
      {
        type: "p",
        text: "Scoring runs as a nightly batch, not during the call. Quality review does not need to be real-time: a supervisor looks at trends by agent and by parameter, not at a single call as it happens. Batching keeps the pipeline simple and the cost predictable.",
      },
      { type: "h2", text: "What it bought" },
      {
        type: "ul",
        items: [
          "Coverage went from roughly 2% of calls to every call.",
          "Full QA costs about $13–17 a day in compute.",
          "Supervisors get per-agent and per-parameter trends instead of anecdotes, and each score links to the line that earned it.",
        ],
      },
      {
        type: "p",
        text: "The general lesson: when an LLM's output will be used to judge a person, design for the argument first. Evidence that can be checked, versions that can be traced, and a structure that fails one small piece at a time.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────── 2 ──
  {
    slug: "why-the-payer-call-agent-never-gives-up-its-place-in-the-hold-queue",
    title: "Why the payer-call agent never gives up its place in the hold queue",
    description:
      "An outbound voice agent that chases denied medical claims. The design choice that mattered most: treat the queue position as the asset, and hand a human the call instead of hanging up.",
    published: false,
    date: "",
    projectSlug: "insurance-payer-call-agent",
    metric: { value: "~$2", label: "per payer call, vs $11 of staff time" },
    body: [
      {
        type: "p",
        text: "When an insurer denies a medical claim, the fix is usually a phone call. Someone navigates a phone tree, keys in identifiers, holds for 20–40 minutes, then spends about four minutes with a representative getting the denial reason and what to resubmit.",
      },
      {
        type: "p",
        text: "For a medical billing provider, that meant the most expensive people were paid to do the cheapest part of the job: waiting. Hold time was the biggest cost, at specialist rates. Each specialist could manage roughly 12–15 of these calls a day, so appeal windows expired and claims were written off.",
      },
      { type: "h2", text: "The asset is the queue position, not the call" },
      {
        type: "p",
        text: "An AI agent is good at the waiting and the phone tree. It is less certain at the conversation, and some representatives simply refuse to talk to an automated system.",
      },
      {
        type: "p",
        text: "The tempting design is: if the representative refuses, hang up and put the claim back in a human's queue. That throws away the 20–40 minutes the agent just spent on hold. The human starts again from the beginning.",
      },
      {
        type: "p",
        text: "So the agent never gives up its place. When a representative refuses, the agent bridges a billing specialist into the call it already waited for. The specialist skips the phone tree and the hold, and spends their time on the four minutes that need a person.",
      },
      { type: "h2", text: "A handoff has to finish before the representative hangs up" },
      {
        type: "p",
        text: "A refusal gives you seconds, not minutes. Two choices make the handoff fast enough:",
      },
      {
        type: "ul",
        items: [
          "Refusal is detected on partial transcripts, while the representative is still speaking, rather than after the full sentence is transcribed.",
          "The specialist is dialled in parallel with the agent's holding response. While the agent is asking the representative to stay on the line, the specialist's phone is already ringing.",
        ],
      },
      {
        type: "p",
        text: "When the specialist answers, the agent speaks a five-second brief [JAY: what the brief covers] and bridges them in. It then stays on the line as a silent assistant that can answer claim lookups, so the specialist is not hunting through the billing system mid-call.",
      },
      { type: "h2", text: "Know what you are listening to" },
      {
        type: "p",
        text: "On an open line, four states sound alike: the office is closed, you are in the queue, you have reached voicemail, or a live human has picked up. Getting this wrong is expensive in both directions. Mistake hold music for a human and the agent talks to nobody; mistake a human for hold music and the representative hangs up on silence. The agent classifies hold state explicitly across those four states rather than treating \"not silence\" as \"someone is there\".",
      },
      { type: "h2", text: "Configuration beats a clever model for phone trees" },
      {
        type: "p",
        text: "Phone-tree navigation is per-insurer configuration, not a general model that guesses which key to press. An unrecognised menu escalates to a human instead of guessing.",
      },
      {
        type: "p",
        text: "The reason is how failures show up. A wrong keypress does not fail at the keypress. It fails forty minutes later, in the wrong queue, with the wrong department. A guess that is right most of the time still costs a full hold cycle every time it is wrong, and nobody notices until the call is wasted.",
      },
      { type: "h2", text: "What it bought" },
      {
        type: "ul",
        items: [
          "About 30 minutes of specialist time saved per call.",
          "Roughly $2 per call against about $11 of staff time, a 5–6× cost reduction.",
          "Calls run in parallel, so a 300-claim backlog that took about 21 specialist-days cleared in under 3.",
        ],
      },
      {
        type: "p",
        text: "Each call ends with a structured write-back to the billing system (outcome, codes, next steps and the full transcript) and the claim queue is ordered by appeal deadline, so the claims closest to expiring are called first.",
      },
      {
        type: "p",
        text: "The general lesson: before automating a task, find out which part of it is expensive. Here it was the waiting, not the talking. The agent was designed to own the waiting completely and to hand over the talking without losing anything it had already paid for.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────── 3 ──
  {
    slug: "gates-not-averages-credit-scoring-for-smallholder-farms",
    title: "Gates, not averages: credit scoring for smallholder farms",
    description:
      "A 0–100 credit score for two-hectare farms built from open satellite, soil and climate data, and why hard conditions are named gates instead of terms in a weighted sum.",
    published: false,
    date: "",
    projectSlug: "farm-credit-risk-engine",
    metric: { value: "20–30×", label: "cheaper than an agronomist field visit" },
    body: [
      {
        type: "p",
        text: "A bank asked to lend against a two-hectare farm has almost nothing to underwrite: no credit record, often no formal land title, no financials and no repayment history. So it declines, demands collateral, or prices the loan out of reach.",
      },
      {
        type: "p",
        text: "The information that would help already exists in open satellite, soil and climate data. It is just not in a form a credit officer can use, or at the resolution of one small field. For an agri-fintech platform, the job was to turn that data into a score a lender could act on.",
      },
      { type: "h2", text: "Why a weighted average is the wrong shape" },
      {
        type: "p",
        text: "The default scoring model is a weighted sum: score each factor, multiply by a weight, add them up. It is easy to explain and easy to tune. It is also compensatory: a strong value in one factor makes up for a weak value in another.",
      },
      {
        type: "p",
        text: "For farm credit that is exactly wrong for some conditions. Excellent climate and high yield potential do not make up for a field that has no reliable water. A weighted sum would still give that field a respectable number, and the problem would be hidden inside it.",
      },
      { type: "h2", text: "Gates are named, and they cap the score" },
      {
        type: "p",
        text: "The engine scores soil, terrain and water, climate and yield-potential parameters into a 0–100 score, but soil and water conditions act as named gates. A gate can cap a field's score or disqualify it outright, and it says so. The lender API returns the full breakdown, so a credit officer sees which gate applied and why, not just a lower number.",
      },
      {
        type: "p",
        text: "This matters in practice: 12–18% of fields were caught by a soil or water condition that a weighted score would have averaged away.",
      },
      { type: "h2", text: "\"Insufficient data\" is an answer" },
      {
        type: "p",
        text: "When a critical input is missing, the engine returns \"insufficient data\" rather than a guess. A score that quietly imputes the missing soil reading looks just as confident as a real one, and the lender cannot tell them apart. Refusing to score is less convenient and much safer.",
      },
      { type: "h2", text: "Everything downstream depends on the field boundary" },
      {
        type: "p",
        text: "Every number in the score is computed over a field boundary. If the boundary includes half of the neighbour's plot or a patch of road, every downstream figure is wrong, and nothing in the score looks wrong.",
      },
      {
        type: "p",
        text: "Boundaries come from semantic segmentation on satellite composites, but the model proposes and the lender confirms. Low-confidence boundaries are drawn by hand in the lender app. A minute of human confirmation is cheap insurance on the one input everything else depends on.",
      },
      { type: "h2", text: "Let the model say \"I don't know\"" },
      {
        type: "p",
        text: "The same idea runs through the crop disease classifier. It is validated only on photos collected in the field, and it has an abstain path to a human agronomist. Out-of-distribution detection rejects photos that are not of a crop at all. A confident wrong diagnosis means the wrong chemical gets sprayed, so \"I'm not sure\" is a valid output.",
      },
      { type: "h2", text: "What it bought" },
      {
        type: "ul",
        items: [
          "A field assessment that cost $40–70 and half a day as an agronomist visit became a scored decision in under a minute, for about $1.50–2.50: 20–30× cheaper.",
          "12–18% of fields flagged by a named soil or water gate instead of being averaged into a passing score.",
          "Five ML models in the field layer: boundaries, crop type, in-season anomalies, yield and disease.",
        ],
      },
      {
        type: "p",
        text: "The general lesson: when some conditions are deal-breakers, model them as deal-breakers. Averages are for things that can trade off against each other. Gates are for things that cannot, and naming them is what makes the score explainable to the person who has to sign the loan.",
      },
    ],
  },
];
