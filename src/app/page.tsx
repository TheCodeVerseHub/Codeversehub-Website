"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/home/Hero";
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
        <FeaturedProjects />
        <GitHubActivity />
        <CommunityPillars />
        <DiscordSection />
        <CommunityShowcase />
        <CommunityPartners />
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
