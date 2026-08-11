"use client";
import Reveal from "./Reveal";
import { ICONS } from "@/lib/icons";
import { WHY_CHOOSE_US } from "@/data/constants";

export default function WhyChooseUs() {
  
  return (
    <section className="bg-navy-gradient py-20 text-white md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center !text-gold-light">
            <span className="h-px w-8 bg-gold-light" /> Why Choose Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Reasons government clients rely on us
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={(i % 4) * 0.08}>
                <div className="group h-full rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/10">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gold/15 text-gold-light transition-colors group-hover:bg-gold group-hover:text-navy">
                    {Icon ? <Icon className="h-6 w-6" aria-hidden /> : null}
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
