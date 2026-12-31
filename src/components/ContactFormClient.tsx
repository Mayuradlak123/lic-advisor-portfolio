"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  Send,
  MessageCircle,
  Phone,
  FileCheck2,
} from "lucide-react";
import { advisorProfile, documentChecklists } from "@/data/advisor";

const serviceOptions = [
  "New LIC Policy Guidance",
  "Existing Policy Portfolio Review",
  "Claim Settlement Assistance",
  "Policy Revival / Nominee / NEFT Update",
  "Retirement & Pension Planning",
  "Child Higher Education Planning",
  "NRI Policy Servicing",
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan") || "";

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState(serviceOptions[0]);
  const [contactMode, setContactMode] = useState("Phone Call");
  const [notes, setNotes] = useState(
    planParam ? `I would like guidance regarding: ${planParam}` : ""
  );
  const [prevPlanParam, setPrevPlanParam] = useState(planParam);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [openChecklist, setOpenChecklist] = useState<string>(documentChecklists[0].id);

  if (planParam !== prevPlanParam) {
    setPrevPlanParam(planParam);
    if (planParam) {
      setNotes(`I would like guidance regarding: ${planParam}`);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError("Please enter your full name and phone or WhatsApp number.");
      return;
    }
    setError("");
    const refId = `LIC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refId);
  };

  const whatsappDirectUrl = `https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${advisorProfile.shortName}, my name is ${fullName || "a prospective client"}. I would like help with: ${service}.${notes ? ` (${notes})` : ""}`
  )}`;

  return (
    <div className="space-y-16">
      {/* Form */}
      <div className="heritage-card rounded-sm p-6 sm:p-8 lg:p-10">
        {submittedRef ? (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-soft text-emerald-deep">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-navy-950">
              Consultation Request Received
            </h2>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-secondary">
              Thank you, <strong className="text-navy-950">{fullName}</strong>. Reference ID:{" "}
              <span className="font-semibold text-gold-700 tabular-nums">{submittedRef}</span>. Our advisory desk will connect via <strong>{contactMode}</strong> shortly.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 px-5 py-3 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold-400" />
                <span>Send on WhatsApp Now</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setFullName("");
                  setPhone("");
                  setEmail("");
                  setNotes("");
                }}
                className="inline-flex items-center justify-center rounded-sm border border-stone-strong bg-paper px-5 py-3 text-sm font-medium text-navy-950 hover:bg-cream transition-colors"
              >
                Submit Another Request
              </button>
            </div>
            <p className="text-xs text-ink-muted pt-3">
              Demo confirmation: connect this form to Formspree, EmailJS, or your backend API to receive instant emails.
            </p>
          </div>
        ) : (
          <>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950">
              Request a complimentary review
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Whether you are exploring a new LIC policy, reviewing older bonds, or need claim assistance — leave your details below.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="ct-name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Full Name *
                </label>
                <input
                  id="ct-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ct-phone" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="ct-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="ct-email" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Email Address
                </label>
                <input
                  id="ct-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ct-city" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  City / Country
                </label>
                <input
                  id="ct-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Borgaon, Sausar, MP"
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ct-service" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  How Can We Help?
                </label>
                <select
                  id="ct-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ct-mode" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Preferred Contact Mode
                </label>
                <select
                  id="ct-mode"
                  value={contactMode}
                  onChange={(e) => setContactMode(e.target.value)}
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none"
                >
                  <option>Phone Call</option>
                  <option>WhatsApp Message</option>
                  <option>In-Person Office Visit</option>
                  <option>Home Visit (Local)</option>
                  <option>Video Consultation (NRI / Remote)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ct-notes" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Message or Plan Details
                </label>
                <textarea
                  id="ct-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any questions, policy numbers to review, or preferred meeting time..."
                  className="w-full rounded-sm border border-stone bg-ivory/60 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:bg-paper focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p className="sm:col-span-2 text-sm text-red-700 font-medium">{error}</p>
              )}

              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  <span>Request Consultation</span>
                </button>
                <a
                  href={advisorProfile.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-stone-strong bg-paper px-6 py-3 text-sm font-medium text-navy-950 hover:bg-cream transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-gold-700" />
                  <span>Call {advisorProfile.phone}</span>
                </a>
              </div>
            </form>
          </>
        )}
      </div>

      {/* Helpful Documents Checklist Accordion */}
      <div>
        <div className="mb-6">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700 mb-2">
            <FileCheck2 className="h-4 w-4" />
            <span>Client Preparedness</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-navy-950">
            Document Checklists
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Save time during appointments or claims by keeping these standard items handy.
          </p>
        </div>

        <div className="space-y-3">
          {documentChecklists.map((list) => {
            const isOpen = openChecklist === list.id;
            return (
              <div
                key={list.id}
                className="heritage-card rounded-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenChecklist(isOpen ? "" : list.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left hover:bg-cream/50 transition-colors"
                >
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-950">
                      {list.title}
                    </h3>
                    <p className="text-xs text-ink-secondary mt-0.5">{list.summary}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-gold-700 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-stone bg-cream/35 px-6 py-4">
                    <ul className="space-y-2.5">
                      {list.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-deep shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
