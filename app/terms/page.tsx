import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { termsOfUse } from "@/data/content";
import { pageMetadata } from "@/lib/site";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = termsOfUse.published
  ? pageMetadata({ path: "/terms", title: termsOfUse.title, description: termsOfUse.description })
  : { robots: { index: false } };

/** Draft until `termsOfUse.published` is true in data/content.ts; 404 until then. */
export default function Page() {
  if (!termsOfUse.published) notFound();
  return <LegalPage page={termsOfUse} />;
}
