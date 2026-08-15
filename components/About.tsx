"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "./Reveal";

const ABOUT_IMAGES = [
  { src: "/images/gallery/classroom-repaint.jpg", alt: "Renovated government school classroom" },
  { src: "/images/gallery/group-photo.jpg", alt: "M/S Maa Kamakhya Trader's team on site" },
];

const SPECIALITIES = [
  "Government School Repair",
  "Renovation",
  "Maintenance",
  "Civil Construction",
  "Painting",
  "Flooring",
  "Tiles Installation",
  "Waterproofing",
  "Structural Repairs",
];

const TIMELINE = [
  { year: "Empanelment", text: "Registered as a government empanelled civil contractor." },
  { year: "Execution", text: "School repair, renovation and maintenance across West Champaran." },
  { year: "Today", text: "Trusted partner for state educational infrastructure works." },
];

export default function About() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % ABOUT_IMAGES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-premium-lg">
              <AnimatePresence initial={false}>
                <motion.div
                  key={ABOUT_IMAGES[active].src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={ABOUT_IMAGES[active].src}
                    alt={ABOUT_IMAGES[active].alt}
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                    className="object-cover"
                    priority={active === 0}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-navy px-6 py-5 text-white shadow-premium-lg sm:block">
              <p className="font-display text-3xl font-bold text-gold-light">Lauriya</p>
              <p className="text-xs uppercase tracking-widest text-white/70">West Champaran, Bihar</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow"><span className="h-px w-8 bg-gold" /> Who We Are</p>
            <h2 className="section-title mt-3">
              A government-grade civil contractor built on trust
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              M/S Maa Kamakhya Trader&apos;s is a Government Empanelled Civil Contractor based in
              Bettiah, Bihar. We deliver durable, high-quality infrastructure with professionalism,
              transparency and timely execution.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SPECIALITIES.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.18}>
            <ol className="mt-8 space-y-5 border-l-2 border-gold/30 pl-6">
              {TIMELINE.map((t) => (
                <li key={t.year} className="relative">
                  <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-gold bg-white" />
                  <p className="font-semibold text-navy">{t.year}</p>
                  <p className="text-sm text-muted">{t.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
