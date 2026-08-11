"use client";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { STATS } from "@/data/constants";

export default function Stats() {
  return (
    <section className="relative z-20 -mt-16 pb-4">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-black/5 shadow-premium-lg md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-white">
              <div className="flex flex-col items-center px-4 py-8 text-center">
                <span className="font-display text-4xl font-bold text-navy sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="mt-2 text-sm font-medium text-muted">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
