"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Images } from "lucide-react";
import Reveal from "./Reveal";
import Lightbox, { type LightboxImage } from "./Lightbox";
import { PROJECTS } from "@/data/projects";

export default function Projects() {
  const reduce = useReducedMotion();
  const [box, setBox] = useState<{ images: LightboxImage[]; index: number | null }>({
    images: [],
    index: null,
  });

  return (
    <section id="projects" className="bg-cardbg py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-8 bg-gold" /> Ongoing Projects</p>
          <h2 className="section-title mt-3">Active government infrastructure works</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <motion.article
                whileHover={reduce ? undefined : { y: -6 }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-premium transition-shadow hover:shadow-premium-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy shadow">
                    {p.status}
                  </span>
                  <button
                    onClick={() =>
                      setBox({
                        images: p.gallery.map((src) => ({ src, caption: p.title })),
                        index: 0,
                      })
                    }
                    className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-white/90 px-3 py-1.5 text-xs font-semibold text-navy backdrop-blur transition hover:bg-white"
                  >
                    <Images className="h-4 w-4" aria-hidden /> Gallery ({p.gallery.length})
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-4 w-4 text-gold-dark" aria-hidden />
                    {p.location}, Block {p.block}, {p.district}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    <span className="font-medium text-ink">Client:</span> {p.client}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.scope.map((s) => (
                      <span key={s} className="rounded-full bg-navy/5 px-2.5 py-1 text-xs font-medium text-navy">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-muted">
                      <span>Progress</span>
                      <span>{p.progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-navy/10">
                      <motion.div
                        className="h-full rounded-full bg-gold-gradient"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        images={box.images}
        index={box.index}
        onClose={() => setBox((b) => ({ ...b, index: null }))}
        onIndex={(i) => setBox((b) => ({ ...b, index: i }))}
      />
    </section>
  );
}
