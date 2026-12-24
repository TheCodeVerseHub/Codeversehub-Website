import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShinyText from "@/components/ShinyText";
import { events, pastEvents, type CommunityEvent } from "@/lib/events";
import { LINKS } from "@/lib/constants";
import {
  ArrowLeft,
  Calendar,
  Code2,
  ExternalLink,
  MessageCircle,
  Mic,
  Presentation,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Events & Workshops",
  description:
    "Upcoming workshops, code review sessions, hackathons and community calls from The CodeVerse Hub.",
  alternates: { canonical: "/events" },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

const formats = [
  {
    icon: Presentation,
    title: "Workshops",
    description:
      "Live, hands-on sessions on a tool or topic, usually with a small task to try right after.",
  },
  {
    icon: Code2,
    title: "Code review sessions",
    description:
      "Bring a pull request or a snippet and get line-by-line feedback in a voice call.",
  },
  {
    icon: Mic,
    title: "Community calls",
    description:
      "Open conversations about projects, contributions and what the community should build next.",
  },
];

function EventCard({ event }: { event: CommunityEvent }) {
  return (
    <article className="card p-6 flex flex-col">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[0.625rem] font-mono uppercase tracking-widest text-[#3b82f6] border border-[#3b82f6]/30 px-2 py-0.5">
          {event.kind}
        </span>
        <span className="text-[0.75rem] font-mono text-[#666666]">
          {formatDate(event.date)} · {formatTime(event.date)}
        </span>
      </div>
      <h3 className="font-heading text-base font-semibold text-white mb-2">
        {event.title}
      </h3>
      <p className="text-[0.8125rem] text-[#666666] leading-relaxed flex-1">
        {event.description}
      </p>
      <div className="mt-4 pt-4 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-3">
        <span className="text-[0.75rem] text-[#afafaf]">{event.location}</span>
        {event.link ? (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[0.75rem] text-white hover:text-[#3b82f6] transition-colors duration-150"
          >
            Join session <ExternalLink className="w-3 h-3" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="section-spacing pt-28 md:pt-32">
          <div className="section-container">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors duration-150 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <header className="text-center max-w-2xl mx-auto mb-12">
              <span className="section-label mb-6">Events</span>
              <h1 className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4 mt-5">
                <ShinyText
                  text="Events & workshops"
                  shineColor="#fefefe"
                  color="#fefefe"
                  speed={5}
                  spread={150}
                  direction="left"
                  yoyo={true}
                />
              </h1>
              <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                Live sessions run by maintainers and community members. Join in
                voice, ask questions and build along.
              </p>
            </header>

            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-xl font-semibold text-white mb-5 text-center">
                Upcoming
              </h2>
              {events.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-[#1a1a1a] p-10 md:p-14 text-center">
                  <Calendar className="w-6 h-6 text-white/20 mx-auto mb-5" />
                  <p className="text-white/50 text-base md:text-lg leading-relaxed">
                    No sessions are scheduled right now. The next workshop will
                    be announced on Discord first.
                  </p>
                  <a
                    href={LINKS.DISCORD}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary h-10 px-6 text-[0.8125rem] mt-8"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Join the Discord
                  </a>
                </div>
              )}

              {pastEvents.length > 0 && (
                <div className="mt-14">
                  <h2 className="font-heading text-xl font-semibold text-white mb-5 text-center">
                    Past sessions
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {pastEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-3 mt-14">
                {formats.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="card p-6">
                      <div className="w-10 h-10 flex items-center justify-center mb-4 border border-[#1a1a1a] bg-[rgba(255,255,255,0.04)]">
                        <Icon className="w-5 h-5 text-[#3b82f6]" />
                      </div>
                      <h3 className="font-heading text-sm font-semibold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[0.8125rem] text-[#666666] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="text-center mt-10">
                <a
                  href={`${LINKS.EMAIL}?subject=${encodeURIComponent("Workshop idea for The CodeVerse Hub")}`}
                  className="btn-secondary h-10 px-6 text-[0.8125rem]"
                >
                  Want to host a session? Contact us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
