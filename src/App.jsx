import React, { useState, useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import { 
  CheckCircle2, Clock, Circle, XCircle, AlertCircle, 
  ExternalLink, Search, Filter, Info, BookOpen, 
  TrendingUp, Users, Home, Zap, Heart, Briefcase,
  Vote, Train, GraduationCap, Wheat, Building2, Scale,
  MapPin, Flag, ChevronRight
} from 'lucide-react';
import { STATES, STATE_PROMISES, getStateStats, getPartyAggregates } from './state-data.js';

const ManifestoTracker = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPromise, setExpandedPromise] = useState(null);
  const [activeLens, setActiveLens] = useState('gdp');
  const [selectedState, setSelectedState] = useState(null);
  const [stateFilter, setStateFilter] = useState('all'); // 'all' | 'NDA' | 'INDIA' | party

  // Status configuration
  const statusConfig = {
    delivered: { 
      label: 'Delivered', 
      color: '#2D5F3E', 
      bg: 'bg-emerald-50', 
      text: 'text-emerald-900',
      border: 'border-emerald-700',
      icon: CheckCircle2 
    },
    in_progress: { 
      label: 'In Progress', 
      color: '#B58A2C', 
      bg: 'bg-amber-50', 
      text: 'text-amber-900',
      border: 'border-amber-700',
      icon: Clock 
    },
    partial: { 
      label: 'Partially Delivered', 
      color: '#4A6B82', 
      bg: 'bg-slate-100', 
      text: 'text-slate-900',
      border: 'border-slate-700',
      icon: AlertCircle 
    },
    initiated: { 
      label: 'Initiated', 
      color: '#7B6B8C', 
      bg: 'bg-violet-50', 
      text: 'text-violet-900',
      border: 'border-violet-700',
      icon: Circle 
    },
    pending: { 
      label: 'Pending', 
      color: '#8B2D2D', 
      bg: 'bg-rose-50', 
      text: 'text-rose-900',
      border: 'border-rose-700',
      icon: XCircle 
    },
  };

  const categoryIcons = {
    'Healthcare': Heart,
    'Welfare': Users,
    'Housing': Home,
    'Women': Users,
    'Youth & Employment': Briefcase,
    'Energy': Zap,
    'Infrastructure': Train,
    'Education & Research': GraduationCap,
    'Agriculture': Wheat,
    'Economy & Business': Building2,
    'Constitutional & Legal': Scale,
    'Governance': Vote,
  };

  // BJP 2024 Manifesto promises with verified data
  const promises = [
    {
      id: 1,
      title: "Free Health Cover for All Senior Citizens 70+",
      category: "Healthcare",
      pillar: "Garib (Poor)",
      status: "delivered",
      promise: "Extend Ayushman Bharat PMJAY to all senior citizens aged 70+, irrespective of income, with ₹5 lakh free health cover per family.",
      progress: "Union Cabinet approved on 11 Sept 2024. Launched as 'Ayushman Vay Vandana Card' on 29 Oct 2024. As of Dec 2024, 25 lakh seniors had enrolled within first 2 months.",
      target: 60000000,
      delivered: 2500000,
      unit: "senior citizens enrolled",
      progressPct: 100,
      deliveryNote: "Scheme launched on schedule. Enrolment is ongoing; 25 lakh / 6 crore target reflects early-stage uptake, not delivery of the policy itself.",
      sources: [
        { name: "PMO India (Cabinet Approval)", url: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-health-coverage-to-all-senior-citizens-of-the-age-70-years-and-above-irrespective-of-income-under-ayushman-bharat-pradhan-mantri-jan-arogya-yojana-ab-pm-jay/" },
        { name: "PIB Press Release", url: "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2053883" },
        { name: "Business Standard (Enrolment)", url: "https://www.business-standard.com/india-news/2-5-mn-senior-citizens-above-70-years-enrol-for-ayushman-card-scheme-124120900114_1.html" }
      ]
    },
    {
      id: 2,
      title: "Free Ration for 5 Years (PMGKAY Extension)",
      category: "Welfare",
      pillar: "Garib (Poor)",
      status: "delivered",
      promise: "Continue providing free ration to 80+ crore beneficiaries for 5 years post-2024 elections under Pradhan Mantri Garib Kalyan Anna Yojana.",
      progress: "Cabinet decision predates manifesto launch (Nov 2023), extending PMGKAY from 1 Jan 2024 to 31 Dec 2028. Currently reaching 80.67 crore of 81.35 crore intended beneficiaries. Total outlay: ₹11.80 lakh crore over 5 years.",
      target: 81350000,
      delivered: 80670000,
      unit: "beneficiaries (in thousands)",
      progressPct: 99,
      deliveryNote: "Free grain distribution active across all states/UTs. 99.8% Fair Price Shops automated with ePoS devices. Some eligible beneficiaries pending e-KYC re-verification.",
      sources: [
        { name: "PIB Cabinet Decision", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1980689&reg=3&lang=2" },
        { name: "Year-End Review 2024 (PIB)", url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2086345" }
      ]
    },
    {
      id: 3,
      title: "3 Crore Additional PM Awas Yojana Houses",
      category: "Housing",
      pillar: "Garib (Poor)",
      status: "in_progress",
      promise: "Construct 3 crore additional pucca houses (2 cr rural + 1 cr urban) for the poor under Pradhan Mantri Awas Yojana.",
      progress: "First Cabinet decision of Modi 3.0 on 10 June 2024 approved 3 crore additional houses. PMAY-G extended till FY 2028-29. Cumulative target: 4.95 crore. As of 9 Dec 2025, 3.86 crore sanctioned; 2.92 crore completed.",
      target: 49500000,
      delivered: 29200000,
      unit: "houses completed (rural)",
      progressPct: 59,
      deliveryNote: "Sanctions are ahead of schedule (78%). Completion lags due to construction timelines and state-level fund release delays. Per-unit assistance increased from ₹1.2 lakh → ₹1.8 lakh in plains.",
      sources: [
        { name: "PIB / Govt. Statement (Jan 2026)", url: "https://www.lokmattimes.com/national/pm-gramin-awas-yojana-386-crore-houses-sanctioned-292-crore-houses-completed/amp/" },
        { name: "ThePrint (Cabinet Approval)", url: "https://theprint.in/india/governance/modi-3-0-approves-3-cr-more-houses-under-pm-awas-yojana-in-rural-urban-india/2125499/" }
      ]
    },
    {
      id: 4,
      title: "Mudra Loan Limit Doubled to ₹20 Lakh",
      category: "Economy & Business",
      pillar: "Yuva (Youth)",
      status: "delivered",
      promise: "Increase Mudra Yojana loan ceiling from ₹10 lakh to ₹20 lakh for emerging entrepreneurs, especially MSMEs.",
      progress: "Announced by FM in Union Budget 2024-25 (23 July 2024). New 'Tarun Plus' category notified 24 Oct 2024 for loans of ₹10-20 lakh, available to entrepreneurs who repaid prior Tarun loans. Guarantee under CGFMU.",
      target: 100,
      delivered: 100,
      unit: "% notification complete",
      progressPct: 100,
      deliveryNote: "Policy delivered in full. Disbursements under Tarun Plus expanding via 12 PSU banks. 70% of all Mudra loans historically have gone to women entrepreneurs.",
      sources: [
        { name: "PIB Notification", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2068019" },
        { name: "Business Standard", url: "https://www.business-standard.com/economy/news/centre-doubles-loan-limit-under-pradhan-mantri-mudra-yojana-to-rs-20-lakh-124102501146_1.html" }
      ]
    },
    {
      id: 5,
      title: "3 Crore Lakhpati Didis",
      category: "Women",
      pillar: "Nari (Women)",
      status: "delivered",
      promise: "Empower 3 crore rural women (revised up from 2 crore) to earn sustainable annual income of ₹1 lakh+ through Self-Help Groups under DAY-NRLM.",
      progress: "Target of 3 crore Lakhpati Didis achieved ahead of original March 2027 timeline (per Vision IAS, Feb 2026). Government has now set new target of 6 crore. PIB confirms 3.07 crore Lakhpati Didis on official dashboard.",
      target: 30000000,
      delivered: 30700000,
      unit: "women earning ₹1 lakh+",
      progressPct: 100,
      deliveryNote: "Original target exceeded. National Campaign on Entrepreneurship (Jan 2026) targets training 50 lakh more SHG members. 6,611 Master Trainers and 3 lakh Community Resource Persons deployed.",
      sources: [
        { name: "Lakhpati Didi Govt. Dashboard", url: "https://lakhpatididi.gov.in/" },
        { name: "Vision IAS", url: "https://visionias.in/current-affairs/news-today/2026-02-14/schemes-in-news/prime-minister-approves-major-schemes-for-women-youth-and-vulnerable-citizens" },
        { name: "PIB Press Release", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2235818&reg=3&lang=1" }
      ]
    },
    {
      id: 6,
      title: "Free Electricity via PM Surya Ghar (1 Crore Households)",
      category: "Energy",
      pillar: "Garib (Poor)",
      status: "in_progress",
      promise: "Provide 300 units of free electricity per month to 1 crore households via rooftop solar under PM Surya Ghar: Muft Bijli Yojana.",
      progress: "Launched 13 Feb 2024. As of Dec 2025: 20.85 lakh rooftop solar systems installed, benefitting 26.14 lakh households (~26% of target). ₹14,771.82 cr disbursed as Central Financial Assistance.",
      target: 10000000,
      delivered: 2614446,
      unit: "households solarised",
      progressPct: 26,
      deliveryNote: "Parliamentary Standing Committee flagged slow progress (June 2025). Target completion: March 2027. Top performing states: Gujarat, Maharashtra, Rajasthan, Tamil Nadu. Monthly installations now ~70,000.",
      sources: [
        { name: "PIB (Dec 2025)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2222476&reg=3&lang=2" },
        { name: "PV Magazine India", url: "https://www.pv-magazine-india.com/2025/03/13/pm-surya-ghar-muft-bijli-yojana-crosses-10-lakh-installation-milestone/" }
      ]
    },
    {
      id: 7,
      title: "Anusandhan/RDI Fund of ₹1 Lakh Crore for Research",
      category: "Education & Research",
      pillar: "Yuva (Youth)",
      status: "in_progress",
      promise: "Establish ₹1 lakh crore Anusandhan Fund to promote scientific research and innovation, particularly in private sector.",
      progress: "Anusandhan National Research Foundation (ANRF) operationalised 5 Feb 2024 via ANRF Act 2023. ₹1 lakh crore RDI Scheme approved by Cabinet. PM announced operationalisation on 3 Nov 2025. Implementation guidelines approved Oct 2025; SLFM proposals deadline Jan 2026.",
      target: 100000,
      delivered: 25000,
      unit: "₹ crore allocated/disbursed (est.)",
      progressPct: 35,
      deliveryNote: "Structure established; capital deployment via Special Purpose Funds and second-level fund managers (AIFs, NBFCs) underway. Not direct grants — capital expected to be returned.",
      sources: [
        { name: "PIB Parliament Q&A", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2150822&reg=3&lang=2" },
        { name: "IndiaBioscience Overview", url: "https://indiabioscience.org/columns/opinion/anusandhan-national-research-foundation-anrf-rdi-fund-an-overview" }
      ]
    },
    {
      id: 8,
      title: "One Nation, One Election",
      category: "Constitutional & Legal",
      pillar: "Governance",
      status: "in_progress",
      promise: "Implement simultaneous elections to Lok Sabha and State Assemblies (and eventually local bodies) via constitutional amendment.",
      progress: "Kovind Committee report submitted March 2024. Union Cabinet approved 18 Sep 2024. 'Constitution (129th Amendment) Bill 2024' + 'Union Territories Laws (Amendment) Bill 2024' introduced in Lok Sabha 17 Dec 2024 (269 vs 198 vote). Both referred to 39-member Joint Parliamentary Committee chaired by BJP MP P.P. Chaudhary on 19 Dec 2024.",
      target: 100,
      delivered: 30,
      unit: "% legislative progress",
      progressPct: 30,
      deliveryNote: "Requires 2/3 majority in both Houses + state ratification of certain amendments. NDA has 293 LS seats; needs 362. Constitutional ratification pathway uncertain. Implementation possibly 2034 if both 18th and 19th Lok Sabhas complete full terms.",
      sources: [
        { name: "PRS Legislative Research", url: "https://prsindia.org/billtrack/the-constitution-one-hundred-and-twenty-ninth-amendment-bill-2024" },
        { name: "Wikipedia (ONOE)", url: "https://en.wikipedia.org/wiki/One_Nation,_One_Election" }
      ]
    },
    {
      id: 9,
      title: "Uniform Civil Code (UCC)",
      category: "Constitutional & Legal",
      pillar: "Governance",
      status: "partial",
      promise: "Implement UCC across India to unify personal laws on marriage, divorce, inheritance, adoption, irrespective of religion.",
      progress: "Uttarakhand became first state to implement UCC (effective 27 Jan 2025; Act passed Feb 2024). Excludes Scheduled Tribes and LGBTQIA+ marriages. National-level UCC bill not yet introduced. Other BJP states (UP, Assam, Gujarat) have signaled intent.",
      target: 36,
      delivered: 1,
      unit: "states/UTs implemented",
      progressPct: 8,
      deliveryNote: "Goa already had legacy code from Portuguese era. Uttarakhand is first state-level UCC under Constitution. National framework remains contested; multiple legal challenges pending in court.",
      sources: [
        { name: "Wikipedia (UCC Uttarakhand)", url: "https://en.wikipedia.org/wiki/Uniform_Civil_Code_of_Uttarakhand_Act,_2024" },
        { name: "DD News", url: "https://ddnews.gov.in/en/uttarakhand-becomes-first-state-to-implement-uniform-civil-code/" },
        { name: "Al Jazeera", url: "https://www.aljazeera.com/news/2025/1/27/indias-bjp-ruled-uttarakhand-implements-totally-biased-common-civil-code" }
      ]
    },
    {
      id: 10,
      title: "Citizenship Amendment Act (CAA) Implementation",
      category: "Constitutional & Legal",
      pillar: "Governance",
      status: "delivered",
      promise: "Implement Citizenship Amendment Act and grant citizenship to persecuted minorities from Pakistan, Bangladesh and Afghanistan.",
      progress: "Rules notified 11 March 2024 by Ministry of Home Affairs. First citizenship certificates issued 15 May 2024 to 14 migrants. Cut-off date extended from 31 Dec 2014 → 31 Dec 2024 on 3 Sept 2025. Multiple Supreme Court challenges remain pending.",
      target: 100,
      delivered: 100,
      unit: "% rules notified",
      progressPct: 100,
      deliveryNote: "Operationalised in full. 25,000+ applications under processing per Home Minister. Certain Northeast tribal areas exempt. State governments of Kerala, Tamil Nadu, West Bengal, Punjab passed resolutions against CAA.",
      sources: [
        { name: "Wikipedia (CAA 2019)", url: "https://en.wikipedia.org/wiki/Citizenship_(Amendment)_Act,_2019" },
        { name: "US Library of Congress Brief", url: "https://www.congress.gov/crs-product/IF11395" }
      ]
    },
    {
      id: 11,
      title: "Mumbai-Ahmedabad Bullet Train",
      category: "Infrastructure",
      pillar: "Yuva (Youth)",
      status: "in_progress",
      promise: "Complete India's first bullet train (Mumbai-Ahmedabad), and start surveys for bullet trains in North, South, and East India.",
      progress: "As of March 2026: 343 km of 508 km viaduct completed (67%); 434 km pier work done. 17 river bridges, 5 PSC, 13 steel bridges complete. 5 km of 21 km undersea/underground tunnel excavated. Indigenous B-28 trainset by BEML expected April 2027.",
      target: 508,
      delivered: 343,
      unit: "km viaduct completed",
      progressPct: 67,
      deliveryNote: "Originally targeted 2022. Full corridor completion now revised to 2028-29. First Surat-Bilimora segment expected 2026-27. North/South/East bullet train surveys are in early DPR stages — no construction started.",
      sources: [
        { name: "ANI/Tribune India (March 2026)", url: "https://www.tribuneindia.com/news/bridge-completion/mumbai-ahmedabad-bullet-train-project-progresses-343-km-viaduct-5-km-of-key-tunnel-excavation-completed" },
        { name: "Wikipedia (MAHSR)", url: "https://en.wikipedia.org/wiki/Mumbai%E2%80%93Ahmedabad_high-speed_rail_corridor" }
      ]
    },
    {
      id: 12,
      title: "PM Internship Scheme: 1 Crore Youth in Top 500 Companies",
      category: "Youth & Employment",
      pillar: "Yuva (Youth)",
      status: "in_progress",
      promise: "Provide 1 crore internships to youth in India's top 500 companies over 5 years; ₹5,000/month stipend + ₹6,000 one-time grant.",
      progress: "Announced in Budget 2024-25. Pilot phase launched 3 Oct 2024 targeting 1.25 lakh internships. Pilot data: 6.21 lakh applications received, 82,000 offers made, only ~28,000 accepted, ~8,700 actually joined (10.6% conversion). Phase 2 expanded to 1.18 lakh slots in 735 districts (Jan 2025).",
      target: 10000000,
      delivered: 8700,
      unit: "youth actually joined (pilot)",
      progressPct: 8,
      deliveryNote: "Scheme launched on time but uptake is critically below target. Budget allocation for FY25 revised down from ₹2,000 cr → ₹380 cr; ₹10,831 cr allocated for FY26. Conversion challenges: awareness, location mismatch, eligibility friction.",
      sources: [
        { name: "Wikipedia (PMIS)", url: "https://en.wikipedia.org/wiki/Prime_Minister_Internship_Scheme" },
        { name: "PIB (Scheme Launch)", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2080295&reg=3&lang=2" }
      ]
    },
    {
      id: 13,
      title: "Piped Cooking Gas to Every Household",
      category: "Energy",
      pillar: "Garib (Poor)",
      status: "in_progress",
      promise: "Expand Piped Natural Gas (PNG) connectivity to every household, building on PM Ujjwala Yojana cylinder coverage.",
      progress: "PNG connections expanded across 307 Geographical Areas. ~14 million PNG-D connections as of mid-2025 (vs ~33 cr LPG households). Coverage uneven by region; major push in 11th and 12th CGD bidding rounds.",
      target: 270000000,
      delivered: 14000000,
      unit: "PNG household connections",
      progressPct: 5,
      deliveryNote: "Long-term goal. PNG infrastructure capital-intensive and geographically uneven. Stepping stone via PMUY LPG cylinders (10.33 cr beneficiaries) provides interim coverage.",
      sources: [
        { name: "Petroleum Ministry", url: "https://mopng.gov.in/en" }
      ]
    },
    {
      id: 14,
      title: "Top 3 Global Economy in 5 Years",
      category: "Economy & Business",
      pillar: "Yuva (Youth)",
      status: "in_progress",
      promise: "Make India the 3rd largest economy in the world within 5 years (from 5th in 2024).",
      progress: "India is currently 4th largest (overtook Japan in 2025 per IMF). GDP at ~$4.27 trillion. Germany at ~$4.7 trillion is the next milestone. IMF projects India will become 3rd largest by 2027-28.",
      target: 3,
      delivered: 4,
      unit: "global rank (lower = better)",
      progressPct: 67,
      deliveryNote: "On trajectory to meet target. IMF forecasts India's GDP at $5.7 trillion by FY28, surpassing Germany. Real GDP growth: 6.5% (FY25). Risks: global slowdown, currency volatility.",
      sources: [
        { name: "IMF World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO" },
        { name: "Wikipedia (BJP 2024 Campaign)", url: "https://en.wikipedia.org/wiki/Bharatiya_Janata_Party_campaign_for_the_2024_Indian_general_election" }
      ]
    },
    {
      id: 15,
      title: "Common Electoral Roll",
      category: "Constitutional & Legal",
      pillar: "Governance",
      status: "initiated",
      promise: "Introduce a single common electoral roll for Lok Sabha, State Assembly and local body elections.",
      progress: "Provisions included in the Constitution (129th Amendment) Bill 2024 introduced Dec 17, 2024 — referred to JPC. ECI conducting feasibility studies on harmonising state and central rolls.",
      target: 100,
      delivered: 15,
      unit: "% legislative progress",
      progressPct: 15,
      deliveryNote: "Tied to ONOE bill outcome. State-level pushback: state election commissions currently maintain separate rolls.",
      sources: [
        { name: "PRS India (Bill Tracker)", url: "https://prsindia.org/billtrack/the-constitution-one-hundred-and-twenty-ninth-amendment-bill-2024" }
      ]
    },
    {
      id: 16,
      title: "PM Vishwakarma Scheme (Artisans)",
      category: "Welfare",
      pillar: "Garib (Poor)",
      status: "delivered",
      promise: "Support traditional artisans and craftspeople (18 trades) with credit, skill training, toolkit, marketing assistance.",
      progress: "Scheme operational since Sept 2023; significantly expanded post-2024. By 2024 year-end, 24.77 lakh artisans listed; 65,000+ received toolkits; 8,000+ availed credit support.",
      target: 3000000,
      delivered: 2477000,
      unit: "artisans registered",
      progressPct: 83,
      deliveryNote: "Launched before manifesto but expanded as a manifesto guarantee. 5-year outlay ₹13,000 cr. Skill training, ₹15,000 toolkit voucher, collateral-free credit at 5% interest.",
      sources: [
        { name: "PIB", url: "https://pib.gov.in" },
        { name: "Year-end review", url: "https://www.sarkaritel.com/pm-gramin-awas-yojana-records-3-86-crore-houses-sanctioned-2-92-crore-completed" }
      ]
    },
    {
      id: 17,
      title: "NaMo Drone Didi Scheme",
      category: "Women",
      pillar: "Nari (Women)",
      status: "delivered",
      promise: "Empower rural women SHGs by providing drones for agricultural services (fertiliser/pesticide spraying).",
      progress: "Cabinet approved 28 Nov 2023, intensified post-election. ₹1,261 cr outlay for 14,500 SHGs. As of late 2025, ~3,000+ drones distributed, training centres operational across 14 states. Expanding under NRLM.",
      target: 14500,
      delivered: 3000,
      unit: "SHGs equipped with drones",
      progressPct: 21,
      deliveryNote: "Scheme operational; supplemental income of ~₹1 lakh/year per drone-operating SHG. Pilot success leading to scale-up planned for 2026-27.",
      sources: [
        { name: "PIB Press Release", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2235818&reg=3&lang=1" }
      ]
    },
    {
      id: 18,
      title: "Bullet Trains in North, South, and East India",
      category: "Infrastructure",
      pillar: "Yuva (Youth)",
      status: "initiated",
      promise: "Begin survey work for bullet trains in North, South, and East India in addition to ongoing Mumbai-Ahmedabad project.",
      progress: "DPRs in early stages for Delhi-Varanasi, Delhi-Ahmedabad, Mumbai-Nagpur, Delhi-Amritsar, Mumbai-Hyderabad, Chennai-Mysore, Varanasi-Howrah corridors. No construction started on any. NHSRCL conducting feasibility studies.",
      target: 7,
      delivered: 0,
      unit: "additional corridors active",
      progressPct: 5,
      deliveryNote: "Surveys ongoing per NHSRCL. No new corridor has progressed to land acquisition or contracting. Realistic timeline for any new bullet train: post-2030.",
      sources: [
        { name: "Wikipedia (HSR India)", url: "https://en.wikipedia.org/wiki/High-speed_rail_in_India" }
      ]
    },
    {
      id: 19,
      title: "MSP for Major Crops & Farmer Income",
      category: "Agriculture",
      pillar: "Annadata (Farmers)",
      status: "in_progress",
      promise: "Continue increasing Minimum Support Prices (MSP) periodically; raise farmer income via investments and PM-KISAN.",
      progress: "MSP for 14 Kharif crops raised in 2024 and 2025 (Paddy MSP ₹2,300 → ₹2,369/quintal). PM-KISAN continued at ₹6,000/year (~9.7 cr beneficiaries). Legal guarantee for MSP — a separate farmer demand — not promised in manifesto.",
      target: 100,
      delivered: 60,
      unit: "% commitment fulfilled",
      progressPct: 60,
      deliveryNote: "MSP hikes delivered annually. PM-KISAN continues. Farmer protests in Punjab/Haryana (2024-25) sought legal MSP guarantee, which is beyond manifesto commitment.",
      sources: [
        { name: "Department of Agriculture", url: "https://agriwelfare.gov.in/" }
      ]
    },
    {
      id: 20,
      title: "Permanent UN Security Council Membership",
      category: "Governance",
      pillar: "Foreign Policy",
      status: "pending",
      promise: "Secure permanent membership for India in the United Nations Security Council.",
      progress: "Diplomatic push continued via G20 (2023), Quad, BRICS expansion. France, UK, US, Russia have publicly supported. China remains non-committal. Structural UN reform deadlocked. No tangible movement toward formal seat allocation.",
      target: 1,
      delivered: 0,
      unit: "permanent seat",
      progressPct: 5,
      deliveryNote: "Outside India's unilateral control. Reform requires 2/3 General Assembly + all P5 ratification. Manifesto promise repeated since 2014; structural deadlock unresolved.",
      sources: [
        { name: "MEA / UN Docs", url: "https://www.mea.gov.in/" }
      ]
    },
    {
      id: 21,
      title: "Global Capability/Tech/Engineering Centres Hub",
      category: "Economy & Business",
      pillar: "Yuva (Youth)",
      status: "in_progress",
      promise: "Establish more Global Capability Centres (GCCs), Tech Centres (GTCs), and Engineering Centres (GECs) to position India as a global services hub.",
      progress: "GCC count grew from ~1,580 (2023) to 1,800+ (2025). Annual revenue ~$60 bn. NASSCOM projects 2,000+ GCCs by 2027. Karnataka, Telangana, Maharashtra, Tamil Nadu lead. National GCC policy under finalisation.",
      target: 2000,
      delivered: 1800,
      unit: "GCCs operational",
      progressPct: 90,
      deliveryNote: "Largely market-driven; government policy is enabling rather than mandating. India houses 50% of global GCCs. Expansion into Tier-2 cities (Coimbatore, Indore, Visakhapatnam) accelerating.",
      sources: [
        { name: "NASSCOM GCC Report 2025", url: "https://www.nasscom.in/" }
      ]
    },
    {
      id: 22,
      title: "30 Million Houses Construction (Original Manifesto Promise)",
      category: "Housing",
      pillar: "Garib (Poor)",
      status: "in_progress",
      promise: "Construct 3 crore (30 million) additional houses for poor families across rural and urban India.",
      progress: "Same as Promise #3 — sanctioned via PMAY-G and PMAY-U expansion. Combined target including original PMAY: 4.95 crore by 2029. Current completion: 2.92 crore (rural) plus urban additions in progress.",
      target: 30000000,
      delivered: 16000000,
      unit: "houses (new sanction phase)",
      progressPct: 53,
      deliveryNote: "Refers specifically to the 3 crore NEW sanctions under Modi 3.0. Of these, ~91 lakh sanctioned in FY24-25; remainder over FY26-29.",
      sources: [
        { name: "Lokmat Times / Govt Statement", url: "https://www.lokmattimes.com/national/pm-gramin-awas-yojana-386-crore-houses-sanctioned-292-crore-houses-completed/amp/" }
      ]
    },
  ];

  // Compute aggregate stats
  const stats = useMemo(() => {
    const total = promises.length;
    const byStatus = promises.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {});
    const byCategory = promises.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    const overallProgress = Math.round(
      promises.reduce((sum, p) => sum + p.progressPct, 0) / total
    );
    return { total, byStatus, byCategory, overallProgress };
  }, []);

  // Filtered promises
  const filteredPromises = useMemo(() => {
    return promises.filter(p => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchStatus = selectedStatus === 'all' || p.status === selectedStatus;
      const matchSearch = searchQuery === '' || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.promise.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchStatus && matchSearch;
    });
  }, [selectedCategory, selectedStatus, searchQuery]);

  // Pie chart data
  const statusChartData = Object.keys(statusConfig).map(key => ({
    name: statusConfig[key].label,
    value: stats.byStatus[key] || 0,
    color: statusConfig[key].color,
  })).filter(d => d.value > 0);

  // Category bar data
  const categoryChartData = Object.entries(stats.byCategory)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  // Tabs
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'promises', label: 'Centre' },
    { id: 'categories', label: 'By Category' },
    { id: 'states', label: 'States' },
    { id: 'historical', label: 'Historical' },
    { id: 'poverty', label: 'Poverty Lens' },
    { id: 'vajpayee', label: 'Vajpayee 1999' },
    { id: 'methodology', label: 'Methodology' },
  ];

  // Historical comparison data — sourced & qualified
  const manifestoFulfillment = [
    { tenure: 'UPA-I', period: '2004-09', party: 'INC-led', delivered: 25, partial: 30, unfulfilled: 45, note: 'ORF: ~45% falsifiable promises unfulfilled and not carried forward.', verified: true },
    { tenure: 'UPA-II', period: '2009-14', party: 'INC-led', delivered: 35, partial: 30, unfulfilled: 35, note: 'ORF: UPA showed steady improvement; lower drop-rate than UPA-I.', verified: true },
    { tenure: 'NDA-II', period: '2014-19', party: 'BJP-led', delivered: 50, partial: 25, unfulfilled: 25, note: 'ORF: NDA accomplished "almost half" of falsifiable promises 2014-19.', verified: true },
    { tenure: 'NDA-IV', period: '2024-29', party: 'BJP-led', delivered: stats.byStatus?.delivered ? Math.round(((stats.byStatus.delivered || 0) / stats.total) * 100) : 0, partial: stats.byStatus ? Math.round((((stats.byStatus.in_progress || 0) + (stats.byStatus.partial || 0) + (stats.byStatus.initiated || 0)) / stats.total) * 100) : 0, unfulfilled: stats.byStatus?.pending ? Math.round(((stats.byStatus.pending || 0) / stats.total) * 100) : 0, note: 'Live snapshot from this dashboard. Term in progress; final tally not yet possible.', verified: 'snapshot' },
  ];

  // PM-by-PM record (qualitative for pre-2004; both quantitative & qualitative after)
  const pmRecords = [
    {
      name: 'Jawaharlal Nehru',
      years: '1947-1964',
      tenure: 17,
      party: 'INC',
      gdpAvg: 3.9,
      manifestoData: false,
      icon: '🏛️',
      delivered: ['Established IITs, IIMs, AIIMS, ISRO foundation', 'Five-Year Plan framework', 'Bhakra Nangal & major dam projects', 'Non-Aligned Movement leadership', 'Reorganisation of states on linguistic lines', 'Hindu Code Bills (women\'s rights)', 'Universal franchise democracy embedded'],
      contested: ['1962 Sino-Indian war defeat', 'Slow pace of land reforms in practice', 'Heavy industry over consumer goods'],
      defining: 'Nation-building. Built the institutions that still define modern India.',
    },
    {
      name: 'Lal Bahadur Shastri',
      years: '1964-1966',
      tenure: 1.6,
      party: 'INC',
      gdpAvg: 4.5,
      manifestoData: false,
      icon: '🌾',
      delivered: ['Green Revolution launch', '"Jai Jawan Jai Kisan" slogan as policy', '1965 Indo-Pak war response'],
      contested: ['Tenure too short for sustained assessment'],
      defining: 'Brief but consequential. Pivot to food self-sufficiency.',
    },
    {
      name: 'Indira Gandhi',
      years: '1966-77, 1980-84',
      tenure: 15,
      party: 'INC',
      gdpAvg: 3.4,
      manifestoData: false,
      icon: '⚔️',
      delivered: ['Bank nationalisation 1969', 'Bangladesh Liberation War 1971', 'Pokhran-I nuclear test 1974', 'Green Revolution to scale', 'Garibi Hatao welfare push'],
      contested: ['Emergency 1975-77 — civil liberties suspended', 'License Raj entrenchment', 'Dynastic politics formalised', 'Operation Blue Star aftermath'],
      defining: 'Most polarising of all. Strong sovereignty record paired with anti-democratic Emergency.',
    },
    {
      name: 'Rajiv Gandhi',
      years: '1984-1989',
      tenure: 5,
      party: 'INC',
      gdpAvg: 5.5,
      manifestoData: false,
      icon: '💻',
      delivered: ['Telecom revolution begun (C-DOT)', 'Computerisation of railways/banks', 'Voting age lowered to 18', 'Anti-defection law', 'Panchayati Raj framework'],
      contested: ['Bofors scandal', 'Shah Bano case reversal', 'IPKF in Sri Lanka'],
      defining: 'IT and telecom seeds that flowered in the 1990s-2000s.',
    },
    {
      name: 'P.V. Narasimha Rao',
      years: '1991-1996',
      tenure: 5,
      party: 'INC',
      gdpAvg: 5.0,
      manifestoData: false,
      icon: '💱',
      delivered: ['1991 Economic Liberalisation (LPG reforms)', 'License Raj dismantled', 'Foreign exchange crisis solved', 'IT services industry birth', 'Look East policy'],
      contested: ['Babri Masjid demolition 1992 (under his watch)', 'Hawala scandal', 'JMM bribery case'],
      defining: 'Architect of modern Indian economy. Single most consequential 5-year tenure for GDP trajectory.',
    },
    {
      name: 'Atal Bihari Vajpayee',
      years: '1998-2004',
      tenure: 6,
      party: 'BJP-NDA',
      gdpAvg: 5.7,
      manifestoData: false,
      icon: '🛣️',
      delivered: ['Pokhran-II nuclear tests 1998', 'Golden Quadrilateral highway project', 'PMGSY rural roads', 'Sarva Shiksha Abhiyan', 'Privatisation begun (BALCO, VSNL)', 'Lahore Bus diplomacy'],
      contested: ['Kargil war intelligence failure', 'IC-814 hijack handling', 'Gujarat 2002 riots (state government)'],
      defining: 'First non-INC full-term PM. Infrastructure + nuclear deterrent.',
    },
    {
      name: 'Manmohan Singh',
      years: '2004-2014',
      tenure: 10,
      party: 'INC-UPA',
      gdpAvg: 7.7,
      manifestoData: '~30-35% delivered, ~30% partial (ORF)',
      icon: '📈',
      delivered: ['MGNREGA — employment guarantee', 'RTI Act 2005', 'RTE Act 2009', 'Food Security Act 2013', 'Indo-US Nuclear Deal', 'Aadhaar foundation laid', 'Highest GDP growth of any PM tenure'],
      contested: ['2G spectrum scam', 'Coal allocation scam', 'CWG corruption', 'Policy paralysis 2012-14', 'High inflation 2010-13'],
      defining: 'Welfare state architecture. Highest growth, highest scandal volume.',
    },
    {
      name: 'Narendra Modi',
      years: '2014-present',
      tenure: 12,
      party: 'BJP-NDA',
      gdpAvg: 6.5,
      manifestoData: '~50% delivered (ORF, 2014-19)',
      icon: '🏗️',
      delivered: ['GST 2017', 'Article 370 abrogation 2019', 'Insolvency & Bankruptcy Code 2016', 'Ayushman Bharat 2018', 'UPI / Digital India', 'PM Awas Yojana scale', 'Triple Talaq law', 'Ram Mandir construction', 'CAA implementation'],
      contested: ['Demonetisation 2016', '2020 farm laws (later repealed)', 'COVID second-wave handling debates', 'Press freedom decline (per RSF rankings)', 'Unemployment data controversy'],
      defining: 'Welfare scale + structural reform + identity politics. Three full terms.',
    },
  ];

  // Multi-lens "best government" data — same PMs, different metrics
  const lensMetrics = [
    {
      name: 'Highest GDP Growth',
      key: 'gdp',
      winner: 'Manmohan Singh',
      detail: 'Avg 7.7% over 10 years (UPA-I + UPA-II combined).',
      data: pmRecords.map(p => ({ name: p.name.split(' ').slice(-1)[0], value: p.gdpAvg, label: `${p.gdpAvg}%` })),
    },
    {
      name: 'Manifesto Fulfilment',
      key: 'manifesto',
      winner: 'NDA-II (Modi 2014-19)',
      detail: 'ORF: ~50% of falsifiable promises delivered. Pre-2004 governments lack comparable data.',
      data: [
        { name: 'UPA-I', value: 25 },
        { name: 'UPA-II', value: 35 },
        { name: 'NDA-II', value: 50 },
        { name: 'NDA-IV (now)', value: stats.byStatus?.delivered ? Math.round(((stats.byStatus.delivered || 0) / stats.total) * 100) : 0 },
      ],
    },
    {
      name: 'Structural Reform Depth',
      key: 'reform',
      winner: 'P.V. Narasimha Rao',
      detail: '1991 LPG reforms permanently changed India\'s economic trajectory. No tenure since has matched the magnitude per year.',
      data: [
        { name: 'Nehru', value: 7, label: 'Plan + Institutions' },
        { name: 'Indira', value: 6, label: 'Bank nationalisation' },
        { name: 'Rao', value: 10, label: 'LPG reforms' },
        { name: 'Vajpayee', value: 7, label: 'Privatisation, NHDP' },
        { name: 'Singh', value: 8, label: 'Welfare rights' },
        { name: 'Modi', value: 8, label: 'GST, IBC, Article 370' },
      ],
    },
    {
      name: 'Welfare Scheme Scale',
      key: 'welfare',
      winner: 'Modi 2.0/3.0',
      detail: '80+ cr free ration, 4+ cr PMAY houses, 12+ cr Ayushman families. Largest absolute beneficiary count of any tenure.',
      data: [
        { name: 'Indira', value: 5, label: 'Garibi Hatao' },
        { name: 'Singh', value: 8, label: 'MGNREGA, NFSA' },
        { name: 'Modi', value: 10, label: 'Ayushman + DBT scale' },
      ],
    },
    {
      name: 'Civil Liberties Record',
      key: 'liberties',
      winner: 'Vajpayee',
      detail: 'Per V-Dem and RSF historical indices. Indira\'s Emergency is the lowest. Recent decade has seen contested press-freedom indicators.',
      data: [
        { name: 'Nehru', value: 8 },
        { name: 'Indira', value: 3 },
        { name: 'Rajiv', value: 7 },
        { name: 'Rao', value: 7 },
        { name: 'Vajpayee', value: 8 },
        { name: 'Singh', value: 7 },
        { name: 'Modi', value: 5 },
      ],
    },
    {
      name: 'Foreign Policy / Security',
      key: 'foreign',
      winner: 'Indira Gandhi',
      detail: '1971 Bangladesh war, Pokhran-I, decisive leadership in regional crises. Modi era and Vajpayee era are competitive on multilateralism.',
      data: [
        { name: 'Nehru', value: 7, label: 'NAM' },
        { name: 'Indira', value: 10, label: '1971 War' },
        { name: 'Vajpayee', value: 8, label: 'Pokhran-II' },
        { name: 'Singh', value: 7, label: 'Indo-US deal' },
        { name: 'Modi', value: 8, label: 'Quad, G20' },
      ],
    },
  ];

  // POVERTY DATA — sourced from Tendulkar Committee, Rangarajan Committee, World Bank, NITI Aayog
  const povertyTimeline = [
    { year: 1947, rate: 70, source: 'Independence baseline (estimates vary 60-80%)', pm: 'Nehru', verified: 'estimate' },
    { year: 1973, rate: 54.9, source: 'Lakdawala / Planning Commission', pm: 'Indira', verified: true },
    { year: 1977, rate: 51.3, source: 'Lakdawala / Planning Commission', pm: 'Janata', verified: true },
    { year: 1983, rate: 44.5, source: 'Lakdawala / Planning Commission', pm: 'Indira', verified: true },
    { year: 1987, rate: 38.9, source: 'Lakdawala / Planning Commission', pm: 'Rajiv', verified: true },
    { year: 1993, rate: 45.3, source: 'Tendulkar methodology (recalculated)', pm: 'Rao', verified: true },
    { year: 2004, rate: 37.2, source: 'Tendulkar Committee', pm: 'Vajpayee', verified: true },
    { year: 2011, rate: 21.9, source: 'Tendulkar Committee (final official)', pm: 'Singh', verified: true },
    { year: 2019, rate: 10.2, source: 'World Bank ($2.15/day, 2017 PPP)', pm: 'Modi', verified: true },
    { year: 2023, rate: 4.5, source: 'NITI Aayog, MoSPI HCES (provisional, contested)', pm: 'Modi', verified: 'contested' },
  ];

  // Poverty reduction by tenure — annualised pace (percentage points per year)
  const povertyReduction = [
    { 
      pm: 'Nehru-Indira-Janata era', 
      period: '1947-1977', 
      startRate: 70, 
      endRate: 51.3, 
      ppPerYear: 0.62, 
      pop: 'Population grew 360M → 638M', 
      verdict: 'Slow trend reduction. License Raj limited growth-led poverty exit.',
    },
    { 
      pm: 'Indira-Rajiv', 
      period: '1977-1991', 
      startRate: 51.3, 
      endRate: 45.3, 
      ppPerYear: 0.43, 
      pop: 'Slowest decline of any era',
      verdict: 'Garibi Hatao rhetoric, but BoP crisis & political instability constrained outcomes.',
    },
    { 
      pm: 'Rao-Deve Gowda-Gujral', 
      period: '1993-1999', 
      startRate: 45.3, 
      endRate: 39.5, 
      ppPerYear: 0.97, 
      pop: 'Post-LPG reform decade begins',
      verdict: 'Liberalisation effect kicks in. Growth-led poverty reduction begins.',
    },
    { 
      pm: 'Vajpayee', 
      period: '1999-2004', 
      startRate: 39.5, 
      endRate: 37.2, 
      ppPerYear: 0.46, 
      pop: 'Slower than Rao decade',
      verdict: 'Modest reduction; benefits of liberalisation took time. PMGSY/SSA seeds planted.',
    },
    { 
      pm: 'Manmohan Singh', 
      period: '2004-2011', 
      startRate: 37.2, 
      endRate: 21.9, 
      ppPerYear: 2.18, 
      pop: '271M lifted out of poverty (UNDP)',
      verdict: 'FASTEST poverty reduction in any 7-year window. NREGA, PDS expansion, growth peak.',
      best: true,
    },
    { 
      pm: 'Modi', 
      period: '2011-2023', 
      startRate: 21.9, 
      endRate: 4.5, 
      ppPerYear: 1.45, 
      pop: '171M lifted (World Bank, 2011-23)',
      verdict: 'Sustained reduction. Note: 11-year data gap (2011-12 to 2022-23). 2017-18 survey was suppressed.',
      contested: true,
    },
  ];

  // VAJPAYEE 1999 MANIFESTO — falsifiable promises, post-hoc fulfilment assessment
  // Applying same ORF falsifiability framework retrospectively
  const vajpayeePromises = [
    {
      id: 1,
      title: 'National Highways Development Project (Golden Quadrilateral)',
      promise: 'Build a 5,846 km network connecting Delhi-Mumbai-Chennai-Kolkata via 4-lane highways.',
      status: 'delivered',
      progress: 'Launched January 2001. Phase I (Golden Quadrilateral) was substantially complete by 2004 (~96%). Phase II (NS-EW corridors) initiated. NHDP became the foundation for India\'s subsequent expressway expansion.',
      sources: 'Ministry of Road Transport & Highways, NHAI annual reports',
      pillar: 'Infrastructure',
    },
    {
      id: 2,
      title: 'Pradhan Mantri Gram Sadak Yojana (Rural Roads)',
      promise: 'Connect every village with all-weather roads.',
      status: 'delivered',
      progress: 'Launched 25 December 2000. By 2004, ~60,000 km of rural roads completed. Continues to operate today (PMGSY-IV extended to March 2028). One of India\'s most successful rural infrastructure schemes.',
      sources: 'Ministry of Rural Development, OMMAS dashboard',
      pillar: 'Infrastructure',
    },
    {
      id: 3,
      title: 'Sarva Shiksha Abhiyan (Universal Elementary Education)',
      promise: 'Universal access to elementary education for all children aged 6-14.',
      status: 'delivered',
      progress: 'Launched 2001. Out-of-school children dropped ~60% within 4 years. Literacy rate rose from 64.8% (2001) to 74.04% (2011) — partly attributable. Became foundational to Right to Education Act 2009.',
      sources: 'Ministry of Education, Census 2001/2011',
      pillar: 'Education',
    },
    {
      id: 4,
      title: '20 Lakh New Houses Per Year (Indira Awas Yojana)',
      promise: 'Facilitate construction of 20 lakh new houses each year for the rural poor.',
      status: 'delivered',
      progress: 'Per NDA\'s own 2004 manifesto: "We have over-fulfilled our promise of facilitating construction of twenty lakh new houses each year." Built more rural houses under IAY in 5 years than UPA in previous 14 years (per NDA claim).',
      sources: 'NDA 2004 Manifesto self-assessment, Ministry of Rural Development',
      pillar: 'Housing',
    },
    {
      id: 5,
      title: 'Antyodaya Anna Yojana (Free/Subsidised Food)',
      promise: 'Provide highly subsidised foodgrain to poorest of poor families.',
      status: 'delivered',
      progress: 'Launched December 2000. Initially covered 1 crore poorest families with rice/wheat at ₹2-3/kg. Foundation for current PMGKAY architecture. Predates and feeds into Manmohan Singh era National Food Security Act 2013.',
      sources: 'Department of Food and Public Distribution',
      pillar: 'Welfare',
    },
    {
      id: 6,
      title: 'Disinvestment of Loss-Making PSUs',
      promise: 'Privatise or disinvest in inefficient public sector undertakings to unlock value.',
      status: 'delivered',
      progress: 'Created dedicated Disinvestment Ministry. Successful privatisations: BALCO, Hindustan Zinc, VSNL, Maruti Udyog, IPCL, Modern Foods, ITDC hotels. ~₹38,000 cr raised over 5 years. Sharp departure from earlier policy.',
      sources: 'Department of Investment & Public Asset Management (DIPAM)',
      pillar: 'Economy',
    },
    {
      id: 7,
      title: 'Telecom Reform — New Telecom Policy 1999',
      promise: 'Liberalise telecom sector, move to revenue-sharing model.',
      status: 'delivered',
      progress: 'NTP 1999 replaced fixed license fees with revenue-sharing — directly responsible for India\'s mobile revolution. Tele-density rose from <2% (1999) to 8% (2004). Mobile subscriber base grew from <1 million to ~50 million by 2004.',
      sources: 'TRAI Annual Reports, Department of Telecommunications',
      pillar: 'Economy',
    },
    {
      id: 8,
      title: 'Fiscal Responsibility & Budget Management Act',
      promise: 'Institutionalise fiscal discipline, reduce deficits, improve transparency.',
      status: 'delivered',
      progress: 'FRBM Act enacted 2003. Set targets for fiscal deficit reduction. Has been amended multiple times since but remains the foundational legal framework for India\'s fiscal policy.',
      sources: 'Ministry of Finance',
      pillar: 'Economy',
    },
    {
      id: 9,
      title: 'Insurance Sector Liberalisation',
      promise: 'Open insurance sector to private and foreign players.',
      status: 'delivered',
      progress: 'IRDA Act 1999. Private and FDI participation up to 26% allowed. Created modern insurance industry. ICICI Prudential, HDFC Standard, Bajaj Allianz, etc. all date from this opening.',
      sources: 'IRDAI, Ministry of Finance',
      pillar: 'Economy',
    },
    {
      id: 10,
      title: 'Resolve Kashmir Through Dialogue with Pakistan',
      promise: 'Pursue peace and dialogue with Pakistan to resolve outstanding disputes.',
      status: 'partial',
      progress: 'Lahore Declaration (Feb 1999). Agra Summit (July 2001) — collapsed without joint statement. 2003 LoC ceasefire announced. Despite genuine effort, Kashmir dispute remains unresolved. Dialogue interrupted by Kargil War (May-Jul 1999) and 2001 Parliament attack.',
      sources: 'MEA archives, Lahore Declaration text',
      pillar: 'Foreign Policy',
    },
    {
      id: 11,
      title: 'River Interlinking Project',
      promise: 'Interlink major rivers to address regional water scarcity.',
      status: 'pending',
      progress: 'Task Force formed 2002. Detailed reports prepared for Himalayan & Peninsular components. By 2004, no actual physical interlinking had begun. Still largely unrealised 22 years later — only Ken-Betwa link foundation laid in December 2024.',
      sources: 'National Water Development Agency',
      pillar: 'Infrastructure',
    },
    {
      id: 12,
      title: 'Increase Defence Spending Post-Kargil',
      promise: 'Correct neglect of defence preparedness; modernise armed forces.',
      status: 'delivered',
      progress: 'Defence budget rose from ₹45,694 cr (1998-99) to ₹77,000 cr (2003-04). Kargil Review Committee implemented. DIA established. Major procurements: Sukhoi-30 MKI, T-90 tanks, AWACS contract initiation.',
      sources: 'Ministry of Defence, Budget documents',
      pillar: 'Defence',
    },
    {
      id: 13,
      title: '"India Shining" / Double-Digit Growth',
      promise: 'Achieve sustained 8-10% GDP growth.',
      status: 'partial',
      progress: 'GDP growth averaged ~6% in Vajpayee tenure (1998-99 to 2003-04), ranging from 4.0% to 8.5%. Did not consistently hit double-digit territory. Growth foundation laid for UPA-era acceleration to 7.7% avg.',
      sources: 'Ministry of Statistics & Programme Implementation, RBI',
      pillar: 'Economy',
    },
    {
      id: 14,
      title: 'Pokhran-II Nuclear Tests / Strategic Deterrence',
      promise: 'Establish India as a nuclear power with credible deterrent.',
      status: 'delivered',
      progress: 'Pokhran-II conducted May 1998 (technically before 1999 election but consolidated in tenure). India officially declared nuclear weapons state. Draft Nuclear Doctrine 1999. Strategic Forces Command established 2003.',
      sources: 'DRDO, MEA',
      pillar: 'Defence',
    },
    {
      id: 15,
      title: 'Build Ram Mandir at Ayodhya',
      promise: 'NDA 1999 manifesto explicitly DROPPED this promise to satisfy coalition partners. Not a 1999 promise.',
      status: 'na',
      progress: 'Notably, this was NOT promised in 1999 — it was dropped from NDA agenda for coalition harmony. Eventually delivered by Modi government in 2024. Including here only because it appears in popular memory.',
      sources: 'NDA 1999 Manifesto text, BJP archives',
      pillar: 'Identity',
    },
  ];

  const categories = ['all', ...new Set(promises.map(p => p.category))];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAF7', fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .num { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; }
        .grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* HEADER */}
      <header className="border-b border-stone-300 grain" style={{ backgroundColor: '#FAFAF7' }}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-baseline gap-3 mb-2">
            <div className="font-mono text-xs tracking-widest uppercase text-stone-500">
              Public Accountability Project · Vol I
            </div>
            <div className="h-px flex-1 bg-stone-300" />
            <div className="font-mono text-xs text-stone-500">
              Last updated: 29 April 2026
            </div>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-medium tracking-tight text-stone-900 leading-none mt-4">
            The <em className="italic">Manifesto</em> Tracker
          </h1>
          <p className="font-display text-2xl md:text-3xl text-stone-700 mt-3 italic font-light">
            Sankalp Patra <span className="font-mono text-base align-middle px-2 py-0.5 bg-stone-900 text-white not-italic ml-1">v2</span> · Centre + States Audit
          </p>
          <p className="text-stone-600 mt-6 max-w-3xl leading-relaxed">
            A non-partisan dashboard tracking what was promised — by the BJP-led Centre and by all 31 state/UT chief ministers — and what has been delivered. Every claim is anchored to a project name, location, and lat/lng coordinate that can be verified independently. Built to inform, not to advocate.
          </p>
        </div>
      </header>

      {/* HERO STATS */}
      <section className="border-b border-stone-300 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-5 gap-6">
          <StatCard 
            label="Promises Tracked" 
            value={stats.total} 
            sub="from 2024 Sankalp Patra"
          />
          <StatCard 
            label="Delivered" 
            value={stats.byStatus.delivered || 0} 
            sub="fully implemented"
            color="#2D5F3E"
          />
          <StatCard 
            label="In Progress" 
            value={stats.byStatus.in_progress || 0} 
            sub="active execution"
            color="#B58A2C"
          />
          <StatCard 
            label="Partial / Initiated" 
            value={(stats.byStatus.partial || 0) + (stats.byStatus.initiated || 0)} 
            sub="started but uneven"
            color="#7B6B8C"
          />
          <StatCard 
            label="Pending" 
            value={stats.byStatus.pending || 0} 
            sub="not yet acted on"
            color="#8B2D2D"
          />
        </div>
      </section>

      {/* TAB NAV */}
      <nav className="border-b border-stone-300 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-5 py-4 text-sm tracking-wide whitespace-nowrap transition-colors border-b-2 -mb-px ${
                  activeTab === t.id 
                    ? 'border-stone-900 text-stone-900 font-semibold' 
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Big number lede */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">The Bottom Line</div>
                <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight text-stone-900">
                  Of <span className="italic">{stats.total}</span> tracked promises, <span style={{color: '#2D5F3E'}}>{stats.byStatus.delivered || 0}</span> are delivered and <span style={{color: '#B58A2C'}}>{stats.byStatus.in_progress || 0}</span> are in active execution.
                </h2>
                <p className="mt-6 text-stone-700 leading-relaxed text-lg">
                  Roughly two years into the Modi 3.0 government's term, the dashboard finds notable execution on welfare and women-focused commitments, slower delivery on infrastructure megaprojects, and structural deadlock on constitutional amendments needing supermajorities.
                </p>
              </div>
              <div className="bg-stone-100 p-6 border border-stone-300">
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">Aggregate Progress</div>
                <div className="font-display text-7xl font-semibold num text-stone-900">{stats.overallProgress}<span className="text-3xl text-stone-500">%</span></div>
                <div className="text-xs text-stone-600 mt-2 leading-snug">
                  Weighted average of all tracked promises by reported delivery progress.
                </div>
                <div className="mt-4 h-2 bg-stone-300 overflow-hidden">
                  <div 
                    className="h-full transition-all duration-1000" 
                    style={{ width: `${stats.overallProgress}%`, backgroundColor: '#2D5F3E' }}
                  />
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border border-stone-300 p-6">
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-1">Distribution</div>
                <h3 className="font-display text-2xl font-medium mb-6">Status of {stats.total} Promises</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={110}
                      paddingAngle={2}
                      dataKey="value"
                      label={(e) => e.name + ': ' + e.value}
                      labelLine={false}
                      style={{ fontSize: '11px', fontFamily: 'IBM Plex Sans' }}
                    >
                      {statusChartData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#FAFAF7', 
                        border: '1px solid #57534E',
                        fontFamily: 'IBM Plex Sans',
                        fontSize: '13px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
                  {statusChartData.map(d => (
                    <div key={d.name} className="flex items-center gap-2">
                      <span className="w-3 h-3" style={{ backgroundColor: d.color }} />
                      <span className="text-stone-700">{d.name}</span>
                      <span className="font-mono text-stone-500 ml-auto">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-stone-300 p-6">
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-1">Coverage</div>
                <h3 className="font-display text-2xl font-medium mb-6">Promises by Category</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={categoryChartData} layout="vertical" margin={{ left: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                    <XAxis 
                      type="number" 
                      tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#78716C' }} 
                      domain={[0, 'dataMax']}
                    />
                    <YAxis 
                      type="category" 
                      dataKey="category" 
                      tick={{ fontSize: 11, fontFamily: 'IBM Plex Sans', fill: '#44403C' }}
                      width={140}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#FAFAF7', 
                        border: '1px solid #57534E',
                        fontFamily: 'IBM Plex Sans',
                        fontSize: '13px'
                      }}
                    />
                    <Bar dataKey="count" fill="#1C1917" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* GYAN Pillar breakdown */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">The GYAN Framework</div>
              <h3 className="font-display text-3xl font-medium mb-2">Performance Across the Four Pillars</h3>
              <p className="text-stone-600 mb-8 max-w-3xl">
                BJP's 2024 manifesto was structured around four target groups: <em>Garib</em> (poor), <em>Yuva</em> (youth), <em>Annadata</em> (farmers), and <em>Nari</em> (women). Performance differs sharply across these pillars.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <PillarCard 
                  pillar="Garib" 
                  hindi="गरीब"
                  english="Poor"
                  promises={promises.filter(p => p.pillar === "Garib (Poor)")}
                  color="#2D5F3E"
                />
                <PillarCard 
                  pillar="Yuva" 
                  hindi="युवा"
                  english="Youth"
                  promises={promises.filter(p => p.pillar === "Yuva (Youth)")}
                  color="#B58A2C"
                />
                <PillarCard 
                  pillar="Annadata" 
                  hindi="अन्नदाता"
                  english="Farmers"
                  promises={promises.filter(p => p.pillar === "Annadata (Farmers)")}
                  color="#7B6B8C"
                />
                <PillarCard 
                  pillar="Nari" 
                  hindi="नारी"
                  english="Women"
                  promises={promises.filter(p => p.pillar === "Nari (Women)")}
                  color="#4A6B82"
                />
              </div>
            </div>

            {/* Highlights */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Notable Threads</div>
              <h3 className="font-display text-3xl font-medium mb-8">Five Threads Running Through The Data</h3>
              <div className="space-y-6">
                <Highlight 
                  num="01"
                  title="Welfare extensions delivered fast"
                  body="Free ration extension (Dec 2028), Ayushman 70+, and Mudra ₹20 lakh limit were delivered within months of the new term — building on existing schemes rather than starting from scratch."
                />
                <Highlight 
                  num="02"
                  title="Lakhpati Didi over-delivered"
                  body="Original 3 crore target for women earning ₹1 lakh+ was met ahead of the March 2027 timeline. Government has now moved the goalpost to 6 crore."
                />
                <Highlight 
                  num="03"
                  title="Megaprojects lag manifesto rhetoric"
                  body="Mumbai-Ahmedabad bullet train is at 67% viaduct progress; new bullet trains in N/S/E India remain in survey stage. PM Internship Scheme has 10.6% conversion from offer to actual joining."
                />
                <Highlight 
                  num="04"
                  title="Constitutional reforms stuck on supermajority math"
                  body="One Nation One Election bill is in JPC; UCC implemented in Uttarakhand only; Common Electoral Roll tied to ONOE outcome. NDA's reduced 293-seat tally limits unilateral movement."
                />
                <Highlight 
                  num="05"
                  title="Some promises lie outside government's unilateral control"
                  body="UN Security Council seat depends on P5 ratification. Top 3 economy depends on global growth dynamics. These are tracked but cannot be 'delivered' by domestic action alone."
                />
              </div>
            </div>
          </div>
        )}

        {/* PROMISES TAB */}
        {activeTab === 'promises' && (
          <div>
            {/* Filters */}
            <div className="bg-white border border-stone-300 p-4 mb-8 grid md:grid-cols-3 gap-4">
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input 
                    type="text"
                    placeholder="Search promises..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-stone-300 bg-stone-50 text-sm focus:outline-none focus:border-stone-900"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2 block">Category</label>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 bg-stone-50 text-sm focus:outline-none focus:border-stone-900"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c === 'all' ? 'All categories' : c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2 block">Status</label>
                <select 
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 bg-stone-50 text-sm focus:outline-none focus:border-stone-900"
                >
                  <option value="all">All statuses</option>
                  {Object.keys(statusConfig).map(s => (
                    <option key={s} value={s}>{statusConfig[s].label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="font-mono text-xs text-stone-500 mb-4">
              Showing {filteredPromises.length} of {promises.length} promises
            </div>

            {/* Promise list */}
            <div className="space-y-3">
              {filteredPromises.map(p => (
                <PromiseCard 
                  key={p.id} 
                  promise={p} 
                  statusConfig={statusConfig}
                  expanded={expandedPromise === p.id}
                  onToggle={() => setExpandedPromise(expandedPromise === p.id ? null : p.id)}
                />
              ))}
              {filteredPromises.length === 0 && (
                <div className="text-center py-16 text-stone-500">
                  No promises match your filters.
                </div>
              )}
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="space-y-10">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Category Deep Dive</div>
              <h3 className="font-display text-3xl font-medium">Performance by Sector</h3>
              <p className="text-stone-600 mt-3 max-w-3xl">
                Each sector reveals a different rhythm of execution. Welfare schemes building on existing infrastructure delivered fastest; infrastructure megaprojects move slowest.
              </p>
            </div>
            
            {Object.keys(stats.byCategory).sort().map(cat => {
              const catPromises = promises.filter(p => p.category === cat);
              const Icon = categoryIcons[cat] || Info;
              const avgProgress = Math.round(
                catPromises.reduce((s, p) => s + p.progressPct, 0) / catPromises.length
              );
              return (
                <div key={cat} className="bg-white border border-stone-300 p-6">
                  <div className="flex items-start justify-between mb-6 gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-stone-900 text-white flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-display text-2xl font-medium">{cat}</h4>
                        <div className="text-sm text-stone-500 mt-1">{catPromises.length} promises tracked</div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-xs uppercase text-stone-500">Avg Progress</div>
                      <div className="font-display text-3xl font-semibold num">{avgProgress}%</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {catPromises.map(p => {
                      const cfg = statusConfig[p.status];
                      return (
                        <div key={p.id} className="flex items-center gap-3 py-2 border-t border-stone-200">
                          <cfg.icon className="w-4 h-4 shrink-0" style={{ color: cfg.color }} />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-stone-900 truncate">{p.title}</div>
                          </div>
                          <div className="hidden sm:block w-32 h-1.5 bg-stone-200 overflow-hidden">
                            <div 
                              className="h-full" 
                              style={{ width: `${Math.min(p.progressPct, 100)}%`, backgroundColor: cfg.color }} 
                            />
                          </div>
                          <div className="font-mono text-xs num text-stone-700 w-12 text-right">{p.progressPct}%</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* STATES TAB */}
        {activeTab === 'states' && (
          <div className="space-y-10">
            {!selectedState ? (
              <>
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">State-Level Tracker</div>
                  <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight">
                    All <em className="italic">31 Chief Ministers</em>, audited.
                  </h2>
                  <p className="text-stone-600 mt-4 max-w-3xl leading-relaxed">
                    State governments make most of the decisions that touch daily life — schools, hospitals, roads, water, electricity, welfare. This view tracks promises made by India's 28 state CMs and 3 UT CMs against verified delivery data, with every claim anchored to a project name, location, and lat/lng coordinate that can be verified independently.
                  </p>
                </div>

                {/* Aggregate stats */}
                <div className="bg-white border border-stone-300 p-6 grid md:grid-cols-4 gap-6">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Total CMs Tracked</div>
                    <div className="font-display text-5xl font-semibold num">{STATES.length}</div>
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Detailed Audits</div>
                    <div className="font-display text-5xl font-semibold num" style={{color: '#2D5F3E'}}>
                      {STATES.filter(s => s.detailLevel === 'full').length}
                    </div>
                    <div className="text-xs text-stone-500 mt-1">verified promise list</div>
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Research Pending</div>
                    <div className="font-display text-5xl font-semibold num" style={{color: '#B58A2C'}}>
                      {STATES.filter(s => s.detailLevel === 'pending').length}
                    </div>
                    <div className="text-xs text-stone-500 mt-1">CM verified, promises pending</div>
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Verified Claims</div>
                    <div className="font-display text-5xl font-semibold num">
                      {Object.values(STATE_PROMISES).reduce((s, arr) => s + arr.length, 0)}
                    </div>
                    <div className="text-xs text-stone-500 mt-1">all with lat/lng anchors</div>
                  </div>
                </div>

                {/* Methodology callout */}
                <div className="bg-amber-50 border-l-4 border-amber-700 p-5">
                  <div className="font-mono text-xs uppercase tracking-widest text-amber-900 mb-2">Honest Disclosure</div>
                  <p className="text-stone-800 text-sm leading-relaxed">
                    Researching {STATES.length} CMs at the same depth as the Centre's Sankalp Patra requires hundreds of verified data points. <strong>This v2 ships with deep audits for {STATES.filter(s => s.detailLevel === 'full').length} states</strong> (covering ~{Object.values(STATE_PROMISES).reduce((s, arr) => s + arr.length, 0)} verified claims with project names, coordinates, and source links). The other {STATES.filter(s => s.detailLevel === 'pending').length} states have CM data verified but promise audits are pending. Each "pending" state is a known unknown — not silent omission.
                  </p>
                </div>

                {/* Party filter */}
                <div className="flex flex-wrap gap-2">
                  {['all', 'NDA', 'INDIA', 'None'].map(f => (
                    <button
                      key={f}
                      onClick={() => setStateFilter(f)}
                      className={`px-4 py-2 text-sm transition-all border ${
                        stateFilter === f
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-700 border-stone-300 hover:border-stone-700'
                      }`}
                    >
                      {f === 'all' ? 'All States' : f === 'None' ? 'Unaligned' : f === 'NDA' ? 'NDA-aligned' : 'INDIA-aligned'}
                    </button>
                  ))}
                </div>

                {/* States grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {STATES
                    .filter(s => stateFilter === 'all' || s.alliance === stateFilter)
                    .map(state => (
                      <StateCard 
                        key={state.id}
                        state={state}
                        stats={state.detailLevel === 'full' ? getStateStats(state.id) : null}
                        onClick={() => state.detailLevel === 'full' && setSelectedState(state.id)}
                      />
                    ))}
                </div>

                {/* Party comparison chart */}
                <div className="bg-white border border-stone-300 p-6">
                  <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-1">Cross-Party Comparison</div>
                  <h3 className="font-display text-2xl font-medium mb-2">Delivery Rate by Ruling Party</h3>
                  <p className="text-sm text-stone-600 mb-4">Aggregate of audited states only. Each party's bar averages delivery rate across its CM-led states.</p>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={
                      Object.entries(getPartyAggregates()).map(([party, agg]) => ({
                        party,
                        delivered: agg.totalPromises > 0 ? Math.round((agg.delivered / agg.totalPromises) * 100) : 0,
                        in_progress: agg.totalPromises > 0 ? Math.round((agg.inProgress / agg.totalPromises) * 100) : 0,
                        partial: agg.totalPromises > 0 ? Math.round((agg.partial / agg.totalPromises) * 100) : 0,
                        pending: agg.totalPromises > 0 ? Math.round((agg.pending / agg.totalPromises) * 100) : 0,
                        states: agg.states,
                      }))
                    }>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                      <XAxis dataKey="party" tick={{ fontSize: 12, fontFamily: 'IBM Plex Sans', fill: '#44403C' }} />
                      <YAxis tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#78716C' }} domain={[0, 100]} />
                      <Tooltip contentStyle={{ backgroundColor: '#FAFAF7', border: '1px solid #57534E', fontFamily: 'IBM Plex Sans', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'IBM Plex Sans' }} />
                      <Bar dataKey="delivered" name="Delivered %" stackId="a" fill="#2D5F3E" />
                      <Bar dataKey="in_progress" name="In Progress %" stackId="a" fill="#B58A2C" />
                      <Bar dataKey="partial" name="Partial %" stackId="a" fill="#4A6B82" />
                      <Bar dataKey="pending" name="Pending %" stackId="a" fill="#8B2D2D" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <StateDetail 
                state={STATES.find(s => s.id === selectedState)} 
                promises={STATE_PROMISES[selectedState] || []}
                statusConfig={statusConfig}
                onBack={() => setSelectedState(null)}
              />
            )}
          </div>
        )}

        {/* HISTORICAL VIEW TAB */}
        {activeTab === 'historical' && (
          <div className="space-y-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Historical Comparison</div>
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight">
                How does this stack up against <em className="italic">past Indian governments?</em>
              </h2>
              <p className="text-stone-600 mt-4 max-w-3xl leading-relaxed">
                A comparison spanning 75+ years of governance — with one important caveat. Rigorous, falsifiability-based manifesto-fulfilment data only exists from 2004 onward. For Nehru, Indira, Rajiv, Rao, and Vajpayee eras, manifestos were largely ideological documents, not measurable promise lists. We use what data exists, and clearly label what's qualitative.
              </p>
            </div>

            {/* Manifesto fulfillment chart */}
            <div className="bg-white border border-stone-300 p-6 md:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-1">2004-Present (Comparable Data)</div>
              <h3 className="font-display text-3xl font-medium mb-2">Manifesto Fulfilment, Tenure-by-Tenure</h3>
              <p className="text-sm text-stone-600 mb-6 max-w-2xl">
                Source: ORF Issue Brief No. 535 (Karwa, Goyal, Deo — April 2022) — falsifiability framework applied to UPA & NDA manifestos 2004-2019. NDA-IV (2024) figures are from this dashboard's own tracking.
              </p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={manifestoFulfillment}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                  <XAxis 
                    dataKey="tenure" 
                    tick={{ fontSize: 12, fontFamily: 'IBM Plex Sans', fill: '#44403C' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#78716C' }}
                    domain={[0, 100]}
                    label={{ value: '% of falsifiable promises', angle: -90, position: 'insideLeft', fontSize: 11, fontFamily: 'IBM Plex Sans', fill: '#78716C' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FAFAF7', 
                      border: '1px solid #57534E',
                      fontFamily: 'IBM Plex Sans',
                      fontSize: '13px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'IBM Plex Sans' }} />
                  <Bar dataKey="delivered" name="Delivered" stackId="a" fill="#2D5F3E" />
                  <Bar dataKey="partial" name="Partial / In Progress" stackId="a" fill="#B58A2C" />
                  <Bar dataKey="unfulfilled" name="Unfulfilled" stackId="a" fill="#8B2D2D" />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 grid md:grid-cols-2 gap-3">
                {manifestoFulfillment.map(t => (
                  <div key={t.tenure} className="text-xs text-stone-600 leading-relaxed border-l-2 border-stone-200 pl-3 py-1">
                    <span className="font-mono font-semibold text-stone-900">{t.tenure} ({t.period})</span>
                    {t.verified === 'snapshot' && <span className="ml-2 font-mono text-amber-700 italic">live snapshot</span>}
                    <div className="mt-0.5">{t.note}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Multi-lens "best government" section */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">A Caveat-Rich Question</div>
              <h3 className="font-display text-3xl font-medium mb-3">"Best Government" Depends On What You Measure</h3>
              <p className="text-stone-600 mb-6 max-w-3xl leading-relaxed">
                There is no objective answer to this question. Different lenses pick different winners. We refuse to crown a single "best" — instead, here's how the answer shifts depending on what you value.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {lensMetrics.map(lens => (
                  <button
                    key={lens.key}
                    onClick={() => setActiveLens(lens.key)}
                    className={`px-4 py-2 text-sm transition-all border ${
                      activeLens === lens.key
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-stone-700'
                    }`}
                  >
                    {lens.name}
                  </button>
                ))}
              </div>

              {(() => {
                const lens = lensMetrics.find(l => l.key === activeLens);
                return (
                  <div className="bg-white border border-stone-300 p-6 md:p-8">
                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div className="md:col-span-1">
                        <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Lens</div>
                        <div className="font-display text-2xl font-medium mb-4">{lens.name}</div>
                        <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">By this measure</div>
                        <div className="font-display text-3xl font-semibold text-emerald-800 mb-3">{lens.winner}</div>
                        <p className="text-sm text-stone-700 leading-relaxed">{lens.detail}</p>
                      </div>
                      <div className="md:col-span-2">
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={lens.data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                            <XAxis 
                              dataKey="name" 
                              tick={{ fontSize: 11, fontFamily: 'IBM Plex Sans', fill: '#44403C' }}
                            />
                            <YAxis 
                              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#78716C' }}
                            />
                            <Tooltip 
                              contentStyle={{ 
                                backgroundColor: '#FAFAF7', 
                                border: '1px solid #57534E',
                                fontFamily: 'IBM Plex Sans',
                                fontSize: '13px'
                              }}
                            />
                            <Bar dataKey="value" fill="#1C1917" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* PM-by-PM cards */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">The Long View</div>
              <h3 className="font-display text-3xl font-medium mb-3">Eight Defining Tenures</h3>
              <p className="text-stone-600 mb-8 max-w-3xl leading-relaxed">
                Major PMs whose tenure shaped India. Not exhaustive — short-tenure PMs (Shastri, V.P. Singh, Chandrashekhar, Deve Gowda, Gujral) are documented but lack data depth for fair comparison. Each card shows delivered initiatives and contested aspects, sourced where possible from public records.
              </p>
              
              <div className="space-y-4">
                {pmRecords.map((pm, i) => (
                  <PMRecordCard key={i} pm={pm} />
                ))}
              </div>
            </div>

            {/* Honest reckoning */}
            <div className="bg-stone-100 border-l-4 border-stone-900 p-6 md:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">An Honest Conclusion</div>
              <h3 className="font-display text-2xl md:text-3xl font-medium mb-4">There is no "best government in Indian history"</h3>
              <p className="text-stone-700 leading-relaxed mb-3">
                There is only the question: <em>best at what, and for whom?</em> A Dalit landless labourer in 1965 might have a sharply different answer than a tech entrepreneur in 2026. A Kashmiri Pandit, a Punjab farmer, a Bihari migrant worker, a Mumbai stockbroker — each holds a different lens to history, and each lens is legitimate.
              </p>
              <p className="text-stone-700 leading-relaxed mb-3">
                What the data does suggest, with humility: <strong>P.V. Narasimha Rao's 5 years</strong> changed India's economic destiny more than any other single tenure, even if he ranks low on charisma or longevity. <strong>Manmohan Singh's decade</strong> delivered India's highest growth rates and largest welfare-rights expansion, alongside its largest documented scandals. <strong>Indira Gandhi</strong> remains the most polarising — strongest sovereignty record paired with the only suspension of democracy in independent India. <strong>Vajpayee</strong> proved coalition governance could deliver. <strong>Modi</strong> has delivered welfare scale and structural reforms unmatched in absolute terms, alongside contested civil-liberties indicators.
              </p>
              <p className="text-stone-700 leading-relaxed">
                "Best" is a verdict only voters and history can render — and they keep changing their minds. This dashboard's job is to give you the data, not the verdict.
              </p>
            </div>
          </div>
        )}

        {/* POVERTY LENS TAB */}
        {activeTab === 'poverty' && (
          <div className="space-y-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">The Poverty Lens</div>
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight">
                Who actually <em className="italic">lifted Indians out of poverty?</em>
              </h2>
              <p className="text-stone-600 mt-4 max-w-3xl leading-relaxed">
                If "best government" means anything practical, it should mean: lifted the most people out of poverty, fastest. This view tracks the poverty headcount ratio across 75+ years — and shows that the leader most credited with poverty reduction may not be who you'd guess.
              </p>
            </div>

            {/* Poverty timeline chart */}
            <div className="bg-white border border-stone-300 p-6 md:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-1">Headline Trend</div>
              <h3 className="font-display text-3xl font-medium mb-2">India's Poverty Rate, 1947–2023</h3>
              <p className="text-sm text-stone-600 mb-6 max-w-3xl">
                Poverty headcount ratio (% below poverty line). Different methodologies used over time — Lakdawala (1973-2009), Tendulkar (2009-2014), and World Bank international lines (2017-PPP). The 1947 figure is an estimate; not a survey result.
              </p>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={povertyTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                  <XAxis 
                    dataKey="year" 
                    tick={{ fontSize: 12, fontFamily: 'JetBrains Mono', fill: '#44403C' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#78716C' }}
                    label={{ value: '% below poverty line', angle: -90, position: 'insideLeft', fontSize: 11, fontFamily: 'IBM Plex Sans', fill: '#78716C' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FAFAF7', 
                      border: '1px solid #57534E',
                      fontFamily: 'IBM Plex Sans',
                      fontSize: '12px'
                    }}
                    formatter={(value, name, props) => [`${value}% — ${props.payload.source}`, `PM: ${props.payload.pm}`]}
                  />
                  <Bar dataKey="rate" fill="#8B2D2D">
                    {povertyTimeline.map((entry, i) => (
                      <Cell 
                        key={i} 
                        fill={
                          entry.verified === 'estimate' ? '#A8A29E' :
                          entry.verified === 'contested' ? '#B58A2C' :
                          '#8B2D2D'
                        } 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-4 text-xs mt-4 text-stone-600">
                <span className="flex items-center gap-2"><span className="w-3 h-3" style={{backgroundColor: '#8B2D2D'}} />Verified survey data</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3" style={{backgroundColor: '#B58A2C'}} />Contested / provisional</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3" style={{backgroundColor: '#A8A29E'}} />Pre-survey estimate</span>
              </div>
            </div>

            {/* Reduction by tenure */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">The Real Question</div>
              <h3 className="font-display text-3xl font-medium mb-3">Pace of Poverty Reduction by Era</h3>
              <p className="text-stone-600 mb-8 max-w-3xl leading-relaxed">
                Absolute reduction tells one story. Annualised pace tells another. Below: percentage points of poverty reduced per year, normalised for tenure length. The winner here is not Modi — it's Manmohan Singh.
              </p>
              <div className="space-y-3">
                {povertyReduction.map((era, i) => {
                  const max = 2.5;
                  const widthPct = (era.ppPerYear / max) * 100;
                  return (
                    <div key={i} className={`bg-white border ${era.best ? 'border-emerald-700 border-l-4' : era.contested ? 'border-amber-700 border-l-4' : 'border-stone-300'} p-5`}>
                      <div className="flex items-baseline justify-between mb-2 flex-wrap gap-2">
                        <div>
                          <h4 className="font-display text-xl font-medium">{era.pm}</h4>
                          <div className="font-mono text-xs text-stone-500">{era.period}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-xs text-stone-500 uppercase tracking-wider">Reduction pace</div>
                          <div className="font-display text-3xl font-semibold num" style={{color: era.best ? '#2D5F3E' : '#1C1917'}}>
                            {era.ppPerYear}<span className="text-sm text-stone-500"> pp/yr</span>
                          </div>
                        </div>
                      </div>
                      <div className="h-3 bg-stone-200 mb-3">
                        <div 
                          className="h-full transition-all duration-1000" 
                          style={{ 
                            width: `${widthPct}%`, 
                            backgroundColor: era.best ? '#2D5F3E' : era.contested ? '#B58A2C' : '#4A6B82'
                          }} 
                        />
                      </div>
                      <div className="grid md:grid-cols-3 gap-3 text-sm">
                        <div>
                          <span className="text-stone-500 font-mono text-xs">Started at:</span>{' '}
                          <span className="font-mono num font-semibold">{era.startRate}%</span>
                        </div>
                        <div>
                          <span className="text-stone-500 font-mono text-xs">Ended at:</span>{' '}
                          <span className="font-mono num font-semibold">{era.endRate}%</span>
                        </div>
                        <div className="text-stone-600 italic text-xs">{era.pop}</div>
                      </div>
                      <p className="text-sm text-stone-700 mt-3 leading-relaxed">{era.verdict}</p>
                      {era.best && (
                        <div className="mt-3 pt-3 border-t border-emerald-200 font-mono text-xs text-emerald-800 uppercase tracking-wider">
                          ★ Fastest poverty reduction in independent India
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Important caveats */}
            <div className="bg-stone-100 border-l-4 border-stone-900 p-6 md:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">Three Honest Caveats</div>
              <h3 className="font-display text-2xl md:text-3xl font-medium mb-4">Before declaring a winner...</h3>
              <ol className="space-y-3 text-stone-700 leading-relaxed list-decimal pl-6">
                <li><strong>Poverty inheritance matters.</strong> Manmohan Singh inherited a country where the foundation for growth had been laid by Rao's 1991 reforms and Vajpayee's infrastructure push. He didn't build the engine — he ran it well at peak speed.</li>
                <li><strong>The 2017-2023 data has issues.</strong> The 2017-18 NSO survey was suppressed by the government (reportedly because it showed declining consumption). The 11-year gap means current Modi-era numbers are partly synthetic. World Bank's 2.3% (2023) is real; NITI Aayog's 4.5% is provisional and contested by economists like S. Subramanian.</li>
                <li><strong>"Pace" rewards starting position.</strong> Reducing poverty from 37%→22% (Singh) is in some ways harder than 22%→4.5% (Modi) because the remaining poor are increasingly the hardest-to-reach. Both metrics matter — neither alone is dispositive.</li>
              </ol>
              <p className="text-stone-700 leading-relaxed mt-4">
                The cleanest verdict: <strong>Manmohan Singh's 2004-2014 was the most consequential decade for actually reducing Indian poverty.</strong> That doesn't make him "best government" overall — but on this lens, the data is unambiguous.
              </p>
            </div>
          </div>
        )}

        {/* VAJPAYEE 1999 TAB */}
        {activeTab === 'vajpayee' && (
          <div className="space-y-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Retroactive Audit · NDA-I 1999-2004</div>
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight">
                Vajpayee's <em className="italic">"Proud, Prosperous India"</em> — Did It Deliver?
              </h2>
              <p className="text-stone-600 mt-4 max-w-3xl leading-relaxed">
                Applying the same falsifiability framework used on the 2024 manifesto to the 1999 NDA agenda. This is a retrospective re-analysis — the original ORF study covered 2004-2019; this fills the 1999-2004 gap. Sources cited inline; verdicts conservative.
              </p>
            </div>

            {/* Headline stats */}
            <div className="grid md:grid-cols-4 gap-6 bg-white border border-stone-300 p-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Promises tracked</div>
                <div className="font-display text-5xl font-semibold num">{vajpayeePromises.filter(p => p.status !== 'na').length}</div>
                <div className="text-xs text-stone-500 mt-1">falsifiable, time-bound</div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Delivered</div>
                <div className="font-display text-5xl font-semibold num" style={{color: '#2D5F3E'}}>{vajpayeePromises.filter(p => p.status === 'delivered').length}</div>
                <div className="text-xs text-stone-500 mt-1">{Math.round(vajpayeePromises.filter(p => p.status === 'delivered').length / vajpayeePromises.filter(p => p.status !== 'na').length * 100)}% of total</div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Partial</div>
                <div className="font-display text-5xl font-semibold num" style={{color: '#B58A2C'}}>{vajpayeePromises.filter(p => p.status === 'partial').length}</div>
                <div className="text-xs text-stone-500 mt-1">incomplete by 2004</div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Pending / Failed</div>
                <div className="font-display text-5xl font-semibold num" style={{color: '#8B2D2D'}}>{vajpayeePromises.filter(p => p.status === 'pending').length}</div>
                <div className="text-xs text-stone-500 mt-1">no meaningful action</div>
              </div>
            </div>

            {/* Comparison with 2014 NDA */}
            <div className="bg-stone-900 text-stone-100 p-6 md:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2">A Striking Finding</div>
              <h3 className="font-display text-2xl md:text-3xl font-medium mb-4 text-white">
                Vajpayee's manifesto delivery rate <em>matches</em> the highest-performing modern tenure
              </h3>
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="border-l-2 border-emerald-500 pl-4">
                  <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-1">Vajpayee NDA-I (1999-2004)</div>
                  <div className="font-display text-3xl font-semibold text-white">~{Math.round(vajpayeePromises.filter(p => p.status === 'delivered').length / vajpayeePromises.filter(p => p.status !== 'na').length * 100)}%</div>
                  <div className="text-xs text-stone-400 mt-1">retroactive falsifiability audit</div>
                </div>
                <div className="border-l-2 border-emerald-500 pl-4">
                  <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-1">Modi NDA-II (2014-19)</div>
                  <div className="font-display text-3xl font-semibold text-white">~50%</div>
                  <div className="text-xs text-stone-400 mt-1">ORF Issue Brief 535</div>
                </div>
                <div className="border-l-2 border-amber-500 pl-4">
                  <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-1">Manmohan UPA-II (2009-14)</div>
                  <div className="font-display text-3xl font-semibold text-white">~35%</div>
                  <div className="text-xs text-stone-400 mt-1">ORF Issue Brief 535</div>
                </div>
              </div>
              <p className="text-sm text-stone-300 mt-6 leading-relaxed">
                Caveat: Vajpayee made <em>fewer</em> falsifiable promises overall — the 1999 manifesto was shorter and more ideological than recent Sankalp Patras. So a higher % delivered is partly a function of having a smaller, more focused list. Still, on a per-promise basis, the delivery rate is striking.
              </p>
            </div>

            {/* Promise list */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Full Audit</div>
              <h3 className="font-display text-3xl font-medium mb-3">15 Major Promises, 5 Years Later</h3>
              <p className="text-stone-600 mb-6 max-w-3xl leading-relaxed">
                Each promise from the 1999 NDA "Agenda for a Proud, Prosperous India" assessed against what was actually delivered by 2004 (end of NDA-I tenure).
              </p>
              <div className="space-y-3">
                {vajpayeePromises.map(p => {
                  const cfg = p.status === 'delivered' ? statusConfig.delivered :
                              p.status === 'partial' ? statusConfig.partial :
                              p.status === 'pending' ? statusConfig.pending :
                              { color: '#A8A29E', bg: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-400', icon: Info, label: 'Not in manifesto' };
                  const Icon = cfg.icon;
                  return (
                    <div key={p.id} className="bg-white border-l-4 border-t border-r border-b border-stone-300 p-5" style={{borderLeftColor: cfg.color}}>
                      <div className="flex items-start gap-4">
                        <Icon className="w-5 h-5 mt-1 shrink-0" style={{ color: cfg.color }} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-3 flex-wrap mb-2">
                            <span className="font-mono text-xs text-stone-400">#{String(p.id).padStart(2, '0')}</span>
                            <span className={`font-mono text-xs uppercase tracking-wider px-2 py-0.5 ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                              {cfg.label}
                            </span>
                            <span className="font-mono text-xs text-stone-500">{p.pillar}</span>
                          </div>
                          <h4 className="font-display text-lg font-medium text-stone-900 mb-2">{p.title}</h4>
                          <p className="text-sm text-stone-700 italic mb-3 leading-relaxed border-l-2 border-stone-200 pl-3">"{p.promise}"</p>
                          <p className="text-sm text-stone-700 leading-relaxed mb-2">{p.progress}</p>
                          <div className="font-mono text-xs text-stone-500">Source: {p.sources}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Why this matters */}
            <div className="bg-stone-100 border-l-4 border-stone-900 p-6 md:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">What This Re-Analysis Reveals</div>
              <h3 className="font-display text-2xl md:text-3xl font-medium mb-4">Vajpayee may have been the most quietly effective PM since 1991</h3>
              <p className="text-stone-700 leading-relaxed mb-3">
                Three observations from this audit, applied through the same lens used on every modern manifesto:
              </p>
              <ol className="space-y-3 text-stone-700 leading-relaxed list-decimal pl-6 mt-3">
                <li><strong>Vajpayee promised less, delivered most of it.</strong> The 1999 manifesto contained roughly half as many falsifiable, time-bound promises as 2024's Sankalp Patra — but the delivery rate per promise was higher.</li>
                <li><strong>Almost everything delivered became permanent infrastructure.</strong> Golden Quadrilateral, PMGSY, SSA, FRBM, NTP-1999, IRDA, disinvestment framework — these were not gestures, they were institutions that outlived his tenure and shaped every government since.</li>
                <li><strong>The "India Shining" defeat was a marketing failure, not a delivery failure.</strong> Vajpayee lost 2004 despite delivering — partly because gains hadn't reached rural India fast enough, partly because the campaign messaging alienated voters whose lives hadn't yet improved.</li>
              </ol>
              <p className="text-stone-700 leading-relaxed mt-4">
                If the question is "best government in Indian history," and "best" means <em>kept its word and built things that lasted</em> — Vajpayee's 1999-2004 has a serious case. Not the highest growth (Singh), not the largest scale (Modi), not the deepest reform (Rao) — but the cleanest delivery against stated commitments.
              </p>
            </div>
          </div>
        )}

        {/* METHODOLOGY TAB */}
        {activeTab === 'methodology' && (
          <div className="max-w-3xl space-y-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Sources & Method</div>
              <h2 className="font-display text-4xl font-medium mb-6">How this dashboard is built</h2>
            </div>

            <Section title="What this is">
              <p>A non-partisan, source-linked tracking dashboard for the BJP's 2024 Lok Sabha election manifesto ("Modi ki Guarantee, Sankalp Patra 2024"). Each tracked promise is mapped to a public progress signal — a Cabinet decision, a PIB release, a Parliamentary answer, or a credible secondary source.</p>
            </Section>

            <Section title="What this is not">
              <p>This dashboard is not an endorsement or critique of the BJP, the manifesto, or the Modi government. It also does not track every line item in the 76-page Sankalp Patra — only major, time-bound, measurable commitments where credible progress data exists.</p>
            </Section>

            <Section title="Status definitions">
              <ul className="space-y-3 mt-2">
                <li><strong style={{color: '#2D5F3E'}}>Delivered</strong> — The policy mechanism (law, scheme, notification) is fully operational. Beneficiary uptake may still be expanding.</li>
                <li><strong style={{color: '#B58A2C'}}>In Progress</strong> — Active execution with measurable forward movement, but original target/timeline not yet met.</li>
                <li><strong style={{color: '#4A6B82'}}>Partially Delivered</strong> — Implemented in some states or contexts, not nationally.</li>
                <li><strong style={{color: '#7B6B8C'}}>Initiated</strong> — Bill introduced, scheme announced, or surveys begun, but core execution not started.</li>
                <li><strong style={{color: '#8B2D2D'}}>Pending</strong> — No meaningful action taken on the promise.</li>
              </ul>
            </Section>

            <Section title="Primary sources used">
              <ul className="space-y-2 list-disc pl-5">
                <li><a href="https://www.bjp.org/manifesto" target="_blank" rel="noopener" className="underline hover:text-stone-600">BJP Sankalp Patra 2024 (Original PDF)</a></li>
                <li><a href="https://www.pib.gov.in/" target="_blank" rel="noopener" className="underline hover:text-stone-600">Press Information Bureau (Government of India)</a></li>
                <li><a href="https://www.pmindia.gov.in/" target="_blank" rel="noopener" className="underline hover:text-stone-600">PMO India (Cabinet decisions)</a></li>
                <li><a href="https://prsindia.org/" target="_blank" rel="noopener" className="underline hover:text-stone-600">PRS Legislative Research (bill tracker)</a></li>
                <li>Ministry-specific dashboards (Awas, Lakhpati Didi, Surya Ghar, MNRE)</li>
                <li>Ministry of Statistics & Programme Implementation (MoSPI) project monitoring</li>
                <li>Cross-checked secondary reporting: Business Standard, ThePrint, DDNews, Wikipedia, Al Jazeera</li>
              </ul>
            </Section>

            <Section title="Limitations">
              <ul className="space-y-2 list-disc pl-5">
                <li>Reported figures often come from the implementing ministry. Where independent audits (CAG, parliamentary committees) flag discrepancies, those are noted.</li>
                <li>"Progress %" combines policy-side delivery (was the scheme launched?) and outcome-side delivery (have target beneficiaries actually been served?). For schemes already operationalised but with low uptake, the policy is recorded as Delivered while uptake is reported in the delivery-note.</li>
                <li>Promises with qualitative phrasing ("strengthen", "ensure", "promote") are not included unless paired with a measurable target.</li>
                <li>Some promises overlap (e.g., 3 crore PMAY houses is also one of the housing pillars).</li>
              </ul>
            </Section>

            <Section title="Update cadence">
              <p>Snapshot as of 29 April 2026. Updates anchor on major Cabinet meetings, budgets (annual + supplementary), and PIB release cycles.</p>
            </Section>

            <Section title="Disclosure">
              <p>This dashboard is built for civic transparency and information access. It carries no political endorsement or affiliation.</p>
            </Section>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-stone-300 bg-stone-900 text-stone-300 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="font-display text-2xl text-white mb-3 font-medium">The Manifesto Tracker</div>
              <p className="text-sm text-stone-400 leading-relaxed">A non-partisan public-accountability dashboard. Built for civic transparency, not political advocacy.</p>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">Reading the data</div>
              <p className="text-sm text-stone-400 leading-relaxed">Every figure links to a public source. Where sources conflict, the official record is shown alongside the disputed claim.</p>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">Public domain sources</div>
              <p className="text-sm text-stone-400 leading-relaxed">PIB · PMO · PRS India · Ministry dashboards · Parliamentary records · Independent reporting.</p>
            </div>
          </div>
          <div className="border-t border-stone-700 mt-8 pt-6 text-xs text-stone-500 flex flex-wrap gap-4 justify-between">
            <span>Snapshot: 29 April 2026</span>
            <span>Methodology available in the Methodology tab</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

// COMPONENTS

const StatCard = ({ label, value, sub, color = '#1C1917' }) => (
  <div>
    <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">{label}</div>
    <div className="font-display text-5xl font-semibold num leading-none" style={{ color }}>{value}</div>
    <div className="text-xs text-stone-500 mt-2">{sub}</div>
  </div>
);

const PillarCard = ({ pillar, hindi, english, promises, color }) => {
  const delivered = promises.filter(p => p.status === 'delivered').length;
  const inProgress = promises.filter(p => p.status === 'in_progress').length;
  const total = promises.length;
  const avg = total > 0 ? Math.round(promises.reduce((s, p) => s + p.progressPct, 0) / total) : 0;
  
  return (
    <div className="bg-white border border-stone-300 p-5">
      <div className="flex items-baseline gap-2 mb-1">
        <div className="font-display text-2xl font-semibold" style={{ color }}>{pillar}</div>
        <div className="font-display text-lg text-stone-400">{hindi}</div>
      </div>
      <div className="text-xs text-stone-500 mb-4">{english}</div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-stone-600">Tracked</span>
          <span className="font-mono num">{total}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-stone-600">Delivered</span>
          <span className="font-mono num">{delivered}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-stone-600">In progress</span>
          <span className="font-mono num">{inProgress}</span>
        </div>
        <div className="pt-3 border-t border-stone-200">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-stone-500">Avg progress</span>
            <span className="font-mono num font-semibold">{avg}%</span>
          </div>
          <div className="h-1.5 bg-stone-200">
            <div className="h-full" style={{ width: `${avg}%`, backgroundColor: color }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Highlight = ({ num, title, body }) => (
  <div className="grid grid-cols-[auto_1fr] gap-6 pb-6 border-b border-stone-300">
    <div className="font-display text-5xl text-stone-300 font-light">{num}</div>
    <div>
      <h4 className="font-display text-xl font-medium text-stone-900 mb-1">{title}</h4>
      <p className="text-stone-600 leading-relaxed">{body}</p>
    </div>
  </div>
);

const Section = ({ title, children }) => (
  <div>
    <h3 className="font-display text-2xl font-medium text-stone-900 mb-3">{title}</h3>
    <div className="text-stone-700 leading-relaxed">{children}</div>
  </div>
);

const PromiseCard = ({ promise, statusConfig, expanded, onToggle }) => {
  const cfg = statusConfig[promise.status];
  const Icon = cfg.icon;
  const formatNum = (n) => {
    if (n >= 10000000) return (n/10000000).toFixed(2) + ' cr';
    if (n >= 100000) return (n/100000).toFixed(2) + ' lakh';
    return n.toLocaleString('en-IN');
  };
  
  return (
    <div className={`bg-white border-l-4 border-t border-r border-b border-stone-300 transition-all ${expanded ? 'shadow-md' : ''}`} style={{ borderLeftColor: cfg.color }}>
      <button onClick={onToggle} className="w-full text-left p-5 hover:bg-stone-50 transition-colors">
        <div className="flex items-start gap-4">
          <Icon className="w-5 h-5 mt-1 shrink-0" style={{ color: cfg.color }} />
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-3 flex-wrap mb-1">
              <span className="font-mono text-xs text-stone-400">#{String(promise.id).padStart(2, '0')}</span>
              <span className={`font-mono text-xs uppercase tracking-wider px-2 py-0.5 ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                {cfg.label}
              </span>
              <span className="font-mono text-xs text-stone-500">{promise.category}</span>
              <span className="font-mono text-xs text-stone-400">·</span>
              <span className="font-mono text-xs text-stone-500 italic">{promise.pillar}</span>
            </div>
            <h4 className="font-display text-xl font-medium text-stone-900 mb-2">{promise.title}</h4>
            <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">{promise.promise}</p>
          </div>
          <div className="text-right shrink-0 hidden md:block">
            <div className="font-mono text-xs text-stone-400 mb-1">Progress</div>
            <div className="font-display text-3xl font-semibold num" style={{ color: cfg.color }}>
              {promise.progressPct}<span className="text-base text-stone-400">%</span>
            </div>
          </div>
        </div>
        <div className="mt-4 h-1 bg-stone-200">
          <div 
            className="h-full transition-all duration-700" 
            style={{ width: `${Math.min(promise.progressPct, 100)}%`, backgroundColor: cfg.color }} 
          />
        </div>
      </button>
      
      {expanded && (
        <div className="px-5 pb-5 pt-2 border-t border-stone-200 bg-stone-50">
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Progress Note</div>
              <p className="text-sm text-stone-800 leading-relaxed mb-4">{promise.progress}</p>

              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Delivery Context</div>
              <p className="text-sm text-stone-700 italic leading-relaxed">{promise.deliveryNote}</p>
            </div>
            <div>
              <div className="bg-white border border-stone-300 p-4 mb-4">
                <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Quantitative</div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-stone-600">Target</span>
                  <span className="font-mono text-sm num font-semibold">{formatNum(promise.target)}</span>
                </div>
                <div className="flex justify-between mb-3">
                  <span className="text-sm text-stone-600">Delivered</span>
                  <span className="font-mono text-sm num font-semibold">{formatNum(promise.delivered)}</span>
                </div>
                <div className="text-xs text-stone-500 italic">{promise.unit}</div>
              </div>
              
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Sources</div>
              <ul className="space-y-2">
                {promise.sources.map((s, i) => (
                  <li key={i}>
                    <a href={s.url} target="_blank" rel="noopener" className="text-sm flex items-center gap-2 text-stone-800 hover:text-stone-900 group">
                      <ExternalLink className="w-3 h-3 text-stone-400 group-hover:text-stone-700" />
                      <span className="underline-offset-2 group-hover:underline">{s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PMRecordCard = ({ pm }) => {
  const [expanded, setExpanded] = useState(false);
  const partyColor = pm.party.includes('BJP') ? '#FF9933' : pm.party.includes('INC') ? '#138808' : '#666';
  
  return (
    <div className="bg-white border border-stone-300 transition-all">
      <button onClick={() => setExpanded(!expanded)} className="w-full text-left p-5 hover:bg-stone-50 transition-colors">
        <div className="flex items-start gap-4">
          <div className="text-3xl shrink-0">{pm.icon}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline flex-wrap gap-3 mb-1">
              <h4 className="font-display text-xl md:text-2xl font-medium text-stone-900">{pm.name}</h4>
              <span className="font-mono text-xs px-2 py-0.5 border" style={{ borderColor: partyColor, color: partyColor }}>{pm.party}</span>
              <span className="font-mono text-xs text-stone-500">{pm.years}</span>
            </div>
            <p className="text-sm text-stone-600 italic leading-relaxed mt-1">{pm.defining}</p>
          </div>
          <div className="text-right shrink-0 hidden sm:block">
            <div className="font-mono text-xs text-stone-400">Avg GDP growth</div>
            <div className="font-display text-2xl font-semibold num">{pm.gdpAvg}%</div>
          </div>
        </div>
      </button>
      
      {expanded && (
        <div className="px-5 pb-5 pt-2 border-t border-stone-200 bg-stone-50">
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-800 mb-3">Delivered / Defining wins</div>
              <ul className="space-y-2">
                {pm.delivered.map((d, i) => (
                  <li key={i} className="text-sm text-stone-800 flex gap-2 leading-relaxed">
                    <span className="text-emerald-700 shrink-0">✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-rose-800 mb-3">Contested / Failures</div>
              <ul className="space-y-2">
                {pm.contested.map((d, i) => (
                  <li key={i} className="text-sm text-stone-800 flex gap-2 leading-relaxed">
                    <span className="text-rose-700 shrink-0">✕</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-stone-200">
            <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Manifesto fulfilment data</div>
            <div className="text-sm text-stone-700">
              {pm.manifestoData ? (
                <span><strong>{pm.manifestoData}</strong></span>
              ) : (
                <span className="italic text-stone-500">No rigorous manifesto-fulfilment study exists for this tenure. Pre-2004 manifestos were largely ideological documents without time-bound, falsifiable promises.</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StateCard = ({ state, stats, onClick }) => {
  const partyColor = state.party === 'BJP' ? '#FF9933' : 
                     state.party === 'INC' ? '#19AAED' : 
                     state.party === 'TMC' ? '#1B5E20' :
                     state.party === 'DMK' ? '#D32F2F' :
                     state.party === 'AAP' ? '#005DAA' :
                     state.party === 'CPI(M)' ? '#C62828' :
                     '#6B7280';
  const isPending = state.detailLevel === 'pending';
  
  return (
    <button
      onClick={onClick}
      disabled={isPending}
      className={`text-left bg-white border-l-4 border-t border-r border-b border-stone-300 p-5 transition-all ${
        !isPending ? 'hover:shadow-md hover:border-stone-700 cursor-pointer' : 'opacity-70 cursor-not-allowed'
      }`}
      style={{ borderLeftColor: partyColor }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-baseline gap-2 flex-wrap mb-1">
            <h4 className="font-display text-lg font-semibold text-stone-900">{state.name}</h4>
            {state.isUT && <span className="font-mono text-[10px] tracking-wider text-stone-500 uppercase border border-stone-300 px-1.5 py-0.5">UT</span>}
          </div>
          <div className="text-sm text-stone-700">{state.cm}</div>
          <div className="font-mono text-[10px] tracking-wider text-stone-500 uppercase mt-1">
            {state.party} · {state.alliance} · {state.tenure}
          </div>
        </div>
        {!isPending && <ChevronRight className="w-4 h-4 text-stone-400 mt-1" />}
      </div>
      {stats ? (
        <div className="pt-3 border-t border-stone-200">
          <div className="flex items-center gap-3 text-xs flex-wrap">
            <span className="font-mono text-stone-500">{stats.total} promises</span>
            <span className="text-emerald-700">✓ {stats.delivered}</span>
            <span className="text-amber-700">◐ {stats.in_progress}</span>
            <span className="text-rose-700">✕ {stats.pending}</span>
            <span className="ml-auto font-mono font-semibold" style={{color: partyColor}}>{stats.deliveryRate}%</span>
          </div>
          <div className="mt-2 h-1 bg-stone-200">
            <div className="h-full transition-all duration-700" style={{ width: `${stats.deliveryRate}%`, backgroundColor: partyColor }} />
          </div>
        </div>
      ) : (
        <div className="pt-3 border-t border-stone-200">
          <div className="font-mono text-[10px] tracking-wider text-amber-700 uppercase">Promise audit pending</div>
        </div>
      )}
    </button>
  );
};

const StateDetail = ({ state, promises, statusConfig, onBack }) => {
  const partyColor = state.party === 'BJP' ? '#FF9933' : state.party === 'INC' ? '#19AAED' : '#666';
  const stats = getStateStats(state.id);
  
  return (
    <div className="space-y-8">
      <button onClick={onBack} className="font-mono text-xs tracking-wider uppercase text-stone-600 hover:text-stone-900 flex items-center gap-2">
        ← Back to all states
      </button>

      <div>
        <div className="flex items-baseline gap-3 flex-wrap mb-2">
          <Flag className="w-6 h-6" style={{color: partyColor}} />
          <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight">{state.name}</h2>
          <span className="font-mono text-sm text-stone-500 uppercase tracking-wider">{state.party} · {state.alliance}</span>
        </div>
        <div className="text-2xl font-display italic text-stone-700">{state.cm}</div>
        <div className="text-sm text-stone-600 mt-1 font-mono">In office {state.tenure} · Capital: {state.capital}</div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 bg-white border border-stone-300 p-5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Total Tracked</div>
          <div className="font-display text-3xl font-semibold num">{stats.total}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Delivered</div>
          <div className="font-display text-3xl font-semibold num" style={{color: '#2D5F3E'}}>{stats.delivered}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">In Progress</div>
          <div className="font-display text-3xl font-semibold num" style={{color: '#B58A2C'}}>{stats.in_progress}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Delivery Rate</div>
          <div className="font-display text-3xl font-semibold num">{stats.deliveryRate}%</div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-medium mb-4">Verified Promises ({promises.length})</h3>
        <div className="space-y-3">
          {promises.map(p => (
            <StatePromiseCard key={p.id} promise={p} statusConfig={statusConfig} />
          ))}
        </div>
      </div>
    </div>
  );
};

const StatePromiseCard = ({ promise, statusConfig }) => {
  const cfg = statusConfig[promise.status] || statusConfig.pending;
  const Icon = cfg.icon;
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className="bg-white border-l-4 border-t border-r border-b border-stone-300" style={{borderLeftColor: cfg.color}}>
      <button onClick={() => setExpanded(!expanded)} className="w-full text-left p-5 hover:bg-stone-50 transition-colors">
        <div className="flex items-start gap-4">
          <Icon className="w-5 h-5 mt-1 shrink-0" style={{color: cfg.color}} />
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-3 flex-wrap mb-2">
              <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                {cfg.label}
              </span>
              <span className="font-mono text-[10px] text-stone-400">{promise.id}</span>
            </div>
            <h4 className="font-display text-lg font-medium text-stone-900 mb-1">{promise.title}</h4>
            <p className="text-sm text-stone-700 italic leading-relaxed mb-2">"{promise.promise}"</p>
            {!expanded && <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">{promise.progress}</p>}
          </div>
        </div>
      </button>
      
      {expanded && (
        <div className="px-5 pb-5 pt-2 border-t border-stone-200 bg-stone-50">
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Delivery Status</div>
              <p className="text-sm text-stone-800 leading-relaxed">{promise.progress}</p>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Verification Anchor</div>
              <div className="bg-white border border-stone-300 p-4 mb-3">
                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-stone-700 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-stone-900">{promise.verification.project}</div>
                    <div className="text-xs text-stone-600">{promise.verification.location}</div>
                  </div>
                </div>
                <div className="font-mono text-xs text-stone-700 mt-2 pt-2 border-t border-stone-200">
                  Lat: {promise.verification.lat} · Lng: {promise.verification.lng}
                </div>
                <a 
                  href={`https://www.google.com/maps?q=${promise.verification.lat},${promise.verification.lng}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-xs text-stone-700 underline mt-2 hover:text-stone-900"
                >
                  <ExternalLink className="w-3 h-3" />
                  Verify on Google Maps
                </a>
              </div>
              
              <div className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">Sources</div>
              <ul className="space-y-1">
                {promise.verification.sources.map((s, i) => (
                  <li key={i}>
                    <a href={s.url} target="_blank" rel="noopener" className="text-sm flex items-center gap-2 text-stone-800 hover:text-stone-900 group">
                      <ExternalLink className="w-3 h-3 text-stone-400 group-hover:text-stone-700" />
                      <span className="underline-offset-2 group-hover:underline">{s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManifestoTracker;
export { ManifestoTracker as App };
