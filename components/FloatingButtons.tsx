"use client";
import { useEffect, useState } from "react";
import { Phone, MessageCircle, ArrowUp, Instagram } from "lucide-react";
import { COMPANY } from "@/data/constants";

const waLink = `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(
  "Hello, I would like to enquire about your civil contracting services."
)}`;

export default function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <a
        href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888] text-white shadow-premium-lg transition hover:scale-105"
      >
        <Instagram className="h-5 w-5" />
      </a>
      <a
        href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-premium-lg transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${COMPANY.phone}`} aria-label="Call now"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-premium-lg transition hover:scale-105"
      >
        <Phone className="h-5 w-5" />
      </a>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-premium-lg transition-all hover:scale-105 ${
          show ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
