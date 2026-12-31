"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Shield,
  Calendar,
  FileText,
  IndianRupee,
} from "lucide-react";
import {
  licPolicies,
  policyCategories,
  type LicPolicy,
  type PolicyCategory,
} from "@/data/advisor";

const lifeStageOptions = [
  { id: "young-professional", label: "Young Professional (22–32)" },
  { id: "growing-family", label: "Growing Family (30–48)" },
  { id: "pre-retirement", label: "Pre-Retirement (48–62)" },
  { id: "business-owner", label: "Business Owner" },
] as const;

const lifeGoalOptions = [
  { id: "family-cover", label: "Family Protection" },
  { id: "child-future", label: "Child Education" },
  { id: "retirement", label: "Retirement Pension" },
  { id: "wealth-savings", label: "Long-Term Wealth" },
  { id: "tax-saving", label: "Tax-Efficient Savings" },
] as const;

export function PolicyDirectoryClient() {
  const searchParams = useSearchParams();
  const validCategories = policyCategories.map((c) => c.name);
  const paramCatRaw = searchParams.get("category") as PolicyCategory | null;
  const paramCat =
    paramCatRaw && validCategories.includes(paramCatRaw) ? paramCatRaw : null;
  const [selectedCategory, setSelectedCategory] = useState<PolicyCategory>(
    paramCat ?? "All"
  );
  const [prevParamCat, setPrevParamCat] = useState<PolicyCategory | null>(paramCat);
  const [searchQuery, setSearchQuery] = useState("");
  const [activePolicy, setActivePolicy] = useState<LicPolicy | null>(null);

  // Life-goal finder state
  const [recStage, setRecStage] = useState<string>("");
  const [recGoal, setRecGoal] = useState<string>("");
  const [showRecommender, setShowRecommender] = useState(false);

  if (paramCat !== prevParamCat) {
    setPrevParamCat(paramCat);
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }

  // Escape key closes modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    if (activePolicy) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePolicy]);

  const filteredPolicies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return licPolicies.filter((policy) => {
      const matchesCat =
        selectedCategory === "All" || policy.category === selectedCategory;
      const matchesQuery =
        !q ||
        policy.name.toLowerCase().includes(q) ||
        policy.planNumber.toLowerCase().includes(q) ||
        policy.category.toLowerCase().includes(q) ||
        policy.tagline.toLowerCase().includes(q) ||
        policy.idealFor.some((item) => item.toLowerCase().includes(q));
      const matchesStage =
        !recStage ||
        policy.lifeStages.includes(
          recStage as LicPolicy["lifeStages"][number]
        );
      const matchesGoal =
        !recGoal ||
        policy.lifeGoals.includes(recGoal as LicPolicy["lifeGoals"][number]);
      return matchesCat && matchesQuery && matchesStage && matchesGoal;
    });
  }, [selectedCategory, searchQuery, recStage, recGoal]);

  const clearFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setRecStage("");
    setRecGoal("");
  };

  const hasActiveFilters =
    selectedCategory !== "All" || searchQuery || recStage || recGoal;

  return (
    <div className="space-y-10">
      {/* Interactive Life-Goal Recommender Bar */}
      <div className="rounded-sm border border-gold-300/60 bg-gold-100/55 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-300">
              <Sparkles className="h-4.5 w-4.5" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-navy-950">
                Not sure which LIC policy fits your stage of life?
              </h2>
              <p className="mt-0.5 text-sm text-ink-secondary">
                Select your current life stage and primary objective to highlight suitable plans instantly.
              </p>
            </div>
          </div>
          <button
            type="button"
            id="toggle-recommender"
            onClick={() => setShowRecommender((v) => !v)}
            className="shrink-0 inline-flex items-center justify-center rounded-sm border border-navy-900 bg-navy-900 px-4 py-2 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
          >
            {showRecommender ? "Hide Goal Finder" : "Open Goal Finder"}
          </button>
        </div>

        {showRecommender && (
          <div className="mt-6 pt-6 border-t border-gold-300/50 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy-900 mb-2.5">
                1. Your Life Stage
              </p>
              <div className="flex flex-wrap gap-2">
                {lifeStageOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setRecStage((prev) => (prev === opt.id ? "" : opt.id))
                    }
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium border transition-colors ${
                      recStage === opt.id
                        ? "bg-navy-900 text-ivory border-navy-900"
                        : "bg-paper text-ink border-stone hover:border-gold-500"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy-900 mb-2.5">
                2. Primary Financial Goal
              </p>
              <div className="flex flex-wrap gap-2">
                {lifeGoalOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setRecGoal((prev) => (prev === opt.id ? "" : opt.id))
                    }
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium border transition-colors ${
                      recGoal === opt.id
                        ? "bg-navy-900 text-ivory border-navy-900"
                        : "bg-paper text-ink border-stone hover:border-gold-500"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filter Tabs + Search Row */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-stone pb-6">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="LIC policy categories"
        >
          {policyCategories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                role="tab"
                aria-selected={active}
                id={`policy-tab-${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                onClick={() => setSelectedCategory(cat.name)}
                className={`rounded-sm px-3.5 py-2 text-sm font-medium border transition-colors ${
                  active
                    ? "bg-navy-900 text-ivory border-navy-900"
                    : "bg-paper text-ink-secondary border-stone hover:text-navy-950 hover:border-gold-300"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            id="policy-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search plan name or number..."
            className="w-full rounded-sm border border-stone bg-paper pl-9 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-gold-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Result Count */}
      <div className="flex items-center justify-between text-sm text-ink-secondary">
        <p className="tabular-nums">
          Showing <strong className="text-navy-950">{filteredPolicies.length}</strong>{" "}
          {filteredPolicies.length === 1 ? "plan" : "plans"}
          {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-gold-700 font-medium hover:text-navy-950 underline underline-offset-4 transition-colors"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Policy Cards Grid */}
      {filteredPolicies.length === 0 ? (
        <div className="heritage-card rounded-sm p-12 text-center">
          <p className="font-serif text-2xl font-semibold text-navy-950">
            No matching policies found
          </p>
          <p className="mt-2 text-sm text-ink-secondary">
            Try clearing your search or choosing a broader life stage filter.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex items-center rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
          >
            Show All Policies
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {filteredPolicies.map((policy) => (
            <article
              key={policy.id}
              className="heritage-card heritage-card-hover rounded-sm p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                    {policy.category}
                  </span>
                  <span className="rounded-sm bg-cream border border-stone px-2.5 py-0.5 text-xs font-semibold text-navy-900 tabular-nums">
                    {policy.planNumber}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-navy-950 tracking-[-0.01em]">
                  {policy.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-navy-800">
                  {policy.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {policy.description}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-stone pt-4 text-xs">
                  <div>
                    <dt className="text-ink-muted uppercase tracking-wider">Entry Age</dt>
                    <dd className="mt-0.5 font-semibold text-navy-950 tabular-nums">
                      {policy.entryAge}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted uppercase tracking-wider">Policy Term</dt>
                    <dd className="mt-0.5 font-semibold text-navy-950 tabular-nums">
                      {policy.policyTerm}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted uppercase tracking-wider">Min. Cover</dt>
                    <dd className="mt-0.5 font-semibold text-navy-950 tabular-nums">
                      {policy.minSumAssured}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted uppercase tracking-wider">Premium Mode</dt>
                    <dd className="mt-0.5 font-semibold text-navy-950">
                      {policy.premiumTerm}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-stone flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  id={`view-policy-${policy.id}`}
                  onClick={() => setActivePolicy(policy)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors"
                >
                  <span>View Full Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href={`/contact?plan=${encodeURIComponent(`${policy.name} (${policy.planNumber})`)}`}
                  className="inline-flex items-center justify-center rounded-sm bg-navy-900 px-4 py-2 text-xs font-medium text-ivory hover:bg-navy-800 transition-colors"
                >
                  Enquire About Plan
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Advisory Note */}
      <p className="text-xs leading-relaxed text-ink-muted border-t border-stone pt-5">
        Note: Plan numbers, entry ages, and benefit summaries reflect standard LIC plan profiles for educational reference. Exact product availability, rider eligibility, bonus rates, and prevailing tax laws must always be confirmed against official LIC of India brochures and benefit illustrations during consultation.
      </p>

      {/* Accessible Policy Detail Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm bg-ivory border border-gold-300/70 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close policy details"
              className="absolute top-5 right-5 rounded-sm border border-stone bg-paper p-2 text-navy-950 hover:bg-cream transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="pr-10">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="font-semibold uppercase tracking-[0.16em] text-gold-700">
                  {activePolicy.category}
                </span>
                <span className="text-stone-strong">•</span>
                <span className="font-semibold text-navy-900 tabular-nums">
                  {activePolicy.planNumber}
                </span>
              </div>
              <h3
                id="policy-modal-title"
                className="mt-2 font-serif text-3xl font-semibold text-navy-950"
              >
                {activePolicy.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
                {activePolicy.description}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-sm bg-cream border border-stone p-4 text-xs">
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-ink-muted">
                  <Shield className="h-3.5 w-3.5 text-gold-700" /> Entry Age
                </span>
                <p className="font-semibold text-navy-950 tabular-nums">
                  {activePolicy.entryAge}
                </p>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-ink-muted">
                  <Calendar className="h-3.5 w-3.5 text-gold-700" /> Policy Term
                </span>
                <p className="font-semibold text-navy-950 tabular-nums">
                  {activePolicy.policyTerm}
                </p>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-ink-muted">
                  <IndianRupee className="h-3.5 w-3.5 text-gold-700" /> Min. Assured
                </span>
                <p className="font-semibold text-navy-950 tabular-nums">
                  {activePolicy.minSumAssured}
                </p>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-ink-muted">
                  <FileText className="h-3.5 w-3.5 text-gold-700" /> Pay Mode
                </span>
                <p className="font-semibold text-navy-950">
                  {activePolicy.premiumTerm}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy-900 mb-3">
                Key Highlights
              </h4>
              <ul className="space-y-2.5">
                {activePolicy.highlights.map((item) => (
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

            <div className="mt-6">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy-900 mb-2.5">
                Ideal For
              </h4>
              <div className="flex flex-wrap gap-2">
                {activePolicy.idealFor.map((audience) => (
                  <span
                    key={audience}
                    className="rounded-sm border border-stone bg-paper px-3 py-1 text-xs font-medium text-navy-900"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-sm bg-emerald-soft border border-emerald-deep/20 p-3.5 text-xs text-emerald-deep leading-relaxed">
              <strong>Tax Perspective:</strong> {activePolicy.taxNote}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/contact?plan=${encodeURIComponent(`${activePolicy.name} (${activePolicy.planNumber})`)}`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 px-5 py-3 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
              >
                <span>Request Official Illustration</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-sm border border-stone-strong bg-paper px-5 py-3 text-sm font-medium text-navy-950 hover:bg-cream transition-colors"
              >
                Estimate Corpus
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
