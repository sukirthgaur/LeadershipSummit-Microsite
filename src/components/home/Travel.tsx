import Button from "@/components/ui/Button";
import Photo, { type Shot } from "@/components/ui/Photo";
import { SUMMIT_EMAIL } from "@/data/site";

const PHONE = "+91 92567 68903 | +91 85519 60354";

export default function Travel({ shot }: { shot: Shot }) {
  return (
    <section id="contact" className="px-6 py-24 lg:py-28 scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto max-w-[74rem]">
        <div className="mx-auto mb-14 max-w-[46rem] text-center">
          <p className="fade-in visible mb-5 inline-flex items-center gap-2.5 text-micro font-semibold uppercase text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            TRAVEL &amp; VISA ASSISTANCE
          </p>
          <h2 className="rise visible font-display text-h2 font-semibold uppercase tracking-tight text-ink">
            Your journey to Udaipur begins here.
          </h2>
          <p className="fade-in visible mx-auto mt-5 max-w-[54ch] text-small leading-relaxed text-muted lg:text-[0.95rem]">
            Whether you are travelling from within India or arriving from overseas, our team can
            assist with invitation letters, visa guidance and travel arrangements. Connect with us
            ahead of your journey so the necessary arrangements are in place.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="card-xl fade-in visible flex flex-col justify-between border border-teal-dark/8 bg-white p-8 shadow-[0_18px_50px_rgba(24,57,68,0.05)] lg:p-10">
            <div>
              <h3 className="font-display text-h3 font-semibold uppercase tracking-tight text-ink break-words">
                Questions before your journey?
              </h3>
              <p className="mt-2 text-small text-muted">Reach out to the Summit team.</p>

              <dl className="mt-8 space-y-6 border-t border-teal-dark/10 pt-7 min-w-0">
                <div>
                  <dt className="mb-1.5 text-micro font-semibold uppercase tracking-wider text-muted">
                    Email
                  </dt>
                  <dd className="min-w-0">
                    <a
                      href={`mailto:${SUMMIT_EMAIL}`}
                      className="font-display text-lead font-medium text-ink transition-colors duration-300 hover:text-teal-mid break-all"
                    >
                      {SUMMIT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mb-1.5 text-micro font-semibold uppercase tracking-wider text-muted">
                    Phone
                  </dt>
                  <dd className="font-display text-lead font-medium text-ink tabular-nums break-words">
                    {PHONE}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-9">
              <Button
                href="/faq"
                variant="quiet"
                className="border-teal-dark/20 bg-white px-6 py-3 text-ink hover:border-teal-dark hover:bg-panel-cyan/40"
              >
                Read the FAQs
              </Button>
            </div>
          </div>

          <div className="card-xl img-in visible group relative min-h-[20rem] overflow-hidden border border-teal-dark/8 bg-white shadow-[0_18px_50px_rgba(24,57,68,0.05)]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
              <Photo
                shot={shot}
                sizes="(max-width: 1024px) 92vw, 37rem"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
