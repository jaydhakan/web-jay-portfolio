import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { privacyPolicy } from "@/data/content";
import { pageMetadata } from "@/lib/site";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = privacyPolicy.published
  ? pageMetadata({ path: "/privacy", title: privacyPolicy.title, description: privacyPolicy.description })
  : { robots: { index: false } };

/** Draft until `privacyPolicy.published` is true in data/content.ts; 404 until then. */
export default function Page() {
  if (!privacyPolicy.published) notFound();
  return <LegalPage page={privacyPolicy} />;
}
