/**
 * Reading-progress hairline at the top of the viewport, for long reads only
 * (case studies, notes). Pure CSS scroll-driven animation (`.scroll-progress`
 * in globals.css): no scroll listener, no layout reads (HM-54). Not rendered on
 * home or the Flight pages (FL-15), and hidden where scroll timelines are
 * unsupported.
 */
export function ScrollProgress() {
  return (
    <div
      aria-hidden
      className="scroll-progress fixed inset-x-0 top-0 z-(--z-progress) h-0.5 bg-accent"
    />
  );
}
