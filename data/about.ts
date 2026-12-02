/**
 * /about career timeline (FL-19, Q1: a static vertical timeline replaced the
 * second Flight).
 *
 * DERIVED, not duplicated: the milestones live in data/content.ts `timeline`;
 * this file only numbers them and holds the section copy.
 */
import { sections, timeline, type TimelineEntry } from "@/data/content";

export type AboutTimelineItem = TimelineEntry & {
  /** Stable id, also the list key. */
  id: string;
};

/** The milestones, oldest first. */
export const aboutTimeline: AboutTimelineItem[] = timeline.map((entry, i) => ({
  ...entry,
  id: `milestone-${i + 1}`,
}));

export const aboutTimelineCopy = {
  eyebrow: sections.aboutPage.storyEyebrow,
  heading: "From first pipeline to AI Lead.",
  blurb: "The career so far, milestone by milestone.",
} as const;
