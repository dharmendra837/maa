"use client";
import { Landmark } from "lucide-react";
import Reveal from "./Reveal";

export default function Clients() {
  return (
    <section id="clients" className="bg-cardbg py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-8 bg-gold" /> Our Client</p>
          <h2 className="section-title mt-3">Trusted government infrastructure partner</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 rounded-xl border border-black/5 bg-white p-8 text-center shadow-premium sm:flex-row sm:text-left">
            <span className="flex h-20 w-20 flex-none items-center justify-center rounded-xl bg-navy text-gold-light">
              <Landmark className="h-10 w-10" aria-hidden />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-navy">
                Bihar State Educational Infrastructure Development Corporation
              </h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold-dark">BSEIDC</p>
              <p className="mt-2 text-sm text-muted">
                Executing repair, renovation and civil maintenance for state educational institutions
                across West Champaran.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
