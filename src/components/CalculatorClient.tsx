"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck, Info } from "lucide-react";
import { formatINR, formatIndianCompact } from "@/data/advisor";

type TabKey = "corpus" | "protection";

export function CalculatorClient() {
  const [activeTab, setActiveTab] = useState<TabKey>("corpus");

  // Corpus / Maturity Estimator inputs
  const [monthlySaving, setMonthlySaving] = useState(10000);
  const [termYears, setTermYears] = useState(20);
  const [annualReturnRate, setAnnualReturnRate] = useState(6.5);
  const [currentAge, setCurrentAge] = useState(32);

  // Family Protection (Human Life Value / Cover Gap) inputs
  const [annualIncome, setAnnualIncome] = useState(1500000);
  const [existingCover, setExistingCover] = useState(2500000);
  const [liabilities, setLiabilities] = useState(3500000);
  const [futureGoals, setFutureGoals] = useState(4000000);
  const [incomeYears, setIncomeYears] = useState(12);

  // Corpus calculation (monthly compounding illustrative estimate)
  const corpusResults = useMemo(() => {
    const months = termYears * 12;
    const r = annualReturnRate / 100 / 12;
    const totalInvested = monthlySaving * months;
    const estimatedCorpus =
      r === 0
        ? totalInvested
        : monthlySaving * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    const estimatedGrowth = Math.max(0, estimatedCorpus - totalInvested);
    const maturityAge = currentAge + termYears;
    const investedPct = (totalInvested / estimatedCorpus) * 100;
    const growthPct = 100 - investedPct;

    return {
      totalInvested,
      estimatedGrowth,
      estimatedCorpus,
      maturityAge,
      investedPct,
      growthPct,
    };
  }, [monthlySaving, termYears, annualReturnRate, currentAge]);

  // Protection gap calculation
  const protectionResults = useMemo(() => {
    const incomeReplacement = annualIncome * incomeYears;
    const totalNeed = incomeReplacement + liabilities + futureGoals;
    const gap = Math.max(0, totalNeed - existingCover);
    const coverageRatio = Math.min(100, (existingCover / Math.max(1, totalNeed)) * 100);
    return {
      incomeReplacement,
      totalNeed,
      gap,
      coverageRatio,
    };
  }, [annualIncome, existingCover, liabilities, futureGoals, incomeYears]);

  // SVG Donut math for Corpus Breakdown
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const investedStroke = (corpusResults.investedPct / 100) * circumference;

  return (
    <div className="space-y-8">
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          id="calc-tab-corpus"
          onClick={() => setActiveTab("corpus")}
          className={`flex items-center justify-center gap-2.5 rounded-sm border px-6 py-3.5 text-sm font-semibold transition-colors ${
            activeTab === "corpus"
              ? "bg-navy-900 text-ivory border-navy-900"
              : "bg-paper text-ink-secondary border-stone hover:border-gold-500 hover:text-navy-950"
          }`}
        >
          <Calculator className="h-4 w-4" />
          <span>Savings & Maturity Corpus Estimator</span>
        </button>
        <button
          type="button"
          id="calc-tab-protection"
          onClick={() => setActiveTab("protection")}
          className={`flex items-center justify-center gap-2.5 rounded-sm border px-6 py-3.5 text-sm font-semibold transition-colors ${
            activeTab === "protection"
              ? "bg-navy-900 text-ivory border-navy-900"
              : "bg-paper text-ink-secondary border-stone hover:border-gold-500 hover:text-navy-950"
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          <span>Family Protection Gap (HLV)</span>
        </button>
      </div>

      {activeTab === "corpus" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 heritage-card rounded-sm p-6 sm:p-8 space-y-7">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">
              Adjust your savings plan
            </h2>

            {/* Monthly Saving */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="slider-monthly" className="text-sm font-medium text-ink">
                  Monthly Savings Contribution
                </label>
                <span className="rounded-sm bg-cream border border-stone px-3 py-1 text-sm font-bold text-navy-950 tabular-nums">
                  {formatINR(monthlySaving)} / mo
                </span>
              </div>
              <input
                id="slider-monthly"
                type="range"
                min={2000}
                max={100000}
                step={1000}
                value={monthlySaving}
                onChange={(e) => setMonthlySaving(Number(e.target.value))}
                className="heritage-slider"
              />
              <div className="flex justify-between text-[11px] text-ink-muted tabular-nums">
                <span>₹2,000</span>
                <span>₹50,000</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            {/* Policy Term */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="slider-term" className="text-sm font-medium text-ink">
                  Policy / Investment Horizon
                </label>
                <span className="rounded-sm bg-cream border border-stone px-3 py-1 text-sm font-bold text-navy-950 tabular-nums">
                  {termYears} Years
                </span>
              </div>
              <input
                id="slider-term"
                type="range"
                min={10}
                max={35}
                step={1}
                value={termYears}
                onChange={(e) => setTermYears(Number(e.target.value))}
                className="heritage-slider"
              />
              <div className="flex justify-between text-[11px] text-ink-muted tabular-nums">
                <span>10 yrs</span>
                <span>22 yrs</span>
                <span>35 yrs</span>
              </div>
            </div>

            {/* Expected Return / Bonus Rate */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="slider-rate" className="text-sm font-medium text-ink">
                  Illustrative Annual Growth / Bonus Yield
                </label>
                <span className="rounded-sm bg-cream border border-stone px-3 py-1 text-sm font-bold text-navy-950 tabular-nums">
                  {annualReturnRate.toFixed(1)}% p.a.
                </span>
              </div>
              <input
                id="slider-rate"
                type="range"
                min={4}
                max={10}
                step={0.5}
                value={annualReturnRate}
                onChange={(e) => setAnnualReturnRate(Number(e.target.value))}
                className="heritage-slider"
              />
              <div className="flex justify-between text-[11px] text-ink-muted tabular-nums">
                <span>4.0% (Conservative)</span>
                <span>6.5% (Traditional)</span>
                <span>10.0% (ULIP)</span>
              </div>
            </div>

            {/* Current Age */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="slider-age" className="text-sm font-medium text-ink">
                  Your Current Age
                </label>
                <span className="rounded-sm bg-cream border border-stone px-3 py-1 text-sm font-bold text-navy-950 tabular-nums">
                  {currentAge} Years
                </span>
              </div>
              <input
                id="slider-age"
                type="range"
                min={18}
                max={60}
                step={1}
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                className="heritage-slider"
              />
              <div className="flex justify-between text-[11px] text-ink-muted tabular-nums">
                <span>18 yrs</span>
                <span>40 yrs</span>
                <span>60 yrs</span>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="lg:col-span-5 navy-editorial-surface rounded-sm p-6 sm:p-8 text-ivory border border-gold-500/35">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Projected Maturity Value (Age {corpusResults.maturityAge})
            </p>
            <p
              id="calc-corpus-total"
              className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ivory tabular-nums tracking-[-0.02em]"
            >
              {formatIndianCompact(corpusResults.estimatedCorpus)}
            </p>
            <p className="mt-1 text-xs text-ivory/65 tabular-nums">
              {formatINR(corpusResults.estimatedCorpus)} approx.
            </p>

            {/* Clean SVG Donut Chart */}
            <div className="my-7 flex items-center justify-center">
              <div className="relative h-44 w-44">
                <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#c49a3a"
                    strokeWidth="16"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#2d5b92"
                    strokeWidth="16"
                    strokeDasharray={`${investedStroke} ${circumference}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] uppercase tracking-wider text-ivory/60">
                    Growth Share
                  </span>
                  <span className="font-serif text-2xl font-semibold text-gold-300 tabular-nums">
                    {corpusResults.growthPct.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-ivory/15 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ivory/80">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2d5b92]" />
                  Total Contribution
                </span>
                <span className="font-semibold text-ivory tabular-nums">
                  {formatIndianCompact(corpusResults.totalInvested)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ivory/80">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-500" />
                  Estimated Bonus / Growth
                </span>
                <span className="font-semibold text-gold-300 tabular-nums">
                  {formatIndianCompact(corpusResults.estimatedGrowth)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-ivory/15 pt-3">
                <span className="text-ivory/80">Annual Equivalent Saving</span>
                <span className="font-semibold text-ivory tabular-nums">
                  {formatINR(monthlySaving * 12)}
                </span>
              </div>
            </div>

            <Link
              href={`/contact?plan=${encodeURIComponent(
                `Savings Consultation (${formatINR(monthlySaving)}/mo for ${termYears} yrs)`
              )}`}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-300 transition-colors"
            >
              <span>Request Official LIC Illustration</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 heritage-card rounded-sm p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">
              Estimate your family’s ideal life cover
            </h2>

            {[
              {
                id: "hlv-income",
                label: "Annual Household Income",
                value: annualIncome,
                set: setAnnualIncome,
                min: 300000,
                max: 10000000,
                step: 100000,
                display: formatIndianCompact(annualIncome),
              },
              {
                id: "hlv-years",
                label: "Years of Income Replacement Needed",
                value: incomeYears,
                set: setIncomeYears,
                min: 5,
                max: 25,
                step: 1,
                display: `${incomeYears} Years`,
              },
              {
                id: "hlv-liabilities",
                label: "Outstanding Loans & Liabilities",
                value: liabilities,
                set: setLiabilities,
                min: 0,
                max: 25000000,
                step: 250000,
                display: formatIndianCompact(liabilities),
              },
              {
                id: "hlv-goals",
                label: "Children’s Education & Major Goals",
                value: futureGoals,
                set: setFutureGoals,
                min: 0,
                max: 25000000,
                step: 250000,
                display: formatIndianCompact(futureGoals),
              },
              {
                id: "hlv-existing",
                label: "Existing Life Insurance Cover",
                value: existingCover,
                set: setExistingCover,
                min: 0,
                max: 50000000,
                step: 250000,
                display: formatIndianCompact(existingCover),
              },
            ].map((field) => (
              <div key={field.id} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={field.id} className="text-sm font-medium text-ink">
                    {field.label}
                  </label>
                  <span className="rounded-sm bg-cream border border-stone px-3 py-1 text-sm font-bold text-navy-950 tabular-nums">
                    {field.display}
                  </span>
                </div>
                <input
                  id={field.id}
                  type="range"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={field.value}
                  onChange={(e) => field.set(Number(e.target.value))}
                  className="heritage-slider"
                />
              </div>
            ))}
          </div>

          {/* Protection Summary */}
          <div className="lg:col-span-5 navy-editorial-surface rounded-sm p-6 sm:p-8 text-ivory border border-gold-500/35">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Additional Protection Recommended
            </p>
            <p className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ivory tabular-nums tracking-[-0.02em]">
              {protectionResults.gap === 0
                ? "Well Covered"
                : formatIndianCompact(protectionResults.gap)}
            </p>
            <p className="mt-1.5 text-xs text-ivory/70">
              {protectionResults.gap === 0
                ? "Your existing cover meets your stated obligations."
                : "Estimated sum assured gap to protect your family’s lifestyle."}
            </p>

            {/* Progress bar */}
            <div className="mt-7 space-y-2">
              <div className="flex justify-between text-xs text-ivory/75">
                <span>Current Coverage Adequacy</span>
                <span className="font-semibold text-gold-300 tabular-nums">
                  {protectionResults.coverageRatio.toFixed(0)}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-ivory/15">
                <div
                  className="h-full rounded-full bg-gold-500 transition-all duration-300"
                  style={{ width: `${protectionResults.coverageRatio}%` }}
                />
              </div>
            </div>

            <div className="mt-7 space-y-3 border-t border-ivory/15 pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-ivory/75">Income Replacement ({incomeYears} yrs)</span>
                <span className="font-semibold tabular-nums">
                  {formatIndianCompact(protectionResults.incomeReplacement)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ivory/75">Loans + Education Goals</span>
                <span className="font-semibold tabular-nums">
                  {formatIndianCompact(liabilities + futureGoals)}
                </span>
              </div>
              <div className="flex justify-between border-t border-ivory/15 pt-3">
                <span className="text-ivory/85 font-medium">Total Family Requirement</span>
                <span className="font-semibold text-gold-300 tabular-nums">
                  {formatIndianCompact(protectionResults.totalNeed)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ivory/75">Less: Existing Cover</span>
                <span className="font-semibold tabular-nums">
                  − {formatIndianCompact(existingCover)}
                </span>
              </div>
            </div>

            <Link
              href={`/contact?plan=${encodeURIComponent(
                `Protection Audit (Suggested gap: ${formatIndianCompact(protectionResults.gap)})`
              )}`}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-300 transition-colors"
            >
              <span>Book a Free Protection Audit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-sm border border-stone bg-cream/70 p-4 text-xs leading-relaxed text-ink-secondary">
        <Info className="h-4 w-4 text-gold-700 shrink-0 mt-0.5" />
        <p>
          <strong>Illustrative Estimate Only:</strong> These calculators use simplified compounding and Human Life Value formulas for general awareness. Actual LIC policy premiums, mortality charges, GST, guaranteed additions, reversionary bonuses, and Final Additional Bonus (FAB) depend on age, health, plan selection, and LIC of India’s official declared rates. Please request a personalised official Benefit Illustration before making any decision.
        </p>
      </div>
    </div>
  );
}
