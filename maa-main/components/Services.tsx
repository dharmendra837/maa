"use client";
import Reveal from "./Reveal";
import { ICONS } from "@/lib/icons";
import { SERVICES } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-8 bg-gold" /> Our Services</p>
          <h2 className="section-title mt-3">Complete civil contracting, end to end</h2>
          <p className="mt-4 text-muted">
            From structural repair to finishing works — a single accountable partner for
            institutional infrastructure.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 4) * 0.06}>
                <article className="group relative h-full overflow-hidden rounded-xl border border-black/5 bg-cardbg p-6 shadow-premium transition-all duration-300 hover:-translate-y-1.5 hover:shadow-premium-lg">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-gradient transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy/5 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-gold-light">
                    {Icon ? <Icon className="h-6 w-6" aria-hidden /> : null}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
