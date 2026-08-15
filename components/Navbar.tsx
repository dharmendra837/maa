"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/data/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/95 shadow-premium backdrop-blur supports-[backdrop-filter]:bg-white/80"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between md:h-20" aria-label="Primary">
        <a href="#home" className="flex items-center gap-3" aria-label={`${COMPANY.name} home`}>
          <Image src="/logo/logo.svg" alt="" width={44} height={44} className="h-10 w-10 md:h-11 md:w-11" priority />
          <span className="flex flex-col leading-tight">
            <span className={`font-display text-base font-bold md:text-lg ${solid ? "text-navy" : "text-white"}`}>
              M/S Maa Kamakhya Trader&apos;s
            </span>
            <span className={`text-[10px] font-medium uppercase tracking-[0.15em] ${solid ? "text-gold-dark" : "text-gold-light"}`}>
              Civil Contractor
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  solid ? "text-ink hover:text-navy" : "text-white/90 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={`tel:${COMPANY.phone}`} className="btn-gold hidden h-10 px-4 py-0 text-sm md:inline-flex">
            <Phone className="h-4 w-4" aria-hidden />
            Call Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md lg:hidden ${
              solid ? "text-navy" : "text-white"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-cardbg hover:text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="px-3 pt-2">
              <a href={`tel:${COMPANY.phone}`} className="btn-gold w-full">
                <Phone className="h-4 w-4" aria-hidden /> Call {COMPANY.phone}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
