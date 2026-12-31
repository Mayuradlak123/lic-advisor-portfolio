"use client";

import { useState } from "react";
import { Star, Quote, CheckCircle2, Send } from "lucide-react";
import {
  testimonials as initialTestimonials,
  type Testimonial,
  type TestimonialCategory,
} from "@/data/advisor";

const categories: TestimonialCategory[] = [
  "All",
  "Family Protection",
  "Claim Support",
  "Child Education",
  "Retirement Planning",
  "Business Continuity",
];

export function TestimonialsClient() {
  const [selected, setSelected] = useState<TestimonialCategory>("All");
  const [entries, setEntries] = useState<Testimonial[]>(initialTestimonials);
  const [submitted, setSubmitted] = useState(false);

  // Feedback form state
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] =
    useState<Exclude<TestimonialCategory, "All">>("Family Protection");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");

  const filtered =
    selected === "All"
      ? entries
      : entries.filter((t) => t.category === selected);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || message.trim().length < 20) {
      setError("Please share your name and a brief note (at least 20 characters).");
      return;
    }
    setError("");
    const newEntry: Testimonial = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || "Valued Policyholder",
      city: city.trim() || "India",
      category,
      policyType: "LIC Advisory Client",
      clientSince: "2026",
      rating,
      quote: message.trim(),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setSubmitted(true);
    setName("");
    setCity("");
    setRole("");
    setMessage("");
    setRating(5);
  };

  return (
    <div className="space-y-16">
      {/* Category Filters */}
      <div className="space-y-8">
        <div
          className="flex flex-wrap gap-2 border-b border-stone pb-5"
          role="tablist"
          aria-label="Filter client feedback"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected === cat}
              onClick={() => setSelected(cat)}
              className={`rounded-sm px-4 py-2 text-sm font-medium border transition-colors ${
                selected === cat
                  ? "bg-navy-900 text-ivory border-navy-900"
                  : "bg-paper text-ink-secondary border-stone hover:border-gold-300 hover:text-navy-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="heritage-card rounded-sm p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-gold-500 text-gold-500"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                    {item.category}
                  </span>
                </div>

                <Quote
                  className="h-7 w-7 text-gold-300 mb-3"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <blockquote className="text-[0.975rem] leading-relaxed text-ink">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 pt-5 border-t border-stone flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-lg font-semibold text-navy-950">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    {item.role} · {item.city}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-900 tabular-nums">
                    Since {item.clientSince}
                  </p>
                  <p className="text-[11px] text-ink-muted">{item.policyType}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>

      {/* Share Feedback Form */}
      <div className="cream-editorial-surface rounded-sm border border-stone p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 mb-2">
            Client Voices
          </p>
          <h2 className="font-serif text-3xl font-semibold text-navy-950">
            Share your experience
          </h2>
          <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
            If our office has assisted you or your family with a policy review, maturity, or claim settlement, we would be honoured to hear your feedback.
          </p>
        </div>

        {submitted && (
          <div className="mt-6 flex items-start gap-3 rounded-sm border border-emerald-deep/25 bg-emerald-soft p-4 text-sm text-emerald-deep">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <strong>Thank you sincerely for your kind note.</strong> Your feedback has been previewed at the top of the list above for this session.
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fb-name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
              Full Name *
            </label>
            <input
              id="fb-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Suresh Kulkarni"
              className="w-full rounded-sm border border-stone bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:outline-none"
              required
            />
          </div>
          <div>
            <label htmlFor="fb-city" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
              City
            </label>
            <input
              id="fb-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Sausar"
              className="w-full rounded-sm border border-stone bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="fb-role" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
              Profession / Family Role
            </label>
            <input
              id="fb-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., Retired Engineer"
              className="w-full rounded-sm border border-stone bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="fb-cat" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
              Experience Area
            </label>
            <select
              id="fb-cat"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Exclude<TestimonialCategory, "All">)
              }
              className="w-full rounded-sm border border-stone bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:outline-none"
            >
              {categories
                .filter((c) => c !== "All")
                .map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
              Rating
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  aria-label={`Rate ${num} star${num > 1 ? "s" : ""}`}
                  className="p-1"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      num <= rating
                        ? "fill-gold-500 text-gold-500"
                        : "text-stone-strong"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="fb-msg" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
              Your Feedback *
            </label>
            <textarea
              id="fb-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share how our advisory helped your family..."
              className="w-full rounded-sm border border-stone bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:outline-none resize-y"
              required
            />
          </div>

          {error && (
            <p className="md:col-span-2 text-sm text-red-700 font-medium">{error}</p>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              id="fb-submit-btn"
              className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>Submit Feedback</span>
            </button>
            <p className="mt-2.5 text-xs text-ink-muted">
              Note: Submitted entries are displayed in preview mode locally. Connect a backend or email service (such as Formspree / Web3Forms / Firestore) to persist submissions publicly.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
