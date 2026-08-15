"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, FileText, ArrowRight, HardHat, Paintbrush, Ruler, Hammer } from "lucide-react";
import { COMPANY } from "@/data/constants";

const SLIDES = ["/images/hero/hero-1.jpg", "/images/hero/hero-2.jpg", "/images/hero/hero-3.jpg"];
const FLOAT = [
  { Icon: HardHat, x: "8%", y: "26%", d: 0 },
  { Icon: Paintbrush, x: "86%", y: "32%", d: 1.2 },
  { Icon: Ruler, x: "14%", y: "72%", d: 0.6 },
  { Icon: Hammer, x: "80%", y: "70%", d: 1.8 },
];

const waLink = `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(
  "Hello, I would like to enquire about your civil contracting services."
)}`;

export default function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {SLIDES.map((s, idx) => (
        <div
          key={s}
          className="absolute inset-0 transition-opacity duration-[1400ms]"
          style={{ opacity: idx === i ? 1 : 0 }}
          aria-hidden={idx !== i}
        >
          <Image
            src={s}
            alt={idx === 0 ? "Government school renovation site by M/S Maa Kamakhya Trader's" : ""}
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/85 via-navy/70 to-navy-dark/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,162,39,0.14),transparent_55%)]" />

      {!reduce &&
        FLOAT.map(({ Icon, x, y, d }, k) => (
          <motion.div
            key={k}
            className="pointer-events-none absolute hidden text-gold/40 md:block"
            style={{ left: x, top: y }}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, delay: d, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon className="h-9 w-9" aria-hidden />
          </motion.div>
        ))}

      <div className="container-x relative z-10 py-28">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow !text-gold-light"
          >
            <span className="h-px w-8 bg-gold-light" /> {COMPANY.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl"
          >
            Building Better Schools,
            <br />
            <span className="text-gold-light">Building Better Tomorrow.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Delivering quality infrastructure through professional repair, renovation,
            maintenance and civil construction services for government institutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href={`tel:${COMPANY.phone}`} className="btn-gold">
              <Phone className="h-4 w-4" aria-hidden /> Call Now
              <span className="shimmer-line animate-shimmer" aria-hidden />
            </a>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            <a href="#contact" className="btn-ghost-light">
              Get Quote <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="/company-profile.pdf" className="btn-ghost-light">
              <FileText className="h-4 w-4" aria-hidden /> Company Profile
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Show slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-3 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
