"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/home/Hero";
import Contributors from "@/components/home/Contributors";
import TechMarquee from "@/components/home/TechMarquee";
import CommunityStats from "@/components/home/CommunityStats";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import GitHubActivity from "@/components/home/GitHubActivity";
import CommunityPillars from "@/components/home/CommunityPillars";
import DiscordSection from "@/components/home/DiscordSection";
import CommunityShowcase from "@/components/home/CommunityShowcase";
import OpenSourceJourney from "@/components/home/OpenSourceJourney";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import JoinCTA from "@/components/home/JoinCTA";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="bg-[#050505]">
      <Navbar />
      <Hero />

      {/* ─── MAIN CONTENT ──────────────────────────────── */}
      <main>
        {/* Remove unnecessary fade animations and keep only what communicates */}
        <CommunityStats />
        <FeaturedProjects />
        <GitHubActivity />
        <CommunityPillars />
        <DiscordSection />
        <CommunityShowcase />
        <OpenSourceJourney />
        <Testimonials />
        <Contributors />
        <FAQ />
        <JoinCTA />
        <ContactSection />
      </main>

        <Footer />
    </div>
  );
}
