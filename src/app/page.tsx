"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/home/Hero";
import CinemaBand from "@/components/home/CinemaBand";
import Contributors from "@/components/home/Contributors";
import CommunityStats from "@/components/home/CommunityStats";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import GitHubActivity from "@/components/home/GitHubActivity";
import CommunityPillars from "@/components/home/CommunityPillars";
import DiscordSection from "@/components/home/DiscordSection";
import CommunityShowcase from "@/components/home/CommunityShowcase";
import OpenSourceJourney from "@/components/home/OpenSourceJourney";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import CommunityPartners from "@/components/home/CommunityPartners";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative z-10">
      <Navbar />
      <Hero />

      <main>
        <CommunityStats />

        <CinemaBand
          id="chapter-workflow"
          chapter="01 · Open workflow"
          title="Every pull request lands in public."
          caption="Fork, branch, open a PR, and iterate with maintainers directly in the repository history."
          variant="branches"
          swellFreq={293.66}
        />

        <FeaturedProjects />
        <GitHubActivity />
        <CommunityPillars />

        <CinemaBand
          id="chapter-review"
          chapter="02 · Honest code review"
          title="Reviewed line by line before merge."
          caption="Constructive engineering feedback focused on clarity, performance, and maintainability—not gatekeeping."
          variant="review"
          swellFreq={329.63}
        />

        <DiscordSection />
        <CommunityShowcase />
        <CommunityPartners />

        <CinemaBand
          id="chapter-consistency"
          chapter="03 · Shipping together"
          title="Small fixes that compound over time."
          caption="Steady open-source contributions across Linux packages, bots, web apps, and developer tooling."
          variant="heatmap"
          swellFreq={392.0}
        />

        <OpenSourceJourney />
        <Testimonials />
        <Contributors />
        <FAQ />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
