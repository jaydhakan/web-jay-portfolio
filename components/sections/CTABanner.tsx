import { sections, siteConfig, uiCopy } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/booking/BookingButton";
import { FadeUp } from "@/components/motion/FadeUp";

export function CTABanner() {
  const banner = sections.ctaBanner;

  return (
    <section className="relative isolate overflow-hidden border-t border-line section-y">
      {/* Two static corner radials (HM-47: the drift loop was cut). Corner-anchored
          so the central text column stays low-accent and high-contrast; one on mobile. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 overflow-hidden"
        style={{ background: "var(--base)" }}
      >
        <div
          className="absolute -left-[12%] -top-[20%] h-[720px] w-[720px]"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, oklch(63% 0.21 272 / 18%) 0%, oklch(63% 0.21 272 / 9%) 38%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-[24%] -right-[10%] hidden h-[640px] w-[640px] sm:block"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, oklch(54% 0.215 272 / 13%) 0%, oklch(54% 0.215 272 / 6%) 40%, transparent 72%)",
          }}
        />
      </div>
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-h2 font-bold text-ink">{banner.heading}</h2>
        <FadeUp stagger>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
            {banner.subheading}
          </p>
          {/* Booking primary, the form secondary (HM-48), as in the hero. */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            {siteConfig.bookingUrl ? (
              <>
                <BookingButton size="lg" className="w-full sm:w-auto" />
                <Button href={banner.cta.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                  {banner.cta.label}
                </Button>
              </>
            ) : (
              <Button href={banner.cta.href} size="lg" withArrow className="w-full sm:w-auto">
                {banner.cta.label}
              </Button>
            )}
          </div>
          <p className="mt-6 text-sm text-ink-dim">
            {banner.altContact}{" "}
            <a href={`mailto:${siteConfig.email}`} className="link-inline font-medium">
              {siteConfig.email}
            </a>
            {" · "}
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-inline font-medium"
            >
              {banner.whatsappLabel}
              <span className="sr-only"> {uiCopy.newTab}</span>
            </a>
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
