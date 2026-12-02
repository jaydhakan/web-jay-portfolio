import { DescentArena } from "@/components/hero/DescentArena";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Testimonials } from "@/components/sections/Testimonials";
import { BentoCapabilities } from "@/components/sections/BentoCapabilities";
import { Process } from "@/components/sections/Process";
import { CTABanner } from "@/components/sections/CTABanner";

/* Home order (§7): hero (client names folded in) → selected work → results →
   testimonials → what I build → process → CTA. */
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      {/* After <Hero/> so its Pause toggle follows the hero copy in tab order; the canvas itself is fixed behind the page. */}
      <DescentArena />
      <FeaturedWork />
      <ImpactStats />
      <Testimonials />
      <BentoCapabilities />
      <Process />
      <CTABanner />
    </main>
  );
}
