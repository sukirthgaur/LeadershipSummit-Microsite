import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Sessions", href: "/sessions" },
  { label: "Itinerary", href: "/itinerary" },
  { label: "Guests & Speakers", href: "/speakers" },
  { label: "FAQs", href: "/faq" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-teal-dark/10 bg-white/95 backdrop-blur-sm text-ink">
      <div className="mx-auto max-w-[80rem] px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a
              href="https://www.botconsulting.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex transition-opacity hover:opacity-80"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/bot-logo-dark.svg"
                alt="BOT Consulting"
                className="h-8 w-auto"
              />
            </a>
            <p className="mt-5 font-display text-lg font-semibold tracking-[-0.01em] text-teal-dark">
              GCC Leadership Summit 2027
            </p>
            <p className="mt-1 text-small text-ink/75">
              Leading What&apos;s Next, Together.
            </p>
            <p className="mt-3 text-micro uppercase tracking-wider text-muted">
              19–21 February 2027 · Yaan, Udaipur, India
            </p>
            <p className="mt-3 max-w-[38ch] text-small text-muted">
              Presented by BOT Consulting, building world-class Global Capability Centres.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-micro font-semibold uppercase tracking-wider text-muted">
              Summit
            </h2>
            <div className="flex flex-col space-y-2.5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-small text-ink/80 transition-colors duration-300 hover:text-teal-mid"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-micro font-semibold uppercase tracking-wider text-muted">
              Support
            </h2>
            <div className="flex flex-col space-y-2.5">
              <Link
                href="/#contact"
                className="text-small text-ink/80 transition-colors duration-300 hover:text-teal-mid"
              >
                Contact the Summit Team
              </Link>
              <Link
                href="/faq#travel-visa-arrival"
                className="text-small text-ink/80 transition-colors duration-300 hover:text-teal-mid"
              >
                Travel &amp; Visa Assistance
              </Link>
              <a
                href="https://www.botconsulting.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-small text-ink/80 transition-colors duration-300 hover:text-teal-mid"
              >
                botconsulting.io
              </a>
            </div>
          </div>
        </div>

        <p className="mt-14 border-t border-teal-dark/10 pt-6 text-micro tracking-normal text-muted">
          © 2027 BOT Consulting. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
