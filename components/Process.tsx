"use client";
import Reveal from "./Reveal";
import { ICONS } from "@/lib/icons";
import { PROCESS_STEPS } from "@/data/constants";

export default function Process() {
  return (
    <section className="bg-navy-gradient py-20 text-white md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center !text-gold-light">
            <span className="h-px w-8 bg-gold-light" /> How We Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Our project process</h2>
        </Reveal>

        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <span className="absolute left-0 right-0 top-7 hidden h-px bg-white/15 lg:block" aria-hidden />
          {PROCESS_STEPS.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <Reveal key={step.title} delay={i * 0.1} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold-light">
                  {Icon ? <Icon className="h-6 w-6" aria-hidden /> : null}
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-white/70">{step.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
