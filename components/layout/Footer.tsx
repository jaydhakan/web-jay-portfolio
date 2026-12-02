import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, UpworkIcon, WhatsAppIcon } from "@/components/ui/BrandIcon";
import { IconButton } from "@/components/ui/IconButton";
import { NavLink } from "@/components/ui/NavLink";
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
            className="inline-block rounded-lg focus-visible:outline-offset-4"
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
              className="inline-flex items-center gap-3 rounded-full"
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
            <NavLink href={`mailto:${siteConfig.email}`} className="mt-2 font-mono">
              {/* ScrambleText is aria-hidden; this carries the name. */}
              <span className="sr-only">Email {siteConfig.email}</span>
              <ScrambleText text={siteConfig.email} />
            </NavLink>
            <div className="mt-6 -ml-2.5 flex items-center gap-1">
              <IconButton href={siteConfig.githubUrl} external label="GitHub profile">
                <GitHubIcon />
              </IconButton>
              <IconButton href={siteConfig.linkedinUrl} external label="LinkedIn profile">
                <LinkedInIcon />
              </IconButton>
              <IconButton href={siteConfig.upworkUrl} external label="Upwork profile">
                <UpworkIcon />
              </IconButton>
              <IconButton href={siteConfig.whatsappUrl} external label="Message on WhatsApp">
                <WhatsAppIcon />
              </IconButton>
              <IconButton href={`mailto:${siteConfig.email}`} label={`Email ${siteConfig.email}`}>
                <Mail />
              </IconButton>
            </div>
          </div>

          <div className="flex items-start justify-between gap-10 md:justify-end md:gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-1 md:gap-3">
              {footerNav.map((link) => (
                <NavLink key={link.href} href={link.href} className="md:py-1.5">
                  {link.label}
                </NavLink>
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
                <NavLink key={link.href} href={link.href} className="py-2 text-xs">
                  {link.label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
