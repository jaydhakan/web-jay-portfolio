import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, UpworkIcon, WhatsAppIcon } from "@/components/ui/BrandIcon";
import { SlideText } from "@/components/ui/SlideText";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { KineticHeadline } from "@/components/ui/KineticHeadline";
import { notesCopy, siteConfig, profile, privacyPolicy, termsOfUse } from "@/data/content";

const baseFooterNav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

/** Legal pages appear here only once published (data/content.ts). */
const legalNav = [
  { label: privacyPolicy.title, href: "/privacy", published: privacyPolicy.published },
  { label: termsOfUse.title, href: "/terms", published: termsOfUse.published },
].filter((l) => l.published);

const iconLinkClasses =
  "inline-flex size-11 items-center justify-center rounded-full text-ink-dim transition-[color,background-color,scale] duration-(--duration-spring) ease-spring " +
  "active:scale-90 active:duration-100 hover:bg-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

/** `showNotes`: the Notes link appears only once a note is visible. */
export function Footer({ showNotes = false }: { showNotes?: boolean }) {
  const footerNav = showNotes
    ? [...baseFooterNav.slice(0, 3), { label: notesCopy.navLabel, href: "/notes" }, baseFooterNav[3]]
    : baseFooterNav;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-14 border-b border-line pb-12">
          <Link
            href="/contact"
            aria-label={siteConfig.footerCta}
            className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
          >
            <KineticHeadline
              text={siteConfig.footerCta}
              className="block max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink transition-colors duration-300 hover:text-accent sm:text-5xl lg:text-6xl"
            />
          </Link>
        </div>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <Image
                src={profile.photo}
                alt=""
                width={32}
                height={32}
                className="size-8 rounded-full object-cover ring-1 ring-line-control"
              />
              <span className="text-sm font-semibold text-ink">Jay Dhakan</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">
              {siteConfig.role}. {profile.location}.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={`Email ${siteConfig.email}`}
              className="mt-2 inline-flex items-center py-2.5 font-mono text-sm text-ink-dim transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <ScrambleText text={siteConfig.email} />
            </a>
            <div className="mt-6 -ml-2.5 flex items-center gap-1">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={iconLinkClasses}
              >
                <GitHubIcon className="size-[18px]" />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={iconLinkClasses}
              >
                <LinkedInIcon className="size-[18px]" />
              </a>
              <a
                href={siteConfig.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Upwork profile"
                className={iconLinkClasses}
              >
                <UpworkIcon className="size-[18px]" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className={iconLinkClasses}
              >
                <WhatsAppIcon className="size-[18px]" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={`Email ${siteConfig.email}`}
                className={iconLinkClasses}
              >
                <Mail aria-hidden className="size-[18px]" />
              </a>
            </div>
          </div>

          <div className="flex items-start justify-between gap-10 md:justify-end md:gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-1 md:gap-3">
              {footerNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex w-fit items-center py-2.5 text-sm text-ink-dim md:py-1.5 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <SlideText>{link.label}</SlideText>
                </Link>
              ))}
            </nav>
            {siteConfig.isAvailable && <AvailabilityBadge />}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-dim">
            &copy; {year} {siteConfig.name}. {siteConfig.footerCredit}
          </p>
          {legalNav.length > 0 && (
            <nav aria-label="Legal" className="-my-2 flex gap-5">
              {legalNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded py-2 text-xs text-ink-dim transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
