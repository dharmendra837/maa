"use client";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import Reveal from "./Reveal";
import { COMPANY } from "@/data/constants";

const waLink = `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(
  "Hello, I would like to enquire about your civil contracting services."
)}`;

const mapSrc =
  "https://www.google.com/maps?q=Bettiah,West+Champaran,Bihar+845438&output=embed";

export default function Contact() {
  return (
    <section id="contact" className="bg-cardbg py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-8 bg-gold" /> Get In Touch</p>
          <h2 className="section-title mt-3">Request a quote or site visit</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Info + map */}
          <Reveal>
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-xl border border-black/5 bg-white p-7 shadow-premium">
                <h3 className="font-display text-lg font-bold text-navy">{COMPANY.name}</h3>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="h-5 w-5 flex-none text-gold-dark" aria-hidden />
                    <span className="text-ink">
                      {COMPANY.address.line1}
                      <br />
                      {COMPANY.address.line2}
                      <br />
                      {COMPANY.address.line3}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="h-5 w-5 flex-none text-gold-dark" aria-hidden />
                    <a href={`tel:${COMPANY.phone}`} className="text-ink hover:text-navy">{COMPANY.phone}</a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="h-5 w-5 flex-none text-gold-dark" aria-hidden />
                    <a href={`mailto:${COMPANY.email}`} className="text-ink hover:text-navy">{COMPANY.email}</a>
                  </li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={`tel:${COMPANY.phone}`} className="btn-navy h-10 px-4 py-0 text-xs">
                    <Phone className="h-4 w-4" aria-hidden /> Call
                  </a>
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-gold h-10 px-4 py-0 text-xs">
                    <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
                  </a>
                  <a href={`mailto:${COMPANY.email}`} className="btn-outline h-10 px-4 py-0 text-xs">
                    <Mail className="h-4 w-4" aria-hidden /> Email
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-black/5 shadow-premium">
                <iframe
                  title="Location of M/S Maa Kamakhya Trader's, Bettiah"
                  src={mapSrc}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form
              action={`https://formsubmit.co/${COMPANY.email}`}
              method="POST"
              className="rounded-xl border border-black/5 bg-white p-7 shadow-premium"
            >
              <input type="hidden" name="_subject" value="New enquiry from website" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

              <div className="grid gap-4">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Name</span>
                  <input
                    type="text" name="name" required autoComplete="name"
                    className="w-full rounded-md border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
                    placeholder="Your full name"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ink">Phone</span>
                    <input
                      type="tel" name="phone" required autoComplete="tel"
                      className="w-full rounded-md border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
                      placeholder="+91 …"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
                    <input
                      type="email" name="email" autoComplete="email"
                      className="w-full rounded-md border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Message</span>
                  <textarea
                    name="message" required rows={5}
                    className="w-full resize-none rounded-md border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
                    placeholder="Tell us about the work required…"
                  />
                </label>
                <button type="submit" className="btn-gold w-full">
                  <Send className="h-4 w-4" aria-hidden /> Send Enquiry
                  <span className="shimmer-line animate-shimmer" aria-hidden />
                </button>
                <p className="text-center text-xs text-muted">
                  Enquiries are delivered to our email. We usually respond within one working day.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
