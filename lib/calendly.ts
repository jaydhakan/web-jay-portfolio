/**
 * Lazy Calendly loader. Nothing from Calendly is requested until a visitor
 * clicks a booking button or the /contact calendar scrolls near the viewport. If the script can't load, callers fall
 * back to opening the plain booking link in a new tab.
 */

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";
const STYLE_HREF = "https://assets.calendly.com/assets/external/widget.css";
// Short enough that the new-tab fallback still runs inside the click's user
// activation window, so popup blockers let it through.
const LOAD_TIMEOUT_MS = 4000;

type CalendlyApi = {
  initPopupWidget: (opts: { url: string }) => void;
  closePopupWidget: () => void;
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyApi;
  }
}

/** Site palette (hex twins of the tokens in app/globals.css). Calendly only
    applies these on plans that allow colour customisation; otherwise they are
    ignored and the default theme shows. */
const THEME = {
  background_color: "14141c", // --surface
  text_color: "ebecfa", // --ink
  primary_color: "4356ee", // --accent-solid
};

/** Booking URL with the dark theme. Calendly's own cookie (GDPR) banner stays
    on: it sets third-party cookies (Q6, CV-33). */
export function themedBookingUrl(url: string): string {
  const u = new URL(url);
  for (const [k, v] of Object.entries(THEME)) u.searchParams.set(k, v);
  return u.toString();
}

let pending: Promise<CalendlyApi> | null = null;

export function loadCalendly(): Promise<CalendlyApi> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (pending) return pending;

  pending = new Promise<CalendlyApi>((resolve, reject) => {
    if (!document.querySelector(`link[href="${STYLE_HREF}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = STYLE_HREF;
      document.head.appendChild(link);
    }
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    const timer = window.setTimeout(() => fail(new Error("Calendly timed out")), LOAD_TIMEOUT_MS);
    function fail(err: Error) {
      window.clearTimeout(timer);
      script.remove();
      pending = null; // allow a retry on the next click
      reject(err);
    }
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.Calendly) resolve(window.Calendly);
      else fail(new Error("Calendly missing after load"));
    };
    script.onerror = () => fail(new Error("Calendly failed to load"));
    document.head.appendChild(script);
  });
  return pending;
}

/**
 * Opens Calendly's popup and patches its keyboard/screen-reader gaps: the
 * overlay gets dialog semantics, the close "button" (a bare div) becomes a
 * real focusable button that takes initial focus, Escape closes it, the page
 * behind is `inert` while it is open (CV-32), and focus returns to the trigger
 * when the popup goes away.
 */
export function openCalendlyPopup(calendly: CalendlyApi, url: string, opts: { label: string; closeLabel: string; trigger?: HTMLElement | null }) {
  calendly.initPopupWidget({ url: themedBookingUrl(url) });
  const overlay = document.querySelector<HTMLElement>(".calendly-overlay");
  if (!overlay) return;

  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", opts.label);

  // Make everything beside the popup inert (header, main, footer, skip links),
  // so neither Tab nor a screen reader's virtual cursor escapes the dialog.
  const inerted = Array.from(document.body.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement && !el.contains(overlay) && !el.inert,
  );
  for (const el of inerted) el.inert = true;

  const iframe = overlay.querySelector<HTMLIFrameElement>("iframe");
  const close = overlay.querySelector<HTMLElement>(".calendly-popup-close");
  if (close) {
    close.setAttribute("role", "button");
    close.setAttribute("tabindex", "0");
    close.setAttribute("aria-label", opts.closeLabel);
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      calendly.closePopupWidget();
    } else if (e.target === close && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      calendly.closePopupWidget();
    } else if (e.key === "Tab" && e.target === close && !e.shiftKey) {
      // Keep Tab inside the dialog: from the close button back to the calendar.
      e.preventDefault();
      iframe?.focus();
    }
  };
  document.addEventListener("keydown", onKey, true);
  iframe?.setAttribute("title", opts.label);
  // Start on the close button: Escape and Enter work from here, and Tab moves
  // into the calendar. (Keys pressed inside Calendly's iframe never reach us.)
  (close ?? iframe)?.focus();

  const mo = new MutationObserver(() => {
    if (overlay.isConnected) return;
    mo.disconnect();
    document.removeEventListener("keydown", onKey, true);
    for (const el of inerted) el.inert = false;
    opts.trigger?.focus();
  });
  mo.observe(overlay.parentNode ?? document.body, { childList: true });
}
