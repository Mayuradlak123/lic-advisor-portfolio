"use client";

import { MessageCircle } from "lucide-react";
import { advisorProfile } from "@/data/advisor";

export function QuickContactFab() {
  const message = encodeURIComponent(
    `Namaste ${advisorProfile.shortName}, I visited your LIC portfolio website and would like to schedule a policy consultation.`
  );
  const href = `https://wa.me/${advisorProfile.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      id="fab-whatsapp"
      aria-label="Connect on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-navy-900 text-ivory px-4 py-3 text-sm font-medium border border-gold-500/60 shadow-[0_8px_24px_rgba(9,29,54,0.28)] hover:bg-navy-800 hover:-translate-y-0.5 transition-all"
    >
      <MessageCircle className="h-4.5 w-4.5 text-gold-400" strokeWidth={2} />
      <span className="hidden sm:inline">WhatsApp Consultation</span>
    </a>
  );
}
