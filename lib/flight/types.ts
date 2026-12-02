/**
 * The Flight — content contract.
 *
 * <FlightStage> renders /work (/about has a static timeline since FL-19).
 * Everything the canvas + cards need is on the
 * item, so a beacon can carry its own item reference and never index back into
 * a shared array that could be swapped mid-frame (the dataset-swap crash class
 * called out in the port brief).
 */

/** Discriminator for the two card shapes. */
export type FlightVariant = "deep" | "log";

type FlightItemBase = {
  /** Stable, unique across BOTH datasets — used for DOM ids and deep links. */
  id: string;
  /** "01".."09" — rendered at the beacon and in the rail. */
  num: string;
  /** Mono eyebrow, e.g. "AI & AGENTS · DEEP DIVE". */
  tag: string;
  title: string;
  /** Filter key. "All" always matches; undefined items never match a filter. */
  category?: string;
  /**
   * Relationship keys. Two nearby stations that share one get a faint arc drawn
   * between them in the canvas — the Constellation Spine knowledge-graph idea
   * from the old timeline, carried into the flight. Category on /work.
   * Omit to draw no arcs.
   */
  links?: readonly string[];
};

/** Large /work card: metric + label + description + case-study link. */
export type FlightDeepItem = FlightItemBase & {
  variant: "deep";
  /** Headline number, e.g. "90%" — deep cards are metric-led, so it is required. */
  metric: string;
  metricLabel: string;
  description: string;
  href: string;
  /** Right-aligned meta line, e.g. "5 SECTIONS · 2025". */
  meta: string;
};

/** Compact /work card: one line + metric. */
export type FlightLogItem = FlightItemBase & {
  variant: "log";
  /**
   * OPTIONAL on purpose. Not every project has a quantified outcome (CinqCare
   * has none in the source resume, per data/content.ts), and a card is better
   * with an empty metric slot than with an invented number or a paragraph
   * crammed into a numeral slot. The slot collapses when this is absent.
   */
  metric?: string;
  /** What the metric measures, e.g. "Faster turnaround". Shown in the list (FL-05). */
  metricLabel?: string;
  description: string;
  href: string;
};

export type FlightItem = FlightDeepItem | FlightLogItem;

/** Category-filter config for /work. `options[0]` is the neutral "show all" key. */
export type FlightFilter = {
  options: readonly string[];
  /** aria-label prefix for the filter group. */
  label: string;
};
