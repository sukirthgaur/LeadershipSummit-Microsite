"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sessions", href: "/sessions" },
  { label: "Itinerary", href: "/itinerary" },
  { label: "Guests & Speakers", href: "/speakers" },
  { label: "FAQs", href: "/faq" },
];

const Wordmark = () => (
  <a
    href="https://www.botconsulting.io/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex shrink-0 items-center"
  >
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src="/assets/bot-logo-dark.svg"
      alt="BOT Consulting"
      className="h-9 md:h-10 w-auto transition-opacity hover:opacity-85"
    />
  </a>
);

export default function Navbar() {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for subtle frosted navbar transition
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.removeAttribute("open");
    }
  }, [pathname]);

  const closeMobileMenu = () => {
    if (detailsRef.current) {
      detailsRef.current.removeAttribute("open");
    }
  };

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href.startsWith("/#")) {
      return false;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      className={`fixed top-0 left-0 z-100 w-full border-b transition-all duration-300 ease-out ${
        scrolled
          ? "border-teal-dark/8 bg-white/45 shadow-[0_6px_28px_rgba(24,57,68,0.05)] backdrop-blur-md"
          : "pointer-events-none border-transparent bg-transparent backdrop-blur-none"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-6 transition-all duration-300 ease-out ${
          scrolled ? "py-3.5" : "py-5"
        }`}
      >
        <div className="pointer-events-auto">
          <Wordmark />
        </div>

        {/* Centered floating white navigation pill */}
        <div className="pointer-events-auto hidden items-center gap-1.5 rounded-full border border-teal-dark/6 bg-white/95 p-2.5 shadow-[0_12px_40px_rgba(24,57,68,0.08)] backdrop-blur-md lg:flex">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                data-spy={
                  link.href === "/"
                    ? "hero"
                    : link.href.startsWith("/#")
                      ? link.href.slice(2)
                      : undefined
                }
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-5 py-2.5 text-[0.78rem] tracking-[0.06em] whitespace-nowrap uppercase transition-all duration-300 ${
                  active
                    ? "bg-[#e5f0f2] font-semibold text-teal-dark"
                    : "font-normal text-ink/75 hover:bg-[#e5f0f2]/55 hover:text-teal-dark"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className="ml-1.5 rounded-full bg-teal-dark px-7 py-2.5 text-[0.78rem] font-medium tracking-[0.06em] whitespace-nowrap text-white uppercase transition-colors duration-300 hover:bg-teal-base"
          >
            Contact Us
          </Link>
        </div>

        {/* Spacer to keep pill visually centered on desktop */}
        <div className="hidden w-36 lg:block" aria-hidden="true" />

        {/* Mobile actions */}
        <div className="pointer-events-auto flex items-center gap-3 lg:hidden">
          <Link
            href="/#contact"
            className="rounded-full bg-teal-dark px-4 py-2 text-micro font-semibold tracking-normal whitespace-nowrap text-white uppercase transition-colors duration-300 hover:bg-teal-base"
          >
            Contact Us
          </Link>

          <details ref={detailsRef} className="relative">
            <summary className="flex cursor-pointer list-none items-center rounded-full border border-teal-dark/10 bg-white p-2 text-teal-dark shadow-sm [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Menu</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <path d="M3.5 7.5h17M3.5 12h17M3.5 16.5h17" />
              </svg>
            </summary>
            <div className="card-xl absolute top-full right-0 mt-3 flex w-60 flex-col border border-teal-dark/10 bg-white py-2 shadow-xl">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    aria-current={active ? "page" : undefined}
                    className={`px-5 py-3 text-small transition-colors ${
                      active
                        ? "bg-panel-cyan/60 text-teal-dark font-semibold border-l-2 border-teal-dark"
                        : "font-medium text-ink/80 hover:bg-panel-cyan/30 hover:text-teal-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
