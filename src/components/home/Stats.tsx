import { SUMMIT_STATS } from "@/data/site";

export default function Stats() {
  return (
    <section className="relative z-10 -mt-12 px-6 lg:-mt-16">
      <div className="card-xl mx-auto max-w-[74rem] border border-teal-dark/8 bg-white px-6 py-8 shadow-[0_24px_60px_rgba(24,57,68,0.06)] sm:px-10 lg:py-9">
        <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-[0.8fr_1.7fr_0.8fr_0.9fr] lg:gap-0 lg:divide-x lg:divide-teal-dark/10">
          {SUMMIT_STATS.map((stat, index) => (
            <li
              key={stat.note}
              className="row-in visible flex flex-col justify-center lg:px-8 lg:first:pl-2 lg:last:pr-2"
              style={{ "--i": index } as React.CSSProperties}
            >
              <p className="font-display text-[clamp(1.8rem,2.8vw,2.45rem)] leading-none font-semibold tracking-[-0.02em] text-ink tabular-nums whitespace-nowrap">
                {stat.value.split(/(\d+)/).filter(Boolean).map((part, partIndex) =>
                  /^\d+$/.test(part) ? (
                    <span
                      key={partIndex}
                      data-count={part}
                      data-count-delay={index * 55}
                      className="inline-block text-center"
                      style={{ width: `${part.length}ch` }}
                    >
                      {part}
                    </span>
                  ) : (
                    <span key={partIndex}>{part}</span>
                  )
                )}
              </p>
              <p className="mt-2.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-muted">
                {stat.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
