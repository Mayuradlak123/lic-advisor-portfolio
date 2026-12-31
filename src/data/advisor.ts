/**
 * =====================================================================
 * CENTRAL PORTFOLIO DATA FILE — EDIT HERE TO PERSONALIZE EVERYTHING
 * =====================================================================
 * Replace the sample advisor name, LIC agency/branch codes, phone,
 * email, address, awards, and client stories below with your real
 * details. Every page on this website reads directly from this file.
 */

export const advisorProfile = {
  siteUrl: "https://lahubaadlak.in", // Update this to your live deployed domain once published
  name: "Lahuba Adlak",
  shortName: "Lahuba Adlak",
  initials: "LA",
  title: "Senior LIC Life Insurance Advisor",
  subtitle: "Chairman's Club Member · MDRT Qualifying & Life Member",
  sinceYear: 1986,
  currentYear: 2026,
  yearsExperience: 40,
  agencyCode: "04218 · Branch 912",
  irdaiLicense: "IRDAI Licensed Insurance Agent",
  division: "Central Zone, Madhya Pradesh (Edit Branch Code in src/data/advisor.ts)",
  locality: "Borgaon, Sausar",
  district: "Chhindwara",
  state: "Madhya Pradesh",
  pincode: "480106",
  city: "Borgaon, Sausar, Dist. Chhindwara, MP",
  phone: "+91 70007 85023",
  phoneHref: "tel:+917000785023",
  whatsappNumber: "917000785023",
  email: "advisory@lahubaadlak.in",
  officeAddress: "Borgaon, Sausar, Dist. Chhindwara, Madhya Pradesh – 480106",
  officeHours: "Mon – Sat: 9:30 AM – 7:00 PM · Sun by prior appointment",
  serviceAreas: [
    "Borgaon & Sausar (480106)",
    "Chhindwara District, MP",
    "Pandhurna & Nearby Towns",
    "Nagpur & NRI Clients (Online)",
  ],
  heroLead:
    "Four decades of personal financial stewardship with the Life Insurance Corporation of India — guiding over 2,400 families across three generations through life protection, retirement dignity, child education milestones, and compassionate claim settlement.",
  philosophyQuote:
    "A life insurance policy is not merely a stamped contract tucked inside a drawer. It is a father’s quiet promise, a mother’s peace of mind, and a family’s financial backbone when life takes an unexpected turn.",
  keyStats: [
    { value: "40+", label: "Years of Active Service", sub: "Est. 1986 – 2026" },
    { value: "2,400+", label: "Families Protected", sub: "Across 3 generations" },
    { value: "₹145 Cr+", label: "Sum Assured Managed", sub: "Active life coverage" },
    { value: "99.4%", label: "Claim Support Record", sub: "Doorstep guidance" },
  ],
};

export type PolicyCategory =
  | "All"
  | "Protection & Term"
  | "Endowment & Savings"
  | "Whole Life"
  | "Child Education"
  | "Pension & Annuity"
  | "Wealth & ULIP";

export interface LicPolicy {
  id: string;
  planNumber: string;
  name: string;
  category: Exclude<PolicyCategory, "All">;
  tagline: string;
  description: string;
  entryAge: string;
  policyTerm: string;
  premiumTerm: string;
  minSumAssured: string;
  idealFor: string[];
  highlights: string[];
  taxNote: string;
  lifeGoals: ("family-cover" | "child-future" | "retirement" | "wealth-savings" | "tax-saving")[];
  lifeStages: ("young-professional" | "growing-family" | "pre-retirement" | "business-owner")[];
}

export const policyCategories: { name: PolicyCategory; summary: string }[] = [
  { name: "All", summary: "Explore all curated LIC plans across life stages" },
  { name: "Protection & Term", summary: "High-value pure risk cover for family security" },
  { name: "Endowment & Savings", summary: "Disciplined savings with guaranteed protection & bonus" },
  { name: "Whole Life", summary: "Lifelong cover up to age 100 with annual income" },
  { name: "Child Education", summary: "Milestone funding for higher education & dreams" },
  { name: "Pension & Annuity", summary: "Guaranteed lifelong income after retirement" },
  { name: "Wealth & ULIP", summary: "Market-linked growth combined with life cover" },
];

export const licPolicies: LicPolicy[] = [
  {
    id: "jeevan-amar",
    planNumber: "Plan 855",
    name: "LIC's Jeevan Amar",
    category: "Protection & Term",
    tagline: "Flexible offline pure term assurance for substantial family protection",
    description:
      "A non-linked, non-participating pure risk term plan designed to replace household income and clear liabilities at an affordable premium. Offers choice between Level Sum Assured and Increasing Sum Assured.",
    entryAge: "18 – 65 years",
    policyTerm: "10 – 40 years",
    premiumTerm: "Single, Limited, or Regular Pay",
    minSumAssured: "₹25,00,000",
    idealFor: ["Primary earners", "Home loan holders", "Young families"],
    highlights: [
      "Option for Level or Increasing Sum Assured (up to 200%)",
      "Special discounted rates for non-smokers and women",
      "Death benefit payable as lump sum or 5/10/15-year installments",
      "Optional Accident Benefit Rider for enhanced protection",
    ],
    taxNote: "Premiums eligible under Sec 80C; death benefit exempt under Sec 10(10D) as per prevailing tax laws.",
    lifeGoals: ["family-cover", "tax-saving"],
    lifeStages: ["young-professional", "growing-family", "business-owner"],
  },
  {
    id: "tech-term",
    planNumber: "Plan 854",
    name: "LIC's Tech-Term",
    category: "Protection & Term",
    tagline: "Modern pure protection plan with flexible cover and payout options",
    description:
      "Comprehensive pure risk life insurance engineered for salaried and self-employed professionals seeking high sum assured coverage with simplified advisory guidance.",
    entryAge: "18 – 65 years",
    policyTerm: "10 – 40 years",
    premiumTerm: "Single, Limited, or Regular Pay",
    minSumAssured: "₹50,00,000",
    idealFor: ["Salaried professionals", "NRI families", "Tech & corporate earners"],
    highlights: [
      "Minimum ₹50 lakh high-value family income shield",
      "Choice of Level or Increasing death benefit protection",
      "Lower premium structure for non-smokers & female lives",
      "Flexible installment settlement options for nominees",
    ],
    taxNote: "Tax deductions subject to chosen tax regime and applicable Income Tax Act provisions.",
    lifeGoals: ["family-cover"],
    lifeStages: ["young-professional", "growing-family"],
  },
  {
    id: "new-jeevan-anand",
    planNumber: "Plan 715",
    name: "LIC's New Jeevan Anand",
    category: "Endowment & Savings",
    tagline: "The iconic combination of endowment savings and lifelong protection",
    description:
      "One of India's most trusted flagship policies — combining disciplined lump-sum savings at maturity with continued life cover for the rest of the policyholder's lifetime even after the maturity payout.",
    entryAge: "18 – 50 years",
    policyTerm: "15 – 35 years",
    premiumTerm: "Equal to policy term",
    minSumAssured: "₹1,00,000",
    idealFor: ["Long-term savers", "Legacy builders", "First-time policyholders"],
    highlights: [
      "Maturity payout with vested Simple Reversionary Bonus & FAB",
      "Basic Sum Assured continues for life even after maturity",
      "Participates in LIC corporation profits via declared bonuses",
      "Loan facility available after completing qualifying years",
    ],
    taxNote: "Eligible for applicable tax benefits under current Income Tax rules (subject to premium thresholds).",
    lifeGoals: ["wealth-savings", "family-cover", "tax-saving"],
    lifeStages: ["young-professional", "growing-family", "business-owner"],
  },
  {
    id: "jeevan-labh",
    planNumber: "Plan 736",
    name: "LIC's Jeevan Labh",
    category: "Endowment & Savings",
    tagline: "Limited premium payment plan built for high disciplined corpus growth",
    description:
      "A participating limited-premium endowment plan where you pay for fewer years while enjoying coverage and bonus accumulation for the full policy term — beloved for balanced wealth creation.",
    entryAge: "8 – 59 years",
    policyTerm: "16, 21, or 25 years",
    premiumTerm: "10, 15, or 16 years",
    minSumAssured: "₹2,00,000",
    idealFor: ["Mid-career professionals", "Goal-based savers", "Young parents"],
    highlights: [
      "Pay premiums for only 10, 15, or 16 years while staying covered longer",
      "Strong historical bonus track record for long-term wealth",
      "Available riders: Accidental Death & Disability, Critical Illness, Term",
      "Flexible settlement option for maturity or death proceeds",
    ],
    taxNote: "Verify exemption limits on aggregate annual premiums with your advisor under Sec 10(10D).",
    lifeGoals: ["wealth-savings", "tax-saving", "child-future"],
    lifeStages: ["young-professional", "growing-family"],
  },
  {
    id: "jeevan-umang",
    planNumber: "Plan 745",
    name: "LIC's Jeevan Umang",
    category: "Whole Life",
    tagline: "Lifelong annual 8% survival income plus lump-sum estate legacy",
    description:
      "A distinguished whole-life plan providing guaranteed annual survival benefits equal to 8% of Basic Sum Assured after the premium paying term concludes — continuing right up to age 100.",
    entryAge: "90 days – 55 years",
    policyTerm: "100 minus Entry Age",
    premiumTerm: "15, 20, 25, or 30 years",
    minSumAssured: "₹2,00,000",
    idealFor: ["Retirement planners", "Multi-generational families", "Business owners"],
    highlights: [
      "8% of Basic Sum Assured paid annually for life post-PPT",
      "Lump-sum maturity or death benefit plus accrued bonuses",
      "Creates a predictable tax-efficient secondary cashflow stream",
      "Ideal foundation for generational estate transfer",
    ],
    taxNote: "Survival and maturity tax treatment depends on prevailing law and aggregate premium caps.",
    lifeGoals: ["retirement", "wealth-savings", "family-cover"],
    lifeStages: ["growing-family", "pre-retirement", "business-owner"],
  },
  {
    id: "jeevan-lakshya",
    planNumber: "Plan 733",
    name: "LIC's Jeevan Lakshya",
    category: "Child Education",
    tagline: "Self-completing education protection even in the parent's absence",
    description:
      "Specifically structured to protect a child's future education milestones. If an unforeseen event occurs during the policy term, future premiums are waived, 10% annual income is paid for upbringing, and full maturity proceeds still arrive on schedule.",
    entryAge: "18 – 50 years (Parent)",
    policyTerm: "13 – 25 years",
    premiumTerm: "Policy Term minus 3 years",
    minSumAssured: "₹1,00,000",
    idealFor: ["Parents of school-age children", "Education milestone funding"],
    highlights: [
      "Waives all future premiums upon unfortunate demise of parent",
      "Pays 10% of Sum Assured annually until scheduled maturity",
      "110% of Sum Assured + bonuses still paid at maturity",
      "Ensures a child’s college or wedding plans never stop",
    ],
    taxNote: "Qualifies for eligible life insurance tax benefits under prevailing IT regulations.",
    lifeGoals: ["child-future", "family-cover"],
    lifeStages: ["growing-family"],
  },
  {
    id: "amritbaal",
    planNumber: "Plan 774",
    name: "LIC's Amritbaal",
    category: "Child Education",
    tagline: "Dedicated guaranteed-addition savings plan crafted for children",
    description:
      "A non-linked, non-participating individual savings plan tailored to build an assured higher-education corpus through predictable guaranteed additions each policy year.",
    entryAge: "30 days – 13 years (Child)",
    policyTerm: "Variable (matures age 18 – 25)",
    premiumTerm: "Single or Limited Pay (5, 6, 7 yrs)",
    minSumAssured: "₹2,00,000",
    idealFor: ["New parents & grandparents", "Predictable college corpus"],
    highlights: [
      "Guaranteed Additions of ₹80 per ₹1,000 Basic Sum Assured each year",
      "Flexible maturity aligned with age 18 to 25 (university entry)",
      "Optional Premium Waiver Benefit Rider for proposer safety",
      "Choice of lump-sum or structured installment payout",
    ],
    taxNote: "Subject to prevailing Income Tax Act provisions for life insurance policies.",
    lifeGoals: ["child-future", "wealth-savings"],
    lifeStages: ["growing-family"],
  },
  {
    id: "jeevan-akshay-vii",
    planNumber: "Plan 857",
    name: "LIC's Jeevan Akshay VII",
    category: "Pension & Annuity",
    tagline: "Immediate guaranteed lifelong pension from a single lump sum",
    description:
      "A single-premium immediate annuity plan offering guaranteed pension payments for life — starting as early as the next month, quarter, half-year, or year after investment.",
    entryAge: "25 – 85 years (varies by option)",
    policyTerm: "Whole Life Annuity",
    premiumTerm: "Single Premium",
    minSumAssured: "₹1,00,000 (Purchase Price)",
    idealFor: ["Retiring executives", "Pensioners", "Lump-sum corpus reinvestment"],
    highlights: [
      "10 flexible annuity options including Joint Life with spouse",
      "Return of Purchase Price (ROP) options to safeguard principal",
      "Annuity rates locked in for life from day one",
      "Protection against falling interest rate cycles",
    ],
    taxNote: "Annuity payouts are taxable as income per applicable slab; purchase price rules per current tax law.",
    lifeGoals: ["retirement"],
    lifeStages: ["pre-retirement", "business-owner"],
  },
  {
    id: "new-jeevan-shanti",
    planNumber: "Plan 758",
    name: "LIC's New Jeevan Shanti",
    category: "Pension & Annuity",
    tagline: "Deferred annuity locking in guaranteed higher future pension rates",
    description:
      "Designed for individuals within 1 to 12 years of retirement who want to lock in today’s guaranteed annuity rates now and begin receiving higher lifelong pension payments later.",
    entryAge: "30 – 79 years",
    policyTerm: "Deferred (1 – 12 yrs) + Lifelong",
    premiumTerm: "Single Premium",
    minSumAssured: "₹1,50,000 (Purchase Price)",
    idealFor: ["Pre-retirees (45–60 yrs)", "Professionals planning early retirement"],
    highlights: [
      "Single Life and Joint Life deferred annuity options",
      "Guaranteed additions accrue every month during deferment",
      "Rates guaranteed for life at the time of purchase",
      "Loan facility available during eligible policy period",
    ],
    taxNote: "Deferred pension income taxed upon receipt according to prevailing tax rules.",
    lifeGoals: ["retirement", "wealth-savings"],
    lifeStages: ["pre-retirement", "business-owner"],
  },
  {
    id: "index-plus",
    planNumber: "Plan 873",
    name: "LIC's Index Plus",
    category: "Wealth & ULIP",
    tagline: "Unit-linked equity index growth paired with lifelong insurance cover",
    description:
      "A regular-premium, unit-linked plan enabling disciplined wealth creation through Nifty-linked index funds alongside life cover and periodic guaranteed additions.",
    entryAge: "90 days – 60 years",
    policyTerm: "10 – 25 years",
    premiumTerm: "Regular Pay",
    minSumAssured: "7× – 10× Annualized Premium",
    idealFor: ["Long-horizon investors", "Growth-oriented professionals"],
    highlights: [
      "Choice of Flexi Growth Fund & Flexi Smart Growth Fund",
      "Periodic Guaranteed Additions added to unit fund on milestones",
      "Partial withdrawal liquidity after 5-year lock-in period",
      "Transparent NAV tracking and switching flexibility",
    ],
    taxNote: "ULIP taxation subject to prevailing annual premium threshold rules and equity fund provisions.",
    lifeGoals: ["wealth-savings", "tax-saving"],
    lifeStages: ["young-professional", "growing-family", "business-owner"],
  },
];

export interface TimelineEra {
  era: string;
  label: string;
  headline: string;
  summary: string;
  milestones: { year: string; title: string; detail: string }[];
}

export const timelineEras: TimelineEra[] = [
  {
    era: "1986 – 1995",
    label: "Decade I · Foundation",
    headline: "Built on bicycles, ledgers, and door-to-door trust",
    summary:
      "Began agency service with a handwritten policy register and a deep belief that honest advice always outlasts sales pitches. Every evening was spent visiting families in person across local neighbourhoods.",
    milestones: [
      { year: "1986", title: "LIC Agency Commissioned", detail: "Started advisory practice in Branch 912 with a commitment to needs-based life insurance counseling." },
      { year: "1990", title: "First 250 Insured Households", detail: "Earned Branch Manager’s Club recognition through consistent persistency and personal servicing." },
      { year: "1994", title: "First Major Claim Stewardship", detail: "Personally coordinated a family’s first critical death claim settlement within 14 days — defining the practice ethos." },
    ],
  },
  {
    era: "1996 – 2005",
    label: "Decade II · Expansion",
    headline: "Growing alongside India’s middle class",
    summary:
      "As families planned for engineering colleges, homes, and entrepreneurial ventures, the advisory expanded to structured education planning, business protection, and early computerised portfolio reviews.",
    milestones: [
      { year: "1998", title: "Divisional Manager’s Club", detail: "Recognised among the top 5% of advisors in the division for consecutive renewal excellence." },
      { year: "2002", title: "1,000+ Families Milestone", detail: "Surpassed one thousand protected households, largely through warm client referrals." },
      { year: "2005", title: "Zonal Manager’s Club Honour", detail: "Inducted into the Zonal Manager’s Club for sustained high-persistency stewardship." },
    ],
  },
  {
    era: "2006 – 2015",
    label: "Decade III · Distinction",
    headline: "National club leadership and global recognition",
    summary:
      "Earned LIC’s highest agency honour — Chairman’s Club membership — and qualified for the globally respected Million Dollar Round Table (MDRT), while mentoring a new generation of ethical advisors.",
    milestones: [
      { year: "2008", title: "Chairman’s Club Induction", detail: "Achieved LIC’s prestigious Chairman’s Club distinction, representing the top tier of service nationwide." },
      { year: "2011", title: "First MDRT Qualification", detail: "Recognised globally by the Million Dollar Round Table for ethical conduct and client protection volume." },
      { year: "2015", title: "Second-Generation Policies", detail: "Proudly issued the first education policies for children of clients originally insured in the late 1980s." },
    ],
  },
  {
    era: "2016 – 2026",
    label: "Decade IV · Legacy",
    headline: "Four decades of continuity in a digital era",
    summary:
      "Combined forty years of calm, human judgment with seamless digital servicing — helping NRIs, retirees, and third-generation families keep every policy updated, nominated, and claim-ready.",
    milestones: [
      { year: "2019", title: "MDRT Life Member Milestone", detail: "Completed a decade of consistent international qualification standards." },
      { year: "2022", title: "₹100 Cr+ Protection Milestone", detail: "Crossed ₹100 Crore in active sum assured safeguarded across Indian and NRI households." },
      { year: "2026", title: "40th Ruby Jubilee Year", detail: "Celebrating 40 uninterrupted years of LIC service, 2,400+ families insured, and a 99.4% claim support record." },
    ],
  },
];

export interface AdvisoryPillar {
  title: string;
  description: string;
  detail: string;
}

export const advisoryPillars: AdvisoryPillar[] = [
  {
    title: "Needs-First Analysis",
    description: "Every recommendation starts with family obligations, income gaps, and time horizons — never with commission targets.",
    detail: "Written protection gap summary before every proposal",
  },
  {
    title: "Annual Portfolio Reviews",
    description: "Life changes with marriage, children, loans, and retirement. Active policies are audited every year for adequacy and nominees.",
    detail: "Complimentary yearly review call for all clients",
  },
  {
    title: "Compassionate Claim Assistance",
    description: "The true measure of an advisor arrives during difficulty. Families receive end-to-end documentation and follow-up support.",
    detail: "Dedicated doorstep paperwork coordination",
  },
  {
    title: "Generational Continuity",
    description: "Forty years of spotless record-keeping ensures parents, children, and grandchildren always have a trusted single point of contact.",
    detail: "Digital & physical policy register archive",
  },
];

export interface ClubHonor {
  id: string;
  badge: string;
  title: string;
  organization: string;
  years: string;
  description: string;
}

export const clubHonors: ClubHonor[] = [
  {
    id: "chairmans-club",
    badge: "Highest Club Tier",
    title: "Chairman’s Club Member",
    organization: "LIC of India",
    years: "2008 – 2026 (18+ yrs)",
    description: "LIC’s apex agency honour awarded for sustained excellence in protection volume, multi-year persistency, and spotless ethical standing.",
  },
  {
    id: "mdrt",
    badge: "Global Distinction",
    title: "MDRT Qualifying & Life Member",
    organization: "Million Dollar Round Table (USA)",
    years: "10+ Qualifying Years",
    description: "Internationally recognised hallmark of financial professionals demonstrating exceptional client service and strict ethical conduct.",
  },
  {
    id: "galaxy-club",
    badge: "Elite Circle",
    title: "Galaxy Club Honours",
    organization: "LIC of India",
    years: "2018 – 2025",
    description: "Selective recognition honouring top-performing advisors serving comprehensive protection and retirement portfolios.",
  },
  {
    id: "zonal-club",
    badge: "Regional Leadership",
    title: "Zonal Manager’s Club",
    organization: "Central Zone, LIC of India",
    years: "2005 – 2007",
    description: "Recognised for consistent branch leadership, zero-lapse renewals, and high-trust family referrals across the zone.",
  },
];

export type AwardCategory = "All" | "Club Honors" | "MDRT & Global" | "Persistency & Branch";

export interface AwardRecord {
  year: string;
  title: string;
  category: Exclude<AwardCategory, "All">;
  body: string;
  highlight: string;
}

export const awardsLedger: AwardRecord[] = [
  { year: "2026", title: "Ruby Jubilee — 40 Years Dedicated Service Citation", category: "Club Honors", body: "LIC Divisional Office", highlight: "Uninterrupted 40-year ethical agency standing" },
  { year: "2025", title: "Chairman’s Club Continuation Award", category: "Club Honors", body: "LIC of India", highlight: "18th consecutive year in LIC’s apex club" },
  { year: "2024", title: "MDRT Life & Qualifying Member Honour", category: "MDRT & Global", body: "Million Dollar Round Table", highlight: "Global benchmark for client stewardship" },
  { year: "2023", title: "Zero-Lapse Excellence & 96%+ Persistency Shield", category: "Persistency & Branch", body: "Branch 912 · Division", highlight: "Top-ranked policy renewal retention" },
  { year: "2022", title: "Galaxy Club Recognition Plaque", category: "Club Honors", body: "LIC Central Zone", highlight: "Crossed ₹100 Cr active sum assured" },
  { year: "2021", title: "Compassionate Claim Settlement Citation", category: "Persistency & Branch", body: "Divisional Office", highlight: "Priority family claim support during pandemic" },
  { year: "2019", title: "MDRT Life Member Achievement", category: "MDRT & Global", body: "Million Dollar Round Table", highlight: "Completed 10 qualifying years globally" },
  { year: "2016", title: "Double Century Agent Trophy (200+ Lives)", category: "Persistency & Branch", body: "LIC Branch 912", highlight: "Protected 200+ lives in a single financial year" },
  { year: "2011", title: "First MDRT Qualification Trophy", category: "MDRT & Global", body: "Million Dollar Round Table", highlight: "Represented branch at international forum" },
  { year: "2008", title: "Induction to LIC Chairman’s Club", category: "Club Honors", body: "LIC of India", highlight: "Elevated from Zonal to apex national tier" },
  { year: "2005", title: "Zonal Manager’s Club Shield", category: "Club Honors", body: "LIC Central Zone", highlight: "Ranked top 15 advisors across the region" },
  { year: "1998", title: "Divisional Manager’s Club Award", category: "Persistency & Branch", body: "LIC Divisional Office", highlight: "First major multi-year quality milestone" },
];

export type TestimonialCategory =
  | "All"
  | "Claim Support"
  | "Child Education"
  | "Retirement Planning"
  | "Family Protection"
  | "Business Continuity";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  category: Exclude<TestimonialCategory, "All">;
  policyType: string;
  clientSince: string;
  rating: number;
  featured?: boolean;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "kulkarni-family",
    name: "Dr. Arvind & Meera Kulkarni",
    role: "Three-Generation Family Clients",
    city: "Sausar",
    category: "Family Protection",
    policyType: "Whole Life, Education & Pension Portfolio",
    clientSince: "1988",
    rating: 5,
    featured: true,
    quote:
      "My father took his very first LIC policy with Lahuba Adlak ji in 1988 over a cup of tea in our living room. Today, he manages policies for me, my wife, and our two children who just began university. Over nearly four decades, he has never pushed a single plan we didn’t need — every maturity arrived on time, and every nominee detail has stayed spotless.",
  },
  {
    id: "deshmukh-claim",
    name: "Sunita Deshmukh",
    role: "School Principal",
    city: "Borgaon",
    category: "Claim Support",
    policyType: "Term & Endowment Claim Settlement",
    clientSince: "1999",
    rating: 5,
    quote:
      "When we lost my husband suddenly in 2021, paperwork was the last thing our family could bear. Adlak ji came to our home, gently organised every document, followed up with the branch personally, and ensured the full claim reached our account without a single stressful trip. That kindness cannot be measured in numbers.",
  },
  {
    id: "patel-business",
    name: "Vikramaditya & Neha Joshi",
    role: "Manufacturing Business Owners",
    city: "Chhindwara",
    category: "Business Continuity",
    policyType: "Jeevan Umang & Term Protection",
    clientSince: "2004",
    rating: 5,
    quote:
      "He structured our personal protection separately from our factory liabilities with crystal clarity. Having a seasoned advisor who has watched four economic cycles brings a calm perspective no mobile app can replace.",
  },
  {
    id: "nair-education",
    name: "Raghavan & Priya Nair",
    role: "IT Director & Architect",
    city: "Nagpur",
    category: "Child Education",
    policyType: "Jeevan Lakshya & Amritbaal",
    clientSince: "2011",
    rating: 5,
    quote:
      "Our daughter’s engineering tuition came smoothly out of the Jeevan Lakshya maturity we planned with him over a decade ago. Even today, he sends thoughtful annual review reminders before every renewal date.",
  },
  {
    id: "iyer-retirement",
    name: "Retd. Col. Prakash Iyer",
    role: "Armed Forces Veteran",
    city: "Sausar",
    category: "Retirement Planning",
    policyType: "Jeevan Akshay VII & New Jeevan Shanti",
    clientSince: "2001",
    rating: 5,
    quote:
      "I wanted predictable, stress-free monthly pension income alongside my service pension so my wife would always feel financially independent. His annuity comparison chart explained every joint-life clause honestly.",
  },
  {
    id: "mehta-nri",
    name: "Siddharth Mehta",
    role: "Senior Financial Analyst (NRI)",
    city: "Singapore / Chhindwara",
    category: "Family Protection",
    policyType: "High-Cover Term & Legacy Savings",
    clientSince: "2016",
    rating: 5,
    quote:
      "Managing Indian policies from abroad can get confusing quickly. His office handles digital reviews, NEFT updates, and tax certificates promptly over WhatsApp and email with extraordinary professionalism.",
  },
  {
    id: "chavan-parents",
    name: "Ganesh & Kavita Chavan",
    role: "Civil Engineer",
    city: "Pandhurna",
    category: "Child Education",
    policyType: "Jeevan Labh & Child Savings",
    clientSince: "2009",
    rating: 5,
    quote:
      "What sets him apart is patience. He sat with us for two hours explaining surrender values, bonus history, and premium-paying timelines in plain Hindi, Marathi, and English before letting us sign anything.",
  },
  {
    id: "bhatia-retirement",
    name: "Harpreet Singh Bhatia",
    role: "Chartered Accountant",
    city: "Nagpur",
    category: "Retirement Planning",
    policyType: "Jeevan Umang Whole Life Income",
    clientSince: "2007",
    rating: 5,
    quote:
      "As a CA, I scrutinise every financial illustration closely. Adlak ji is transparent about guarantees versus non-guaranteed bonuses, understands tax laws thoroughly, and earns respect the honest way.",
  },
];

export type GalleryCategory = "All" | "Recognition" | "Client Moments" | "Heritage" | "Seminars";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  year: string;
  location: string;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gala-2024",
    src: "/images/ceremony-stage.jpg",
    alt: "Senior advisor receiving a gold achievement trophy on stage at an annual insurance awards gala",
    title: "Annual Chairman’s Club Gala",
    category: "Recognition",
    year: "2024",
    location: "Central Zone Convention, Bhopal",
    caption: "Receiving annual distinction honouring 18 consecutive years of Chairman’s Club membership and spotless persistency.",
  },
  {
    id: "trophies-collection",
    src: "/images/awards-showcase.jpg",
    alt: "Collection of crystal and antique gold corporate achievement trophies and framed merit plaques",
    title: "Four Decades of Honours",
    category: "Recognition",
    year: "1990 – 2026",
    location: "Advisory Chamber",
    caption: "Selected crystal shields, Chairman’s Club plaques, and MDRT citations gathered over 40 years of client stewardship.",
  },
  {
    id: "multi-gen-review",
    src: "/images/family-meeting.jpg",
    alt: "Senior advisor reviewing financial folders over tea with a middle-aged couple and their elderly parents",
    title: "Annual Three-Generation Review",
    category: "Client Moments",
    year: "2025",
    location: "Borgaon Office, Sausar",
    caption: "Sitting down with parents and adult children to align retirement annuities, nominees, and education milestones.",
  },
  {
    id: "family-veranda",
    src: "/images/legacy-family-home.jpg",
    alt: "Happy multi-generational Indian family smiling together on a sunlit home veranda",
    title: "Peace of Mind Across Generations",
    category: "Client Moments",
    year: "2025",
    location: "Chhindwara District, MP",
    caption: "The true purpose behind every policy review — quiet confidence shared by grandparents, parents, and grandchildren.",
  },
  {
    id: "seminar-2023",
    src: "/images/seminar-event.jpg",
    alt: "Senior advisor speaking at an intimate financial literacy and retirement planning seminar",
    title: "Retirement & Estate Readiness Workshop",
    category: "Seminars",
    year: "2023",
    location: "Community Hall, Sausar",
    caption: "Hosting an educational seminar for families on structuring guaranteed pensions, nominations, and claim readiness.",
  },
  {
    id: "advisory-office",
    src: "/images/heritage-office.jpg",
    alt: "Refined heritage advisory office with dark teak desk, cream leather chairs, and sunlit bookshelves",
    title: "The Advisory Chamber",
    category: "Heritage",
    year: "2026",
    location: "Borgaon, Sausar (480106)",
    caption: "A calm, welcoming space designed for unhurried conversations about lifelong protection and family goals.",
  },
  {
    id: "ledger-desk",
    src: "/images/heritage-desk-detail.jpg",
    alt: "Classic brass fountain pen resting on a cream cloth-bound ledger next to brass spectacles and masala chai",
    title: "The Craft of Personal Record-Keeping",
    category: "Heritage",
    year: "1986 – 2026",
    location: "Advisory Desk",
    caption: "From handwritten cloth-bound renewal registers in 1986 to digital vaults today — every client record is cared for personally.",
  },
  {
    id: "portrait-milestone",
    src: "/images/advisor-portrait.jpg",
    alt: "Editorial studio portrait of the senior LIC advisor in a tailored navy suit and antique gold tie",
    title: "Ruby Jubilee Portrait (40 Years)",
    category: "Heritage",
    year: "2026",
    location: "Studio Portrait",
    caption: "Marking forty uninterrupted years dedicated to ethical life insurance counseling with LIC of India.",
  },
];

export interface DocumentChecklist {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export const documentChecklists: DocumentChecklist[] = [
  {
    id: "new-policy",
    title: "New LIC Policy Proposal",
    summary: "Standard KYC and income documents typically required to issue a new policy smoothly.",
    items: [
      "PAN Card & Aadhaar Card (self-attested)",
      "Age proof (Birth Certificate, Passport, School Leaving, or PAN)",
      "Recent passport-size photographs (2 copies)",
      "Last 3 years ITR or salary slips (for high sum assured term/savings plans)",
      "Cancelled cheque or bank passbook copy for NEFT mandate",
    ],
  },
  {
    id: "maturity-claim",
    title: "Maturity & Survival Benefit Claim",
    summary: "Keep these ready 30 days before your policy maturity date for fast direct bank credit.",
    items: [
      "Original Policy Bond document",
      "Signed Discharge Form (Form 3825 — supplied by our office)",
      "Self-attested PAN & Aadhaar copy",
      "Cancelled cheque showing printed account holder name & IFSC",
      "Revenue stamp (where applicable per LIC guidelines)",
    ],
  },
  {
    id: "death-claim",
    title: "Compassionate Death Claim Assistance",
    summary: "Our office personally prepares these forms so families face minimal paperwork.",
    items: [
      "Original Policy Bond & Municipal Death Certificate",
      "Claimant’s Statement (Form 3783) & NEFT Mandate",
      "Nominee’s KYC (PAN, Aadhaar) & cancelled bank cheque",
      "Hospital/medical records (for early claims within 3 years, if applicable)",
      "Police FIR & post-mortem report (only in case of accidental claims)",
    ],
  },
  {
    id: "nomination-revival",
    title: "Policy Revival, Loan & Nominee Update",
    summary: "Essential items to bring lapsed policies back into force or keep nominations current.",
    items: [
      "Original Policy Bond & latest premium receipt",
      "Declaration of Good Health (Form 680) for revivals",
      "KYC of updated nominee (for Section 39 nomination change)",
      "Updated address proof / mobile & email for SMS alerts",
    ],
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatIndianCompact(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return formatINR(amount);
}
