"use client";
import Image from "next/image";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/constants";
import { SERVICES } from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo/logo.svg" alt="" width={44} height={44} className="h-11 w-11" />
            <span className="font-display text-lg font-bold text-white"> M/S Maa Kamakhya Trader&apos;s</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Government empanelled civil contractor delivering repair, renovation, maintenance and
            civil construction for institutions in Bihar.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
               className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 hover:bg-gold hover:text-navy">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={COMPANY.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
               className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 hover:bg-gold hover:text-navy">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-light">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-light">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.title}><a href="#services" className="hover:text-white">{s.title}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-light">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-5 w-5 flex-none text-gold-light" aria-hidden />
              <span>{COMPANY.address.line1}, {COMPANY.address.line2}, {COMPANY.address.line3}</span></li>
            <li className="flex gap-2"><Phone className="h-5 w-5 flex-none text-gold-light" aria-hidden />
              <a href={`tel:${COMPANY.phone}`} className="hover:text-white">{COMPANY.phone}</a></li>
            <li className="flex gap-2"><Mail className="h-5 w-5 flex-none text-gold-light" aria-hidden />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {year} {COMPANY.name}. All rights reserved.</p>
          <p>Government Empanelled Civil Contractor · Bettiah, Bihar</p>
        </div>
      </div>
    </footer>
  );
}
