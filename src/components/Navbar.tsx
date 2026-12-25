"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Github, Search } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { LINKS } from "@/lib/constants";

/* The reference design's link labels, mapped onto the existing site's routes. */
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contributing", label: "Contribute" },
  { href: "/case-studies", label: "How we build" },
  { href: "/resources", label: "Resources" },
  { href: "/team", label: "Community" },
];

/* Secondary pages grouped under the "More" dropdown. */
const moreLinks = [
  { href: "/pages", label: "All Pages" },
  { href: "/events", label: "Events" },
  { href: "/showcase", label: "Showcase" },
  { href: "/changelog", label: "Changelog" },
  { href: "/stats", label: "Open-source Stats" },
  { href: "/join-organization", label: "Join the Organization" },
  { href: "/pages/faq", label: "FAQ" },
  { href: "/pages/rules", label: "Rules" },
  { href: "/pages/code-of-conduct", label: "Code of Conduct" },
  { href: "/pages/hall-of-fame", label: "Hall of Fame" },
  { href: "/pages/moderation-guide", label: "Moderation Guide" },
  { href: "/ban-appeal", label: "Ban Appeal" },
  { href: "/pages/privacy-policy", label: "Privacy Policy" },
  { href: "/pages/security-notice", label: "Security Notice" },
];

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState("--:--");
  const [date, setDate] = useState("—");
  const moreRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase());
      setDate(d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
    };
    updateClock();
    const clockTimer = window.setInterval(updateClock, 15000);

    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
      if (navRef.current && !navRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
        if (navRef.current?.contains(document.activeElement)) burgerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearInterval(clockTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`cvh-nav${scrolled ? " scrolled" : ""}${mobileOpen ? " open" : ""}`}
      id="nav"
    >
      <Link href="/" className="cvh-nav-logo">
        <Image src="/logo.png" alt="" width={30} height={30} />
        <span>The CodeVerse Hub</span>
      </Link>

      <nav className="cvh-nav-links" id="navLinks" aria-label="Main navigation">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={pathname === link.href ? "active" : undefined}
            aria-current={pathname === link.href ? "page" : undefined}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        <div className={`cvh-nav-more${moreOpen ? " open" : ""}`} ref={moreRef}>
          <button
            type="button"
            className="cvh-more-btn"
            aria-expanded={moreOpen}
            aria-haspopup="true"
            onClick={() => setMoreOpen((open) => !open)}
          >
            More
            <ChevronDown className="cvh-more-chevron" aria-hidden="true" />
          </button>
          <div className="cvh-more-menu" role="menu">
            {moreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                className={pathname === link.href ? "active" : undefined}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => {
                  setMoreOpen(false);
                  setMobileOpen(false);
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="cvh-nav-actions">
        <button
          type="button"
          className="cvh-icon-btn"
          aria-label="Search the site (Ctrl+K)"
          title="Search (Ctrl+K)"
          onClick={() => window.dispatchEvent(new Event("cvh:open-search"))}
        >
          <Search className="w-4 h-4" />
        </button>
        <div className="cvh-nav-clock">
          <span className="muted">Local time</span>
          <b>{time}</b>
          <span className="sep" />
          <span>{date}</span>
        </div>

        <a
          className="cvh-icon-btn"
          href={LINKS.GITHUB_ORG}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub organization"
          title="GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          className="cvh-icon-btn"
          href={LINKS.DISCORD}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join our Discord"
          title="Discord"
        >
          <DiscordIcon className="w-4 h-4" />
        </a>
        <ThemeToggle />
      </div>

      <button
        className="cvh-nav-burger"
        type="button"
        ref={burgerRef}
        aria-controls="navLinks"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
