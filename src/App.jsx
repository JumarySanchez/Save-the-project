import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { INFO_PAGES, INFO_RELATED_LABELS } from "./infoPages.js";
import ArticleDetail from "./ArticleDetail.jsx";
import "./ArticleDetail.css";
import FinancingSections, { AGENCY_BG } from "./FinancingSections.jsx";
import Starfield from "./Starfield.jsx";
import { LEGAL_UPDATED, privacyIntro, privacySections, termsIntro, termsSections } from "./legalContent.js";
import { faqGroups, photoCredits } from "./faqContent.js";
import { DISCLOSURE, SITE_NAME, SITE_ADDRESS, SITE_PHONE, SITE_EMAIL, getRouteMeta, getRouteSchemas } from "./seo.js";
import { LIFE_INSURANCE_QUOTE_URL } from "./links.js";
import logoPng from "../public/Calo_purple_mark.png";
import agencyFamilyPhoto from "../assets/agency-family-pexels.jpg";
import agencyRetirementPhoto from "../assets/agency-retirement-pexels.jpg";
import agencyDebtPhoto from "../assets/agency-debt-pexels.jpg";
import agencyInflationPhoto from "../assets/agency-inflation-pexels.jpg";
import heroVideoMp4 from "../assets/calo-vid.mp4";

const CryptoCandlestickChart = lazy(() => import("./CryptoCandlestickChart.jsx"));

const FALLBACK_COINS = [
  { symbol: "BTC", name: "Bitcoin", price: 97430, change: 2.14 },
  { symbol: "ETH", name: "Ethereum", price: 3812, change: 1.87 },
  { symbol: "SOL", name: "Solana", price: 172, change: 3.21 },
  { symbol: "BNB", name: "BNB", price: 608, change: -0.54 },
  { symbol: "XRP", name: "XRP", price: 0.5821, change: 1.12 },
  { symbol: "ADA", name: "Cardano", price: 0.4432, change: -1.03 },
];

const CONTACT_FORM_URL = "https://calocapital.io/contact";

const HOMEPAGE_TOPICS_DISCLAIMER =
  "This information is provided for general informational purposes only and should not be considered financial, investment, insurance, legal, or tax advice. Financial decisions should be discussed with appropriately qualified professionals.";

const financialTopics = [
  {
    id: "protecting-your-family",
    title: "Protecting Your Family",
    hook: "Protection starts with clarity before urgency.",
    shortDescription:
      "Explore general life insurance concepts and the questions people may consider when preparing for unexpected events and protecting those who depend on them.",
    intro:
      "Life insurance is generally designed to provide financial support to selected beneficiaries after the insured person's death. A person's family responsibilities, income, debts, future expenses, and long-term goals may influence the type and amount of coverage they consider.",
    concepts: [
      "The general purpose of life insurance",
      "Term life insurance",
      "Permanent life insurance",
      "Beneficiaries",
      "Coverage amounts",
      "Premiums",
      "Policy exclusions and limitations",
      "The importance of reviewing a policy carefully",
    ],
    professional:
      "A properly licensed insurance professional who is authorized to discuss or sell insurance products in your state.",
    evaluate: [
      "Ask what insurance licenses they hold",
      "Verify that the license is active",
      "Ask which companies they represent",
      "Determine whether they represent one company or multiple insurers",
      "Ask how they are compensated",
      "Request a clear explanation of costs, exclusions, limitations, and cancellation terms",
    ],
    firstConversationQuestions: [
      "What type of coverage are you recommending, and why?",
      "What is included and excluded?",
      "How long are premiums expected to remain the same?",
      "Can the premium or benefit change?",
      "What happens if I miss a payment?",
      "Are there surrender charges or cancellation fees?",
      "How are you compensated?",
      "What alternatives should I compare?",
    ],
    redFlags: [
      "Pressure to sign immediately",
      "Guaranteed claims that are not supported by policy documents",
      "Refusal to explain exclusions or fees",
      "Avoiding questions about licensing",
      "Recommending coverage without asking about your needs",
      "Asking you to provide sensitive information through an unsecured method",
    ],
  },
  {
    id: "retirement-and-iras",
    title: "Retirement and IRAs",
    hook: "A stronger retirement plan begins with better questions today.",
    shortDescription:
      "Understand common retirement priorities, the general role of IRAs, and the factors people may consider while preparing for their future.",
    intro:
      "Retirement planning generally involves evaluating future income needs, savings, time horizon, taxes, account rules, and personal risk tolerance. An IRA is one type of account that may be used as part of a broader retirement strategy.",
    concepts: [
      "The general purpose of retirement planning",
      "Traditional IRAs",
      "Roth IRAs",
      "Employer-sponsored retirement accounts",
      "Contribution rules",
      "Withdrawal rules",
      "Potential tax considerations",
      "Time horizon and risk",
    ],
    professional:
      "A properly registered or licensed financial professional may be appropriate, with a qualified tax professional for tax-specific questions and an attorney for legal or estate-planning issues.",
    evaluate: [
      "Ask what qualifications or registrations they hold",
      "Ask whether they are acting as a fiduciary during the engagement",
      "Ask how they are compensated",
      "Ask what fees may apply directly or indirectly",
      "Ask how recommendations fit your time horizon",
      "Confirm which questions should be directed to a tax professional",
    ],
    firstConversationQuestions: [
      "What qualifications or registrations do you hold?",
      "Are you acting as a fiduciary during this engagement?",
      "How are you compensated?",
      "What fees would I pay directly or indirectly?",
      "How does this approach reflect my time horizon?",
      "What risks should I understand?",
      "What tax questions should I discuss with a tax professional?",
      "Are there penalties or restrictions associated with withdrawals?",
    ],
    redFlags: [
      "Guaranteed retirement returns",
      "Pressure to move retirement funds immediately",
      "Vague or hidden fees",
      "Recommendations made before understanding your circumstances",
      "Advice to withdraw or transfer funds without explaining possible consequences",
      "Requests to send money to a personal account",
    ],
  },
  {
    id: "trusts-and-legacy",
    title: "Trusts and Legacy Planning",
    hook: "Legacy planning is about decisions that remain useful over time.",
    shortDescription:
      "Learn how wills, trusts, beneficiaries, and organized financial documents may contribute to a thoughtful legacy plan.",
    intro:
      "Legacy planning may involve organizing assets, reviewing beneficiaries, preparing legal documents, and deciding how property should be handled in the future. Trusts and wills serve different purposes and may require qualified legal guidance.",
    concepts: [
      "The general purpose of a will",
      "The general purpose of a trust",
      "Beneficiary designations",
      "Asset organization",
      "Powers of attorney",
      "Healthcare directives",
      "The role of an executor or trustee",
      "The importance of reviewing plans after major life changes",
    ],
    professional:
      "A qualified estate-planning attorney is generally appropriate. Tax questions may also require a qualified tax professional.",
    evaluate: [
      "Ask whether they regularly handle estate-planning matters",
      "Verify that the attorney is licensed to practice in your state",
      "Ask what documents may be appropriate for your circumstances",
      "Ask for total costs and any ongoing maintenance costs",
      "Ask how beneficiary designations should coordinate with the plan",
      "Ask how often the plan should be reviewed",
    ],
    firstConversationQuestions: [
      "Do you regularly handle estate-planning matters?",
      "Are you licensed to practice law in my state?",
      "What documents may be appropriate for my circumstances?",
      "What are the total costs?",
      "Who will be responsible for maintaining or updating the documents?",
      "How should beneficiary designations coordinate with the plan?",
      "Which decisions require tax guidance?",
      "How often should the plan be reviewed?",
    ],
    redFlags: [
      "A non-attorney offering individualized legal advice",
      "Generic documents presented as appropriate for everyone",
      "No discussion of state-specific requirements",
      "Unclear fees",
      "Pressure to transfer assets without a clear explanation",
      "No explanation of trustee responsibilities",
    ],
  },
  {
    id: "investments-and-wealth",
    title: "Investments and Wealth Building",
    hook: "Long-term growth decisions work best when risk is understood first.",
    shortDescription:
      "Explore foundational investment concepts, including time horizon, diversification, personal goals, and the relationship between potential opportunity and risk.",
    intro:
      "Investing involves the possibility of gains and losses. Time horizon, financial goals, liquidity needs, diversification, fees, and risk tolerance may all influence how someone evaluates investment options.",
    concepts: [
      "Risk and return",
      "Time horizon",
      "Diversification",
      "Liquidity",
      "Investment fees",
      "Market volatility",
      "Personal financial goals",
      "The possibility of losing money",
    ],
    professional:
      "A properly registered investment professional or other appropriately qualified financial professional may be appropriate, depending on the requested service.",
    evaluate: [
      "Ask for their full legal name and firm",
      "Ask what licenses or registrations they hold",
      "Independently verify their professional background",
      "Ask whether they are acting as a fiduciary",
      "Request written fee and conflict-of-interest disclosures",
      "Ask where assets would be held",
      "Confirm that accounts are not held in the professional's personal name",
    ],
    firstConversationQuestions: [
      "What services do you provide?",
      "What registrations or licenses do you hold?",
      "Are you acting as a fiduciary?",
      "How are you compensated?",
      "What fees and expenses may apply?",
      "What risks are involved?",
      "Where would my assets be held?",
      "How can I independently view my account?",
      "What conflicts of interest should I understand?",
      "What happens if I decide to end the relationship?",
    ],
    redFlags: [
      "Guaranteed or unusually consistent returns",
      "Pressure to act immediately",
      "Secrecy surrounding the investment strategy",
      "Refusal to provide written documentation",
      "Requests to transfer money to a personal account",
      "Difficulty verifying the professional or firm",
      "Claims that an opportunity has no risk",
      "Discouraging you from seeking a second opinion",
    ],
  },
  {
    id: "cryptocurrency",
    title: "Cryptocurrency and Digital Assets",
    hook: "Digital assets require security discipline as much as market awareness.",
    shortDescription:
      "Build a clearer understanding of cryptocurrency, market volatility, digital security, and the risks that should be considered before making financial decisions.",
    intro:
      "Cryptocurrency and digital assets can experience significant price changes and may involve technology, custody, fraud, liquidity, and regulatory risks. Visitors should understand how an asset works and how it would be stored before making a decision.",
    concepts: [
      "Market volatility",
      "Digital wallets",
      "Private keys and seed phrases",
      "Custodial and self-custodial storage",
      "Exchange risk",
      "Scams and impersonation",
      "Liquidity",
      "The possibility of permanent loss",
    ],
    professional:
      "A properly qualified professional for the specific service being offered, with verifiable licensing or registration where required.",
    evaluate: [
      "Ask what professional qualifications they hold",
      "Ask whether they are registered or licensed for the service being offered",
      "Ask how they are compensated",
      "Ask who controls the digital assets",
      "Ask where assets will be stored",
      "Ask what fees apply and whether assets can be withdrawn",
      "Ask how claims can be independently verified",
    ],
    firstConversationQuestions: [
      "What professional qualifications do you hold?",
      "Are you registered or licensed for the service you are offering?",
      "How are you compensated?",
      "Who controls the digital assets?",
      "Where will the assets be stored?",
      "What fees apply?",
      "What happens if the platform fails?",
      "Can I withdraw my assets?",
      "What are the major risks?",
      "How can I independently verify your claims?",
    ],
    redFlags: [
      "Guaranteed profits",
      "Promises of fast or risk-free returns",
      "Requests for a wallet seed phrase or private key",
      "Pressure to transfer funds immediately",
      "Unsolicited direct messages about investments",
      "Fake celebrity endorsements",
      "Requests to install unknown remote-access software",
      "Instructions to send cryptocurrency to unlock funds or pay an unexpected fee",
    ],
  },
  {
    id: "market-charts",
    title: "Understanding Market Charts",
    hook: "Charts can describe what happened, not promise what happens next.",
    shortDescription:
      "Learn the basic parts of a candlestick chart, including open, close, high, and low, and understand what market charts can and cannot communicate.",
    intro:
      "Market charts organize historical price information. They may help visitors observe past price movements, but they cannot guarantee or predict what a market will do next.",
    concepts: [
      "Open price",
      "Close price",
      "Highest price",
      "Lowest price",
      "Bullish candles",
      "Bearish candles",
      "Time intervals",
      "Volume",
      "Historical data",
      "The limitations of chart-based analysis",
    ],
    professional:
      "A qualified professional who can clearly explain whether they are providing general educational information or personalized recommendations, and whose qualifications can be independently verified.",
    evaluate: [
      "Ask what data source is being used",
      "Ask whether information is current or delayed",
      "Ask what the selected time interval represents",
      "Ask what limitations apply to the analysis",
      "Ask which risks are not visible on the chart",
      "Ask what qualifications they hold and how they are compensated",
    ],
    firstConversationQuestions: [
      "What data source is being used?",
      "Is the information current or delayed?",
      "What does the selected time interval represent?",
      "What are the limitations of this analysis?",
      "What risks are not visible on the chart?",
      "Are you providing general information or a personalized recommendation?",
      "What qualifications do you hold?",
      "How are you compensated?",
    ],
    redFlags: [
      "Claims that a chart guarantees the next market movement",
      "Secret indicators promising certain returns",
      "Refusal to discuss risk",
      "Selectively showing only successful predictions",
      "Pressure to purchase a trading signal or investment immediately",
      "Presenting historical performance as a guaranteed future result",
    ],
  },
];

function getMissingConfigError() {
  const missing = [];
  if (!EMAILJS_SERVICE_ID) missing.push("VITE_EMAILJS_SERVICE_ID");
  if (!EMAILJS_PUBLIC_KEY) missing.push("VITE_EMAILJS_PUBLIC_KEY");
  if (!EMAILJS_TEMPLATE_ID) missing.push("VITE_EMAILJS_TEMPLATE_ID");
  return `EmailJS not configured. Missing: ${missing.join(", ")}. Please add these environment variables to your deployment.`;
}

async function sendInquiryEmail(templateId, templateParams) {
  if (!EMAILJS_SERVICE_ID || !templateId || !ensureEmailjsInitialized()) {
    throw new Error(getMissingConfigError());
  }

  return emailjs.send(EMAILJS_SERVICE_ID, templateId, templateParams);
}

function formatPrice(price) {
  if (price >= 1000) return `$${price.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
}

function buildTickerItems(coins) {
  const coinMap = new Map(coins.map((coin) => [coin.symbol, coin]));

  const cryptoItems = [
    ["BTC", "Bitcoin"],
    ["ETH", "Ethereum"],
    ["SOL", "Solana"],
    ["XRP", "XRP"],
    ["ADA", "Cardano"],
  ].map(([symbol, name]) => {
    const coin = coinMap.get(symbol) || FALLBACK_COINS.find((fallbackCoin) => fallbackCoin.symbol === symbol);
    return {
      symbol,
      name,
      price: coin?.price ?? 0,
      change: coin?.change ?? 0,
    };
  });

  return [
    ...cryptoItems,
    { symbol: "S&P 500", name: "S&P 500", price: 5900.0, change: 0.39, kind: "index" },
    { symbol: "Nasdaq Composite", name: "Nasdaq Composite", price: 18900.0, change: 0.55, kind: "index" },
    { symbol: "Dow Jones", name: "Dow Jones", price: 43500.0, change: 0.21, kind: "index" },
    { symbol: "10-Year Treasury", name: "10-year Treasury yield", price: 4.25, change: 0.02, kind: "yield" },
  ];
}

function useMarketData() {
  const [coins, setCoins] = useState(FALLBACK_COINS);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchPrices() {
      try {
        const symbols = [
          { symbol: "BTC", pair: "XBTUSD", resultKey: "XXBTZUSD" },
          { symbol: "ETH", pair: "ETHUSD", resultKey: "XETHZUSD" },
          { symbol: "SOL", pair: "SOLUSD", resultKey: "SOLUSD" },
          { symbol: "XRP", pair: "XRPUSD", resultKey: "XXRPZUSD" },
          { symbol: "ADA", pair: "ADAUSD", resultKey: "ADAUSD" },
        ];
        const response = await fetch(
          `https://api.kraken.com/0/public/Ticker?pair=${symbols.map((item) => item.pair).join(",")}`,
          { headers: { Accept: "application/json" } }
        );

        if (!response.ok) throw new Error(`Market feed returned ${response.status}`);
        const payload = await response.json();
        if (payload.error?.length) throw new Error(payload.error.join(", "));

        if (cancelled) return;

        let liveCount = 0;
        const nextCoins = symbols.map(({ symbol, resultKey }) => {
          const fallback = FALLBACK_COINS.find((coin) => coin.symbol === symbol);
          const item = payload.result?.[resultKey];
          if (!item || !fallback) return fallback;

          const price = Number(item.c?.[0]);
          const openingPrice = Number(item.o);
          if (!Number.isFinite(price) || !Number.isFinite(openingPrice) || openingPrice <= 0) return fallback;

          liveCount += 1;
          const change = openingPrice > 0 ? ((price - openingPrice) / openingPrice) * 100 : fallback.change;

          return {
            symbol: fallback.symbol,
            name: fallback.name,
            price,
            change: Number.isFinite(change) ? change : fallback.change,
          };
        });

        setCoins(nextCoins);
        setLive(liveCount === symbols.length);
      } catch (error) {
        setLive(false);
      }
    }

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { coins, live };
}

function MarketTicker({ coins, live }) {
  const items = useMemo(() => [...buildTickerItems(coins), ...buildTickerItems(coins)], [coins]);

  return (
    <div className="relative z-40 overflow-hidden border-b border-[#B7C0D8]/10 bg-[#050816]/95 text-[#F4F7FB]">
      <style>{`
        .ticker-track {
          animation: tickerMarquee 24s linear infinite;
          will-change: transform;
        }
        @keyframes tickerMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div className="mx-auto flex w-full max-w-[min(94vw,1400px)] items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-[0.16em] sm:gap-4 sm:px-5 sm:text-xs sm:tracking-[0.18em]">
        <span className="rounded-full border border-[#6D5EF5]/25 bg-[#6D5EF5]/10 px-2 py-1 text-[#9B7CFF]">
          {live ? "Live" : "Fallback"}
        </span>
        <span className="hidden whitespace-nowrap text-[10px] font-semibold normal-case tracking-normal text-[#B7C0D8] lg:inline">
          Market data for information only, may be delayed.
        </span>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="ticker-track flex w-max items-center gap-3 whitespace-nowrap sm:gap-6">
            {items.map((item, index) => (
              <div key={`${item.symbol}-${index}`} className="flex items-center gap-2 whitespace-nowrap text-[#B7C0D8]">
                <span className="text-[#B7C0D8]">{item.symbol}</span>
                <span className="font-body text-[#F4F7FB]">
                  {item.kind === "yield" ? `${item.price.toFixed(2)}%` : item.kind === "index" ? item.price.toLocaleString(undefined, { maximumFractionDigits: 0 }) : formatPrice(item.price)}
                </span>
                <span className={item.change >= 0 ? "text-[#9B7CFF]" : "text-[#C6B8FF]"}>
                  {item.change >= 0 ? "+" : ""}{item.change.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Logo({ logoSizeClass = "h-12 sm:h-16", textSizeClass = "text-base sm:text-lg", taglineClass = "text-[9px] uppercase tracking-[0.2em] text-[#9B7CFF]/70 sm:text-xs" }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <img
        src={logoPng}
        alt="Calo Capital insurance and financial planning logo"
        className={`${logoSizeClass} w-auto shrink-0 self-center object-contain`}
        style={{ background: "transparent", filter: "brightness(0) invert(1)", height: "clamp(21px, calc(5.6vw - 35px), 41px)", width: "auto" }}
      />
      <div className="min-w-0 text-left leading-tight">
        <p className={`${textSizeClass} font-black uppercase tracking-wide text-[#F4F7FB]`}>Calo Capital</p>
        <p className={`${taglineClass} whitespace-normal`}>Where Strategy Meets Legacy</p>
      </div>
    </div>
  );
}

function HeroSection() {
  const videoRef = useRef(null);
  const BASE_RATE = 0.9;
  const MIN_RATE = 0.15;
  const EASE_SECONDS = 1.2;

  // Ease playback speed down near the end and back up after the restart.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    let raf;
    const tick = () => {
      if (v.duration) {
        const fromEdge = Math.min(v.currentTime, v.duration - v.currentTime);
        const t = Math.min(fromEdge / EASE_SECONDS, 1);
        const eased = t * t * (3 - 2 * t);
        v.playbackRate = MIN_RATE + (BASE_RATE - MIN_RATE) * eased;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="home" className="bg-[#050816] text-[#F4F7FB]">
      <div className="hero-visual">
        <video
          ref={videoRef}
          className="hero-video absolute inset-0 w-full object-cover"
          style={{ height: "100%" }}
          src={heroVideoMp4}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="home-cta">
          <div className="home-cta-content">
            <div>
              <p className="home-cta-eyebrow">Life insurance starts here</p>
              <h1>Protect the people who count on you.</h1>
              <p>Request a life insurance quote, or first explore how much coverage your family may need.</p>
            </div>
            <div className="home-cta-actions">
              <a className="home-cta-primary" href={LIFE_INSURANCE_QUOTE_URL}>Request a Life Insurance Quote <span aria-hidden="true">→</span></a>
              <a className="home-cta-secondary" href="#agency">Explore coverage and tools <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const pageRoutes = {
  Home: "/",
  Explore: "/",
  Contact: "/",
  Legal: "/legal",
  FAQs: "/faqs",
};

let savedHomeScroll = null;
let restoringHomeScroll = false;

function restoreHomeScroll(y) {
  const start = Date.now();
  restoringHomeScroll = true;
  const attempt = () => {
    window.scrollTo({ top: y, behavior: "instant" });
    if (Math.abs(window.scrollY - y) > 2 && Date.now() - start < 1500) setTimeout(attempt, 60);
    else restoringHomeScroll = false;
  };
  setTimeout(attempt, 0);
}

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

function getPageFromLocation() {
  const normalizedPath = normalizePath(window.location.pathname);
  if (normalizedPath === "/why-invest") return "Explore";
  if (normalizedPath === "/contact") return "Contact";
  if (normalizedPath === "/legal") return "Legal";
  if (normalizedPath === "/faqs") return "FAQs";
  if (INFO_PAGES[normalizedPath]) return "Info";
  return "Home";
}

function getHomeSectionFromPage(page) {
    if (page === "Contact") return "contact";
  return "";
}

function scrollToHomeSection(page) {
  const sectionId = getHomeSectionFromPage(page);
  if (!sectionId) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

const NAV_ITEMS = [
  { label: "Home", section: "home" },
  { label: "Coverage", section: "agency" },
  { label: "Our Approach", section: "four-cs" },
  { label: "Crypto Markets", section: "crypto-markets" },
  { label: "Library", section: "resources" },
  { label: "Contact", page: "Contact" },
];

const NAV_SECTION_IDS = NAV_ITEMS.flatMap((item) => [item, ...(item.children || [])]).filter((item) => item.section).map((item) => item.section);

function Navbar({ currentPage, setPage, goToSection, navigate }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hidden, setHidden] = useState(false);
  const onHome = !["Contact", "FAQs", "Legal", "Info"].includes(currentPage);

  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < 80) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6) lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return undefined;
    const sections = NAV_SECTION_IDS;
    function update() {
      let active = "home";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) active = id;
      });
      setActiveSection(active);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onHome, currentPage]);

  function isActive(item) {
    if (item.children) return item.children.some(isActive) || (onHome && activeSection === item.section);
    if (item.href) return window.location.pathname === item.href;
    if (item.section) return onHome && activeSection === item.section;
    return currentPage === item.page;
  }

  function handleClick(item) {
    setOpen(false);
    if (item.href) navigate(item.href);
    else if (item.section) goToSection(item.section);
    else setPage(item.page);
  }

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={`site-header sticky top-0 z-50 border-b border-[#B7C0D8]/10 bg-[#050816]/90 backdrop-blur-md${hidden && !open ? " site-header--hidden" : ""}`}
    >
      <div className="mx-auto flex w-full max-w-[min(96vw,1500px)] items-center justify-between gap-4 px-4 py-3 sm:px-5">
        <button onClick={() => handleClick({ section: "home" })} aria-label="CaloCapital home" className="min-w-0 text-left">
          <Logo />
        </button>

        <nav aria-label="Main" className="hidden min-w-0 flex-1 items-center justify-center gap-x-4 xl:flex 2xl:gap-x-6">
          {NAV_ITEMS.map((item) => {
            const button = (
              <button
                onClick={() => handleClick(item)}
                aria-current={isActive(item) ? "page" : undefined}
                aria-haspopup={item.children ? "menu" : undefined}
                className={`whitespace-nowrap border-b-2 px-1 py-1 text-[13px] transition ${
                  isActive(item)
                    ? "border-[#9B7CFF] font-black text-[#F4F7FB]"
                    : "border-transparent font-semibold text-[#B7C0D8] hover:text-[#F4F7FB]"
                }`}
              >
                {item.label}
                {item.children ? " ▾" : ""}
              </button>
            );
            if (!item.children) return <div key={item.label}>{button}</div>;
            return (
              <div key={item.label} className="group relative">
                {button}
                <div className="invisible absolute left-1/2 top-full z-50 min-w-[180px] -translate-x-1/2 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div role="menu" className="rounded-xl border border-[#B7C0D8]/15 bg-[#050816] py-2 shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
                    {item.children.map((child) => (
                      <button
                        key={child.label}
                        role="menuitem"
                        onClick={() => handleClick(child)}
                        className={`block w-full px-4 py-2 text-left text-[13px] transition hover:bg-[#1A2340] hover:text-[#F4F7FB] ${
                          isActive(child) ? "font-black text-[#F4F7FB]" : "font-semibold text-[#B7C0D8]"
                        }`}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        <a
          href={LIFE_INSURANCE_QUOTE_URL}
          className="schedule-call-radiant hidden shrink-0 rounded-none px-4 py-2 text-sm font-black text-[#F4F7FB] transition xl:inline-block"
        >
          Request a Life Insurance Quote
        </a>

        <button
          onClick={() => setOpen((value) => !value)}
          className="shrink-0 rounded-xl border border-[#B7C0D8]/15 px-3 py-2 text-[#F4F7FB] xl:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[#B7C0D8]/10 bg-[#050816] px-5 py-4 xl:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.flatMap((item) => [item, ...(item.children || []).map((child) => ({ ...child, indent: true }))]).map((item) => (
              <button
                key={`${item.indent ? "child-" : ""}${item.label}`}
                onClick={() => handleClick(item)}
                className={`${item.indent ? "pl-4 " : ""}${isActive(item) ? "text-left text-sm font-black text-[#F4F7FB]" : "text-left text-sm font-semibold text-[#B7C0D8]"}`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={LIFE_INSURANCE_QUOTE_URL}
              className="schedule-call-radiant rounded-none px-4 py-2 text-center text-sm font-black text-[#F4F7FB]"
            >
              Request a Life Insurance Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

const FOUR_CS = [
  ["Cash", "The money you need to stay reachable and stable. We look at where guarantees can help, such as cash value life insurance and fixed annuities."],
  ["Crypto", "Digital assets you already hold. We look at how they're kept secure and how your family would access them if something happened to you."],
  ["Commodities", "Real and tangible assets you own. We look at how they'd be valued and settled for your heirs, and whether there's enough liquidity to do it without a forced sale."],
  ["Companies", "The business you own or lead. We look at what happens to it if a key person dies or a partner leaves, through key person coverage, buy-sell funding and succession planning."],
];

const SERVICE_TABS = [
  {
    id: "life",
    photo: agencyFamilyPhoto,
    photoAlt: "Parents smiling with their young child at home, representing life insurance and family financial protection",
    title: "Life Insurance",
    heading: "If you weren't here tomorrow, would your family be protected?",
    href: "https://www.investopedia.com/terms/l/lifeinsurance.asp",
    text: "Coverage for families and business owners, including cash value life insurance. Use the needs calculator to see how much protection your family may need.",
    points: [],
    calculator: "life insurance needs calculator",
    facts: [
      ["Work coverage usually ends with the job.", "Group life insurance through an employer typically stops when you leave, and it may be less than your family needs. Find out what you own personally."],
      ["Your family's bills don't stop.", "Income, the mortgage, debts, education and final expenses add up quickly. The calculator shows what your family would need to stay on track."],
      ["The wrong beneficiary can override your will.", "The death benefit goes straight to the person you name, so an outdated beneficiary, like an ex-spouse, can override what your will says."],
    ],
  },
  {
    id: "annuities",
    photo: agencyRetirementPhoto,
    photoAlt: "Retired couple reviewing household finances while planning retirement income",
    title: "Fixed Annuities",
    heading: "What will you be able to count on, every month?",
    href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities",
    text: "Guarantees and retirement income. Use the readiness calculator to see how your savings may support the retirement you want.",
    points: ["Retirement income planning", "Where guarantees can help", "Money you need to stay reachable and stable"],
    calculator: "retirement readiness calculator",
    facts: [
      ["Income you can't outlive.", "A fixed annuity can be turned into a stream of payments that lasts as long as you live, no matter how long that is."],
      ["Early withdrawals can cost you.", "Most contracts have surrender charges for a number of years, though many allow a free withdrawal each year."],
      ["Guarantees depend on the insurer.", "They rest on the issuing company's claims-paying ability. Annuities are not FDIC insured, and state guaranty associations offer limited backup."],
    ],
  },
  {
    id: "business",
    photo: agencyDebtPhoto,
    photoAlt: "Woman using a calculator to manage household bills and plan debt repayment",
    title: "Debt Payoff",
    heading: "Which debt is really holding you back?",
    href: "https://app.calocapital.io/#/debt",
    text: "See two proven ways to pay debt down, side by side, and find the order that fits your budget and keeps you motivated.",
    points: [],
    facts: [
      ["Two proven strategies.", "The snowball pays the smallest balance first for quick wins. The avalanche pays the highest rate first and usually costs less interest."],
      ["Every payoff frees up cash.", "Pay minimums on everything, then roll each paid-off debt's payment into the next one so your momentum grows."],
      ["The best plan is the one you keep.", "The avalanche can save more interest, but the quick wins from the snowball keep many people going. Compare both before you choose."],
    ],
  },
  {
    id: "digital",
    photo: agencyInflationPhoto,
    photoAlt: "Jar of coins on a wooden table, illustrating inflation and its impact on savings",
    title: "Inflation",
    heading: "Is inflation quietly shrinking your savings?",
    href: "https://app.calocapital.io/#/inflation",
    text: "See what rising prices could do to the money you've set aside, and how much your savings would need to grow just to keep up.",
    points: [],
    facts: [
      ["Small increases add up.", "At 3% inflation, prices roughly double in about 24 years. What costs $100 today could cost around $200 then."],
      ["Cash can lose ground.", "If your savings earn less than the rate of inflation, your money buys less each year even though the balance looks the same."],
      ["Retirement makes it matter more.", "Retirees spend for decades, so income that never rises can feel smaller every year. Planning for growth in income is part of the picture."],
    ],
  },
];

function AgencyIntro({ navigate }) {
  const [calculator, setCalculator] = useState(null);
  const [inflationYears, setInflationYears] = useState(24);
  const calculatorRef = useRef(null);
  useEffect(() => {
    if (calculator) calculatorRef.current?.focus();
  }, [calculator]);
  const cards = [
    { ...SERVICE_TABS[0], cardTitle: "Know your coverage number", description: "What your family would need if you weren't here tomorrow.", action: "Run my numbers" },
    { ...SERVICE_TABS[1], cardTitle: "Income you can count on", description: "Fixed annuities can provide retirement income.", action: "Plan my income", actionHref: "https://app.calocapital.io/#/retire" },
    { ...SERVICE_TABS[3], cardTitle: "See what inflation takes", description: "Slide to see what $100 of spending could cost later, at 3% a year.", action: "Beat inflation", actionHref: "https://app.calocapital.io/#/inflation" },
    { ...SERVICE_TABS[2], cardTitle: "Pay debt down faster", description: "Smallest balance first, or highest rate first. Compare both.", action: "Crush my debt", actionHref: "https://app.calocapital.io/#/debt" },
  ];
  return (
    <section id="agency" className="agency-intro bg-[#050816] px-5 py-20 text-[#F4F7FB]" style={{ "--agency-bg-image": `url(${AGENCY_BG})` }}>
      <div className="mx-auto w-full max-w-[min(1500px,94vw)]">
        <h2 className="agency-heading">Start with protection. Plan for what comes next.</h2>
        <p className="agency-subtitle">Estimate your life insurance needs, then explore tools for your other financial goals.</p>
        <div className="agency-grid">
          {cards.map((card) => (
            <article key={card.id} className={`agency-card agency-card-${card.id}`}>
              <div className="agency-card-content">
                <h3>{card.cardTitle}</h3>
                <p>{card.description}</p>
                {card.id === "digital" && (
                  <div className="agency-inflation">
                    <label htmlFor="inflation-years">In {inflationYears} years <strong>${Math.round(100 * 1.03 ** inflationYears)}</strong></label>
                    <input id="inflation-years" type="range" min="0" max="40" value={inflationYears} onChange={(event) => setInflationYears(Number(event.target.value))} />
                  </div>
                )}
                {card.actionHref ? (
                  <a className="agency-card-action" href={card.actionHref} target="_blank" rel="noopener noreferrer">{card.action} <span aria-hidden="true">→</span></a>
                ) : (
                  <button className="agency-card-action" type="button" onClick={() => setCalculator(calculator === "life" ? null : "life")} aria-expanded={calculator === "life"} aria-controls="agency-calculator">{card.action} <span aria-hidden="true">→</span></button>
                )}
                {card.id === "life" && <a className="agency-card-quote" href={LIFE_INSURANCE_QUOTE_URL}>Request a Life Insurance Quote <span aria-hidden="true">→</span></a>}
                <details className="agency-facts">
                  <summary>Learn more about {card.title.toLowerCase()}</summary>
                  <ul>{card.facts.map(([headline, detail]) => <li key={headline}><strong>{headline}</strong> {detail}</li>)}</ul>
                  {card.id === "life" && <a href="https://app.calocapital.io/#/life" target="_blank" rel="noopener noreferrer">See 5 coverage types →</a>}
                  {card.id === "annuities" && <button type="button" onClick={() => setCalculator(calculator === "annuities" ? null : "annuities")} aria-expanded={calculator === "annuities"} aria-controls="agency-calculator">Retirement readiness calculator →</button>}
                </details>
              </div>
              <div className="agency-card-photo">
                <img src={card.photo} alt={`${card.photoAlt}. Photo by ${photoCredits[card.id].name} / Pexels.`} />
              </div>
            </article>
          ))}
        </div>
        <div id="agency-calculator" ref={calculatorRef} tabIndex={-1} className="agency-calculator" hidden={!calculator}>
          {calculator === "life" ? <LifeInsuranceCalculator /> : calculator === "annuities" ? <RetirementCalculator navigate={navigate} /> : null}
        </div>
        <p className="mt-4 text-[12px] italic leading-[1.6] text-[#B7C0D8]">General education only, not insurance, investment, tax or legal advice. Details vary by policy, issuer and state.</p>
      </div>
    </section>
  );
}

function RetirementCalculator({ navigate }) {
  const [v, setV] = useState({ age: 40, retireAge: 65, savings: 150000, monthly: 1000, income: 6000 });
  const set = (key) => (event) => setV((prev) => ({ ...prev, [key]: Number(event.target.value) || 0 }));

  const RETURN = 0.06;
  const INFLATION = 0.025;
  const END_AGE = 90;
  const years = Math.max(v.retireAge - v.age, 0);
  const months = years * 12;
  const mr = Math.pow(1 + RETURN, 1 / 12) - 1;
  const projected = v.savings * Math.pow(1 + RETURN, years) + (mr > 0 ? v.monthly * ((Math.pow(1 + mr, months) - 1) / mr) : v.monthly * months);
  const realRate = (1 + RETURN) / (1 + INFLATION) - 1;
  const retireYears = Math.max(END_AGE - v.retireAge, 1);
  const annualIncomeFuture = v.income * 12 * Math.pow(1 + INFLATION, years);
  const needed = annualIncomeFuture * ((1 - Math.pow(1 + realRate, -retireYears)) / realRate) * (1 + realRate);
  const ratio = needed > 0 ? projected / needed : 0;
  const pct = Math.min(Math.round(ratio * 100), 100);
  const gap = Math.max(needed - projected, 0);
  const money = (n) => `$${Math.round(n).toLocaleString()}`;
  const label = ratio >= 1 ? "On track" : ratio >= 0.75 ? "Close" : "Needs attention";

  const fields = [
    ["age", "Current age", 18, 80],
    ["retireAge", "Retirement age", 50, 80],
    ["savings", "Current retirement savings ($)", 0, 100000000],
    ["monthly", "Monthly contribution ($)", 0, 1000000],
    ["income", "Desired monthly income in retirement, in today's dollars ($)", 0, 1000000],
  ];

  return (
    <div id="retirement-calculator">
        <div className="grid overflow-hidden rounded-3xl border border-[#B7C0D8]/20 bg-white/5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))" }}>
          <form onSubmit={(event) => event.preventDefault()} className="p-6 sm:p-8">
            <h3 className="text-xl font-black">Your numbers</h3>
            {fields.map(([key, text, min, max]) => (
              <label key={key} className="mt-4 block text-sm font-semibold text-[#B7C0D8]">
                {text}
                <input
                  type="number"
                  inputMode="numeric"
                  min={min}
                  max={max}
                  value={v[key]}
                  onChange={set(key)}
                  className="mt-2 w-full rounded-xl border border-[#B7C0D8]/25 bg-[#050816]/65 px-4 py-3 text-[15px] text-[#F4F7FB]"
                />
              </label>
            ))}
          </form>
          <div className="flex flex-col justify-center bg-[#6D5EF5]/15 p-6 sm:p-8" aria-live="polite">
            <h3 className="text-xl font-black">Your estimate</h3>
            <p className="mt-4 text-[clamp(3rem,8vw,4.5rem)] font-black leading-none text-[#C6B8FF]">{pct}%</p>
            <p className="mt-2 text-sm font-black uppercase tracking-[0.2em] text-[#9B7CFF]">{label}</p>
            <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#050816]/70">
              <div className="h-full rounded-full bg-[#9B7CFF]" style={{ width: `${pct}%` }} />
            </div>
            <dl className="mt-6 space-y-3 text-[15px] text-[#B7C0D8]">
              <div className="flex justify-between gap-4"><dt>Projected savings at {v.retireAge}</dt><dd className="font-black text-[#F4F7FB]">{money(projected)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Estimated amount needed</dt><dd className="font-black text-[#F4F7FB]">{money(needed)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Estimated shortfall</dt><dd className="font-black text-[#F4F7FB]">{money(gap)}</dd></div>
            </dl>
            <a
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                navigate("/contact");
              }}
              className="mt-8 inline-block self-start rounded-full bg-[#6D5EF5] px-7 py-3 font-black text-white"
            >
              Talk with Marc about your results
            </a>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[13px] italic leading-[1.6] text-[#B7C0D8]">
          For illustration only. Assumes a 6% annual return, 2.5% inflation and income through age 90. It is not a projection of actual results, and it is not investment, tax or legal advice or an offer of any product.
        </p>
    </div>
  );
}

function LifeInsuranceCalculator() {
  const [v, setV] = useState({ income: 80000, years: 10, debts: 280000, coverage: 100000 });
  const set = (key) => (event) => setV((prev) => ({ ...prev, [key]: Number(event.target.value) || 0 }));

  const incomeNeed = v.income * v.years;
  const need = Math.max(incomeNeed + v.debts - v.coverage, 0);
  const money = (n) => `$${Math.round(n).toLocaleString()}`;

  const fields = [
    ["income", "Annual income to replace ($)"],
    ["years", "Years to replace income"],
    ["debts", "Debts, mortgage and final expenses ($)"],
    ["coverage", "Existing life insurance ($)"],
  ];

  return (
    <div id="life-insurance-calculator">
        <div className="grid overflow-hidden rounded-3xl border border-[#B7C0D8]/20 bg-white/5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))" }}>
          <form onSubmit={(event) => event.preventDefault()} className="p-6 sm:p-8">
            <h3 className="text-xl font-black">Your numbers</h3>
            {fields.map(([key, text]) => (
              <label key={key} className="mt-4 block text-sm font-semibold text-[#B7C0D8]">
                {text}
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={key === "years" ? 1 : 1000}
                  value={v[key]}
                  onChange={set(key)}
                  className="mt-2 w-full rounded-xl border border-[#B7C0D8]/25 bg-[#050816]/65 px-4 py-3 text-[15px] text-[#F4F7FB]"
                />
              </label>
            ))}
          </form>
          <div className="flex flex-col justify-center bg-[#6D5EF5]/15 p-6 sm:p-8" aria-live="polite">
            <h3 className="text-xl font-black">Estimated additional coverage</h3>
            <p className="mt-4 text-[clamp(2.4rem,7vw,4rem)] font-black leading-none text-[#C6B8FF]">{money(need)}</p>
            <dl className="mt-6 space-y-3 text-[15px] text-[#B7C0D8]" aria-label="Estimate breakdown">
              <div className="flex justify-between gap-4"><dt>Income replacement</dt><dd className="font-black text-[#F4F7FB]">{money(incomeNeed)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Debts, mortgage and final expenses</dt><dd className="font-black text-[#F4F7FB]">{money(v.debts)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Existing life insurance</dt><dd className="font-black text-[#F4F7FB]">-{money(Math.min(v.coverage, incomeNeed + v.debts))}</dd></div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-[#B7C0D8]">Use this estimate as a starting point when you request a life insurance quote.</p>
            <a
              href={LIFE_INSURANCE_QUOTE_URL}
              className="mt-8 inline-block self-start rounded-full bg-[#6D5EF5] px-7 py-3 font-black text-white"
            >
              Request a Life Insurance Quote
            </a>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[13px] italic leading-[1.6] text-[#B7C0D8]">
          For illustration only. This simplified estimate does not account for education costs, savings, taxes, inflation or investment returns. It is not insurance, investment, tax or legal advice, and it is not an offer of coverage.
        </p>
    </div>
  );
}

function FourCs() {
  const [active, setActive] = useState(0);
  return (
    <section id="four-cs" aria-labelledby="four-cs-heading" className="fc-section bg-[#050816] px-5 py-20 text-[#F4F7FB]">
      <div className="fc-wrap">
        <div className="fc-head">
          <h2 id="four-cs-heading" className="fc-title">The Four C's</h2>
          <p className="fc-intro">
            Before we recommend any insurance, we look at what a family or business already has, in four areas, and ask how each one is protected and passed on.
          </p>
          <p className="fc-card-text" id="four-cs-description" aria-live="polite">{FOUR_CS[active][1]}</p>
          <p className="fc-disclaimer">
            The Four C's is an educational framework for planning conversations. CaloCapital does not provide investment advice or recommend any security, digital asset or commodity.
          </p>
        </div>
        <div className="fc-grid" role="group" aria-label="Explore the Four C's">
          {FOUR_CS.map(([name], index) => (
            <button type="button" key={name} className={`fc-card ${active === index ? "is-active" : ""}`} onClick={() => setActive(index)} aria-pressed={active === index} aria-controls="four-cs-description">
              <span className="fc-card-title">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteDisclosure() {
  return (
    <aside className="border-t border-[#B7C0D8]/15 bg-[#050816] px-5 py-8 text-center text-[13px] leading-[1.6] text-[#B7C0D8]">
      <p className="mx-auto max-w-4xl">{DISCLOSURE}</p>
      <p className="mx-auto mt-3 max-w-4xl">
        {SITE_NAME} · {SITE_ADDRESS} · {SITE_PHONE} · {SITE_EMAIL}
      </p>
    </aside>
  );
}

const AGE_CONFIRMATION_COOKIE = "calocapital_age_confirmation";
const COOKIE_CONSENT_COOKIE = "calocapital_cookie_consent";

function hasCookieValue(name, value) {
  return document.cookie.split(";").some((cookie) => cookie.trim() === `${name}=${value}`);
}

function CookieNotice({ onAccept, onContinue, error }) {
  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-notice-title"
      aria-describedby="cookie-notice-summary"
      className="cookie-notice"
    >
      <div className="cookie-notice__body">
        <p className="cookie-notice__eyebrow">Your privacy</p>
        <h2 id="cookie-notice-title" className="cookie-notice__title">Cookies and your choices</h2>
        <p id="cookie-notice-summary" className="cookie-notice__summary">
          We use a small number of cookies to make this site work and to remember your choices. Please review how they are used before you continue.
        </p>
        <ul className="cookie-notice__list">
          <li>
            <strong>Age confirmation.</strong> By clicking Accept all, you confirm that you are an adult or accompanied by an adult parent or legal guardian. CaloCapital does not do business with minors.
          </li>
          <li>
            <strong>First-party cookies.</strong> We use them only to remember your confirmation and your cookie choice for the browser session.
          </li>
          <li>
            <strong>Embedded tools.</strong> Google Calendar, Google Maps, and our chat service load only after you accept and may use their own cookies.
          </li>
          <li>
            <strong>Your control.</strong> You can block or delete cookies in your browser settings; embedded tools may then work differently. We do not sell your personal information.
          </li>
        </ul>
        <p className="cookie-notice__links">
          Learn more in our <a href="/legal#privacy-policy">Privacy Policy</a> and <a href="/legal#terms">Terms of Service</a>.
        </p>
        {error && <p role="alert" className="cookie-notice__error">{error}</p>}
      </div>
      <div className="cookie-notice__actions">
        <button type="button" autoFocus onClick={onAccept} className="cookie-notice__accept">
          Accept all
        </button>
        {error && (
          <button type="button" onClick={onContinue} className="cookie-notice__secondary">
            Continue for this visit
          </button>
        )}
      </div>
    </section>
  );
}

const FINANCIAL_QUOTES = [
  {
    topic: "Building wealth",
    quote: "A small leak will sink a great ship.",
    author: "Benjamin Franklin",
    source: "The Way to Wealth, 1758",
    url: "https://human.libretexts.org/Bookshelves/Literature_and_Literacy/American_Literature/Becoming_America_-_An_Exploration_of_American_Literature_from_Precolonial_to_Post-Revolution/03%3A_Revolutionary_and_Early_National_Period_Literature/3.03%3A_Benjamin_Franklin_(17061790)/3.3.01%3A_The_Way_to_Wealth_(1758)",
  },
  {
    topic: "Life insurance",
    quote: "I favor it as one of the great institutions of modern society.",
    author: "William H. Taft",
    source: "Life Insurance and Its Benefits, 1913",
    url: "https://archive.org/stream/lifeinsuranceits00taftrich/lifeinsuranceits00taftrich_djvu.txt",
  },
  {
    topic: "Blockchain",
    quote: "We propose a solution to the double-spending problem using a peer-to-peer network.",
    author: "Satoshi Nakamoto",
    source: "Bitcoin: A Peer-to-Peer Electronic Cash System, 2008",
    url: "https://bitcoin.org/bitcoin.pdf",
  },
];

function QuoteCarousel() {
  const [playing, setPlaying] = useState(true);
  const viewportRef = useRef(null);

  useEffect(() => {
    if (playing && viewportRef.current) viewportRef.current.scrollLeft = 0;
  }, [playing]);

  return (
    <section id="insights" className="quote-section" aria-labelledby="quote-heading">
      <div className="quote-wrap">
        <div className="quote-heading-row">
          <div>
            <h2 id="quote-heading">Wisdom worth sharing.</h2>
          </div>
          <button type="button" className="quote-pause" onClick={() => setPlaying((current) => !current)}>{playing ? "Pause quotes" : "Play quotes"}</button>
        </div>
        <div ref={viewportRef} className={`quote-viewport ${playing ? "is-playing" : "is-paused"}`} tabIndex={playing ? undefined : 0} aria-label={playing ? undefined : "Scroll to see more quotes"}>
          <div className="quote-track">
            {[false, true].map((duplicate) => (
              <div className="quote-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {FINANCIAL_QUOTES.map((quote) => (
                  <article key={quote.author} className="quote-card">
                    <p className="quote-topic">{quote.topic}</p>
                    <blockquote>“{quote.quote}”</blockquote>
                    <p className="quote-author">— {quote.author}</p>
                    <p className="quote-citation">{quote.source}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
        <details className="quote-sources">
          <summary>Quote sources</summary>
          <ul>{FINANCIAL_QUOTES.map((quote) => <li key={quote.author}><a href={quote.url} target="_blank" rel="noopener noreferrer">{quote.author}: {quote.source} ↗</a></li>)}</ul>
        </details>
      </div>
    </section>
  );
}

function AppShowcase() {
  const features = [
    ["Life insurance quote", "Request a quote for coverage", LIFE_INSURANCE_QUOTE_URL],
    ["Calo Compass", "Start with your goals", "https://app.calocapital.io/#/compass"],
    ["Retirement income", "Explore your retirement outlook", "https://app.calocapital.io/#/retire"],
    ["Debt and inflation", "Plan your next move", "https://app.calocapital.io/#/tools"],
  ];

  function tiltPhone(event) {
    if (event.pointerType === "touch") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - left) / width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - top) / height * 2 - 1));
    event.currentTarget.style.setProperty("--phone-tilt-x", `${-y * 12}deg`);
    event.currentTarget.style.setProperty("--phone-tilt-y", `${x * 12}deg`);
  }

  function resetPhone(event) {
    event.currentTarget.style.removeProperty("--phone-tilt-x");
    event.currentTarget.style.removeProperty("--phone-tilt-y");
  }

  return (
    <section id="app-showcase" className="app-showcase" aria-labelledby="app-showcase-heading">
      <div className="app-showcase-wrap">
        <div className="app-showcase-copy">
          <h2 id="app-showcase-heading">Your plan lives<br />in the Calo app.</h2>
          <p className="app-showcase-intro">After exploring your coverage needs, request a life insurance quote or use more financial calculators on your phone or computer.</p>
          <a className="app-showcase-link" href="https://app.calocapital.io/" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true" /> Open the Calo app <span aria-hidden="true">↗</span>
          </a>
          <div className="app-showcase-features">
            {features.map(([title, description, href]) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer">
                <strong>{title} <span aria-hidden="true">↗</span></strong>
                <span>{description}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="app-phone-stage">
          <div className="app-phone-interaction" aria-hidden="true" onPointerMove={tiltPhone} onPointerLeave={resetPhone} onPointerCancel={resetPhone}>
            <div className="app-phone-tilt">
              <div className="app-phone">
                <div className="app-phone-back" />
                <div className="app-phone-side app-phone-side-left" />
                <div className="app-phone-side app-phone-side-right" />
                <div className="app-phone-edge app-phone-edge-top" />
                <div className="app-phone-edge app-phone-edge-bottom" />
                <div className="app-phone-screen">
                  <div className="app-phone-status">
                    <span>9:41</span>
                    <span className="app-phone-notch" />
                    <span className="app-phone-status-icons">
                      <svg viewBox="0 0 15 10" fill="currentColor"><path d="M1 7h2v2H1zm3-2h2v4H4zm3-2h2v6H7zm3-2h2v8h-2z" /></svg>
                      <svg viewBox="0 0 14 10" fill="none"><path d="M1 3.5a9 9 0 0 1 12 0M3.3 5.7a5.6 5.6 0 0 1 7.4 0M5.7 8a2 2 0 0 1 2.6 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
                      <span className="app-phone-battery" />
                    </span>
                  </div>
                  <div className="app-phone-address">app.calocapital.io</div>
                  <div className="app-phone-heading"><strong>Your plan</strong><span>CALO CAPITAL</span></div>
                  <div className="app-phone-tile app-phone-coverage">
                    <span>Coverage your family may need</span>
                    <strong>$980,000</strong>
                    <div className="app-phone-bars"><i /><i /><i /></div>
                    <div className="app-phone-bar-labels"><span>Income</span><span>Debts</span><span>Covered</span></div>
                  </div>
                  <div className="app-phone-tiles">
                    <div className="app-phone-tile">
                      <span>Retirement</span>
                      <div className="app-phone-ring"><strong>57%</strong></div>
                    </div>
                    <div className="app-phone-tile app-phone-inflation">
                      <span>$100 in 24 years</span>
                      <strong>$203</strong>
                      <svg viewBox="0 0 100 50" fill="none"><path d="M4 45 Q50 27 96 4" stroke="#C6B8FF" strokeWidth="2.5" /></svg>
                    </div>
                  </div>
                  <div className="app-phone-tile app-phone-digital">
                    <span>Explore your options</span>
                    <div><strong>Financial tools</strong><svg viewBox="0 0 100 28" fill="none"><path d="M2 23 L18 17 L30 19 L44 10 L56 13 L72 5 L84 8 L98 2" stroke="#9B7CFF" strokeWidth="2.5" /></svg></div>
                  </div>
                  <div className="app-phone-button">Explore the app</div>
                  <div className="app-phone-nav"><span>Protect</span><span>Save</span><span>Retire</span><span>Plan</span></div>
                  <div className="app-phone-home" />
                </div>
              </div>
            </div>
          </div>
          <p className="app-phone-caption">Illustrative preview. Figures are examples, not personal results.</p>
        </div>
      </div>
    </section>
  );
}

function HomePage({ setPage, navigate }) {
  return (
    <>
      <HeroSection />
      <AgencyIntro navigate={navigate} />
      <AppShowcase />
      <div className="fourcs-sky">
        <div className="fourcs-sky-bg" aria-hidden="true">
          <FinancingSections hero onNavigate={navigate} />
        </div>
        <FourCs />
      </div>
      <Suspense fallback={<section className="w-full bg-[#050816] px-4 py-14 text-[#B7C0D8] sm:px-8" aria-busy="true">Loading crypto chart…</section>}>
        <CryptoCandlestickChart />
      </Suspense>
      <QuoteCarousel />
      <FinancingSections onNavigate={navigate} />
    </>
  );
}

const disclaimer =
  `The information on this website is for general educational purposes only and should not be interpreted as investment, legal, tax or accounting advice. ${DISCLOSURE} Any references to digital assets, commodities, businesses or market opportunities are general discussions only and are not a recommendation. Insurance product guarantees depend on the claims-paying ability of the issuing insurer.`;

function linkifyText(text) {
  return text.split(/(questions@calocapital\.io|917-400-9543)/g).map((part, index) => {
    if (part === "questions@calocapital.io") return <a key={index} className="text-[#C6B8FF] underline" href={`mailto:${part}`}>{part}</a>;
    if (part === "917-400-9543") return <a key={index} className="text-[#C6B8FF] underline" href="tel:+19174009543">{part}</a>;
    return part;
  });
}

function LegalDocument({ id, number, title, intro, sections, children }) {
  return (
    <article id={id} className="scroll-mt-28 border-t border-[#C6B8FF66] pt-7">
      <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9B7CFF]">{number}</p>
      <h2 className="mt-3 text-3xl font-black text-[#F4F7FB]">{title}</h2>
      {sections && <p className="mt-2 text-sm text-[#B7C0D8]">Last updated: {LEGAL_UPDATED}</p>}
      {intro && <p className="mt-5 text-[20px] leading-[1.6] text-[#B7C0D8]">{intro}</p>}
      {children}
      {sections && (
        <div className="mt-8 space-y-8">
          {sections.map((section, sectionIndex) => (
            <div key={section.t}>
              <h3 className="text-xl font-bold text-[#F4F7FB]">{sectionIndex + 1}. {section.t}</h3>
              <div className="mt-3 space-y-3 text-[17px] leading-[1.7] text-[#B7C0D8]">
                {section.b.map((block, blockIndex) => {
                  if (typeof block === "string") return <p key={blockIndex}>{linkifyText(block)}</p>;
                  return (
                    <div key={blockIndex}>
                      {block.lead && <p className="mb-2">{block.lead}</p>}
                      <ul className="list-disc space-y-2 pl-6">
                        {block.list.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function useScrollToHash() {
  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);
}

function LegalPage() {
  useScrollToHash();

  const jumpLinks = [
    ["privacy-policy", "Privacy Policy"],
    ["terms", "Terms & Conditions"],
    ["disclaimer", "Disclaimer"],
  ];

  return (
    <section className="bg-[#050816] px-5 pb-24 pt-16 text-[#F4F7FB] sm:pt-24">
      <div className="mx-auto w-full max-w-[min(900px,94vw)]">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-[#9B7CFF]">CaloCapital</p>
        <h1 className="mt-4 text-[clamp(2.3rem,6vw,4.8rem)] font-black leading-[0.98] text-[#F4F7FB]">Legal</h1>
        <p className="mt-6 max-w-2xl text-[22px] leading-[1.6] text-[#B7C0D8]">
          Our Privacy Policy, Terms and Conditions, and Disclaimer.
        </p>
        <nav className="mt-8 flex flex-wrap gap-3" aria-label="Legal sections">
          {jumpLinks.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-[#C6B8FF66] px-5 py-2 text-sm font-semibold text-[#F4F7FB] transition hover:border-[#C6B8FF] hover:text-[#C6B8FF]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-14 space-y-14">
          <LegalDocument id="privacy-policy" number="01" title="Privacy Policy" intro={privacyIntro} sections={privacySections} />
          <LegalDocument id="terms" number="02" title="Terms and Conditions" intro={termsIntro} sections={termsSections} />
          <LegalDocument id="disclaimer" number="03" title="Disclaimer">
            <p className="mt-5 text-[17px] leading-[1.7] text-[#B7C0D8]">{disclaimer}</p>
          </LegalDocument>
        </div>
      </div>
    </section>
  );
}

const ARTICLE_READER_CSS = `
.article-reader { --rs: 19; --rl: 1.7; --rc: #E6E9F2; --rh: #FFFFFF; --rlink: #D9CFFF; --rbd: rgba(198,184,255,.55); --rbg: #050816; --rcolA: rgba(109,94,245,.2); --rcolB: rgba(255,255,255,.05); --rserif: Georgia, "Times New Roman", Times, serif; background: var(--rbg); }
.article-reader[data-font="readable"] { --rserif: Verdana, Tahoma, "Trebuchet MS", sans-serif; letter-spacing: .01em; word-spacing: .08em; }
.article-reader[data-cols="2"] .ar-article section:last-child { margin-bottom: 1.4rem; }
.article-reader[data-spacing="wide"] { --rl: 2.05; }
.article-reader[data-contrast="high"] { --rc: #FFFFFF; --rh: #FFFFFF; --rlink: #FFE45C; --rbd: #FFFFFF; --rbg: #000000; --rcolA: #1c1c1c; --rcolB: #000000; }
.article-reader .ar-page { max-width: 1040px; margin-inline: auto; }
.article-reader .ar-serif, .article-reader .ar-serif * { font-family: var(--rserif) !important; }
.article-reader .ar-masthead { text-align: center; border-top: 4px double var(--rbd); border-bottom: 1px solid var(--rbd); padding: .85rem 0 .7rem; margin-top: 1.5rem; }
.article-reader .ar-paper { font-size: clamp(1.4rem, 3.4vw, 2rem); font-weight: 700; letter-spacing: .04em; color: var(--rh); line-height: 1.1; }
.article-reader .ar-dateline { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .25rem 1rem; margin-top: .6rem; padding-top: .45rem; border-top: 1px solid var(--rbd); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--rc); }
.article-reader .ar-kicker { margin-top: 2rem; text-align: center; font-size: 13px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--rlink); }
.article-reader .ar-h1 { margin-top: .6rem; text-align: center; font-size: clamp(2rem, 5.2vw, 3.6rem); line-height: 1.08; font-weight: 700; color: var(--rh); text-wrap: balance; }
.article-reader .ar-deck { max-width: 46rem; margin: 1.1rem auto 0; text-align: center; font-size: calc((var(--rs) + 3) * 1px); line-height: 1.5; font-style: italic; color: var(--rc); }
.article-reader .ar-byline { display: flex; flex-wrap: wrap; justify-content: center; gap: .25rem 1.25rem; margin-top: 1.4rem; padding: .6rem 0; border-top: 1px solid var(--rbd); border-bottom: 1px solid var(--rbd); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--rc); }
.article-reader .ar-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .4rem; margin-top: .9rem; font-size: 13px; color: var(--rc); }
.article-reader .ar-tools-label { margin-right: .35rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.article-reader .ar-btn { min-height: 32px; min-width: 32px; padding: .15rem .65rem; border: 1px solid var(--rlink); border-radius: 6px; color: var(--rh); background: transparent; font-weight: 700; font-size: 13px; cursor: pointer; }
.article-reader .ar-btn:disabled { opacity: .45; cursor: not-allowed; }
.article-reader .ar-btn[aria-pressed="true"] { background: var(--rlink); color: #050816; }
.article-reader .ar-article { margin-top: 2rem; font-size: calc(var(--rs) * 1px); line-height: var(--rl); color: var(--rc); hyphens: manual; }
.article-reader[data-cols="2"] .ar-article { column-count: 2; column-gap: 3rem; column-rule: 2px solid var(--rbd); padding: 1.4rem 1.5rem 0; border: 1px solid var(--rbd); background: linear-gradient(90deg, var(--rcolA) 50%, var(--rcolB) 50%); }
@media (max-width: 860px) { .article-reader[data-cols="2"] .ar-article { column-count: 1; background: none; } }
.article-reader .ar-article p { margin-top: .9rem; }
.article-reader .ar-article section { margin-bottom: 1.6rem; }
.article-reader .ar-article section:first-of-type > p:first-of-type { margin-top: 0; }
.article-reader .ar-article section:first-of-type > p:first-of-type::first-letter { float: left; font-size: 3.9em; line-height: .82; font-weight: 700; padding: .06em .1em 0 0; color: var(--rh); }
.article-reader .ar-h2 { break-after: avoid; font-size: calc((var(--rs) + 3) * 1px); line-height: 1.25; font-weight: 700; color: var(--rh); padding-top: .6rem; border-top: 3px solid var(--rbd); }
.article-reader .ar-h3 { break-after: avoid; margin-top: 1rem; font-size: calc((var(--rs) + 1) * 1px); font-weight: 700; color: var(--rh); }
.article-reader .ar-article ul { margin-top: .9rem; padding-left: 1.3rem; list-style: disc; }
.article-reader .ar-article li { margin-top: .55rem; }
.article-reader .ar-article strong { color: var(--rh); }
.article-reader .ar-note { break-inside: avoid; margin-top: 1rem; padding: .6rem 0 .6rem 1rem; border-left: 4px solid var(--rlink); font-style: italic; font-size: .92em; }
.article-reader .ar-link { color: var(--rlink); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
.article-reader .ar-link:hover { color: var(--rh); }
.article-reader[data-contrast="high"] .ar-link { font-weight: 700; }
.article-reader :is(a, button):focus-visible { outline: 3px solid #FFE45C; outline-offset: 2px; }
.article-reader .ar-box { margin-top: 1.2rem; padding: .6rem .9rem .7rem; border: 1px solid transparent; font-size: 14px; line-height: 1.5; color: var(--rc); }
.article-reader .ar-box h2 { font-size: 13px; font-weight: 700; color: var(--rh); text-transform: uppercase; letter-spacing: .08em; }
.article-reader .ar-box ul { margin-top: .35rem; padding-left: 1.1rem; list-style: disc; }
.article-reader .ar-box li { margin-top: .15rem; }
.article-reader .ar-fine { margin-top: 1.6rem; font-size: 13px; line-height: 1.6; color: var(--rc); border-top: 1px solid var(--rbd); padding-top: .8rem; }
.article-reader .ar-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.article-reader .ar-related { display: flex; flex-wrap: wrap; gap: .4rem 1.5rem; margin-top: .6rem; font-weight: 700; }
@media (prefers-reduced-motion: reduce) { .article-reader * { transition: none !important; animation: none !important; } }
`;

const READER_DEFAULTS = { size: 19, font: "default", spacing: "normal", contrast: "normal", single: false };

function loadReaderPrefs() {
  try {
    const saved = JSON.parse(window.localStorage.getItem("calo-reader-prefs") || "{}");
    return {
      size: Math.min(28, Math.max(16, Number(saved.size) || READER_DEFAULTS.size)),
      font: saved.font === "readable" ? "readable" : "default",
      spacing: saved.spacing === "wide" ? "wide" : "normal",
      contrast: saved.contrast === "high" ? "high" : "normal",
      single: saved.single === true,
    };
  } catch {
    return READER_DEFAULTS;
  }
}

function InfoPage({ path, navigate }) {
  const page = INFO_PAGES[path];

  if (!page) return null;

  return <ArticleDetail page={page} navigate={navigate} path={path} />;
}

function FaqsPage() {
  useScrollToHash();

  return (
    <section className="bg-[#050816] px-5 pb-24 pt-16 text-[#F4F7FB] sm:pt-24">
      <div className="mx-auto w-full max-w-[min(900px,94vw)]">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-[#9B7CFF]">CaloCapital</p>
        <h1 className="mt-4 text-[clamp(2.3rem,6vw,4.8rem)] font-black leading-[0.98] text-[#F4F7FB]">Frequently Asked Questions</h1>
        <p className="mt-6 max-w-2xl text-[22px] leading-[1.6] text-[#B7C0D8]">
          Straight answers about CaloCapital, how financing works, and how we protect your information.
        </p>

        <div className="mt-14 space-y-12">
          {faqGroups.map((group) => (
            <div key={group.title}>
              <h2 className="border-t border-[#C6B8FF66] pt-7 text-2xl font-black text-[#F4F7FB]">{group.title}</h2>
              <div className="mt-5 space-y-3">
                {group.items.map(([question, answer, credits]) => (
                  <details key={question} className="group rounded-2xl border border-[#B7C0D8]/20 bg-[#1A2340]/55 px-6 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-[#F4F7FB] [&::-webkit-details-marker]:hidden">
                      {question}
                      <span aria-hidden="true" className="text-2xl text-[#C6B8FF] transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-[17px] leading-[1.7] text-[#B7C0D8]">{linkifyText(answer)}</p>
                    {credits && (
                      <ul className="mt-3 space-y-1 text-[17px] text-[#C6B8FF]">
                        {credits.map(({ section, url }) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="underline">{section} photo ↗</a></li>)}
                      </ul>
                    )}
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-[#9B7CFF]/50 bg-[#6D5EF5]/15 p-6">
          <h2 className="text-2xl font-black">Still have a question?</h2>
          <p className="mt-2 text-[17px] leading-[1.7] text-[#B7C0D8]">
            Call <a className="text-[#C6B8FF] underline" href="tel:+19174009543">917-400-9543</a> or email{" "}
            <a className="text-[#C6B8FF] underline" href="mailto:questions@calocapital.io">questions@calocapital.io</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer({ cookiesAccepted }) {
  useEffect(() => {
    if (!cookiesAccepted) return;

    const widgetSelector = 'script[data-widget-id="6a872b48b433348f40d6511c"]';
    if (document.querySelector(widgetSelector)) return;

    const widgetScript = document.createElement("script");
    widgetScript.src = "https://widgets.leadconnectorhq.com/loader.js";
    widgetScript.async = true;
    widgetScript.dataset.resourcesUrl = "https://widgets.leadconnectorhq.com/chat-widget/loader.js";
    widgetScript.dataset.widgetId = "6a872b48b433348f40d6511c";
    widgetScript.dataset.source = "WEB_USER";
    document.body.appendChild(widgetScript);
  }, [cookiesAccepted]);

  return null;
}

function GlobalStyles() {
  return (
    <style>{`
      html { scroll-behavior: smooth; overflow-x: clip; }
      body, #root { overflow-x: clip; }
      * { box-sizing: border-box; }
      .agency-topic { font-size: clamp(1.9rem, 3.2vw, 2.6rem); font-weight: 900; line-height: 1.1; color: #F4F7FB; }
      .agency-photo { position: relative; min-height: 560px; border-radius: 200px 0 160px 0; overflow: hidden; border: 1px solid rgba(183,192,216,.2); background: radial-gradient(circle at 50% 40%, #6D5EF5 0%, #2A2170 55%, #0B0F24 100%); display: flex; align-items: flex-end; }
      .agency-photo-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
      .agency-photo::before { content: ""; position: absolute; z-index: 1; inset: 0; background: linear-gradient(180deg, rgba(109,94,245,.32), rgba(109,94,245,.4) 60%, rgba(5,8,22,.58)); pointer-events: none; }
      .agency-photo-copy { position: relative; padding: 40px 44px 44px; }
      @media (max-width: 767px) { .agency-photo { min-height: 0; aspect-ratio: 16 / 10; max-height: 240px; border-radius: 56px 0 44px 0; } .agency-photo-copy { padding: 28px 24px 30px; } }
      .agency-dot { height: 10px; width: 10px; padding: 0; border: 0; border-radius: 999px; background: rgba(183,192,216,.4); cursor: pointer; transition: width .25s, background-color .25s; }
      .agency-dot:hover { background: #C6B8FF; }
      .agency-dot.is-active { width: 28px; background: #6D5EF5; }
      .four-cs-card {
        position: relative;
        isolation: isolate;
        transition: box-shadow 220ms ease;
      }
      .four-cs-card > * {
        position: relative;
        z-index: 1;
      }
      .four-cs-card::before {
        position: absolute;
        z-index: 0;
        inset: 0;
        padding: 1px;
        border-radius: inherit;
        background: linear-gradient(120deg, rgba(109,94,245,.78), rgba(155,124,255,.92) 52%, rgba(198,184,255,.7));
        content: "";
        opacity: .85;
        pointer-events: none;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        transition: opacity 220ms ease;
      }
      @media (any-hover: hover) {
        .four-cs-card:hover {
          box-shadow: 0 0 0 1px rgba(155,124,255,.36), 0 0 20px rgba(109,94,245,.48);
        }
        .four-cs-card:hover::before {
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .four-cs-card,
        .four-cs-card::before { transition: none; }
      }
      @media (max-width: 767px) {
        .agency-cta-row { flex-wrap: nowrap; gap: 0.5rem; }
        .agency-cta-row > * { flex: 1 1 0%; min-width: 0; padding-inline: 0.5rem; font-size: 0.875rem; line-height: 1.25; text-align: center; }
      }
      .agency-slide { animation: agencySlideIn .35s ease both; }
      @keyframes agencySlideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }
      @media (prefers-reduced-motion: reduce) { .agency-slide { animation: none; } }
      .fc-section { --fc-accent: #9B7CFF; }
      .fc-wrap { margin: 0 auto; width: 100%; max-width: min(1500px, 94vw); }
      .fc-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px 48px; margin-bottom: 56px; }
      .fc-title { flex: 1 1 520px; min-width: 0; font-family: var(--font-display); font-size: clamp(2rem, 4.5vw, 3.6rem); font-weight: 700; line-height: 1.05; }
      .fc-intro { flex: 0 1 400px; min-width: 0; font-size: 17px; line-height: 1.6; color: #B7C0D8; }
      .fc-grid { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
      .fc-line { grid-column: 1 / -1; position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; height: 12px; margin-bottom: -4px; }
      .fc-line::before { content: ""; position: absolute; left: 0; right: 0; top: 5px; border-top: 1px dashed rgba(155,124,255,.4); }
      .fc-dot { position: relative; justify-self: start; margin-left: 22px; width: 10px; height: 10px; border-radius: 50%; background: var(--fc-accent); box-shadow: 0 0 10px 2px rgba(155,124,255,.7); }
      .fc-card { display: flex; flex-direction: column; min-width: 0; padding: 28px 18px; border-radius: 0; border: 1px solid rgba(155,124,255,.22); background: linear-gradient(135deg, rgba(155,124,255,.18), #050816 75%); color: inherit; text-decoration: none; transition: border-color .3s ease, box-shadow .3s ease; }
      .fc-card:hover { color: inherit; border-color: rgba(155,124,255,.7); box-shadow: 0 0 28px rgba(155,124,255,.28); }
      .fc-card:focus-within { border-color: rgba(155,124,255,.7); box-shadow: 0 0 28px rgba(155,124,255,.28); }
      .fc-card-title { padding: 0 10px; font-family: var(--font-display); font-size: clamp(1.7rem, 2.4vw, 2.2rem); font-weight: 700; line-height: 1.1; color: #F4F7FB; }
      .fc-card-text { margin-top: 10px; padding: 0 10px; font-size: 15px; line-height: 1.6; color: #B7C0D8; }
      .fc-disclaimer { margin-top: 40px; max-width: 64ch; font-size: 14px; font-style: italic; line-height: 1.6; color: #B7C0D8; }
      @media (max-width: 1024px) {
        .fc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .fc-line { display: none; }
        .fc-head { margin-bottom: 40px; }
        .fc-title, .fc-intro { flex-basis: 100%; }
      }
      @media (max-width: 640px) {
                .fc-grid { grid-template-columns: minmax(0, 1fr); }
      }
      .fc-wrap { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: clamp(2rem, 7vw, 6rem); }
      .fc-head { display: block; margin: 0; }
      .fc-title { font-family: inherit; font-size: clamp(2.4rem, 4.5vw, 3.6rem); font-weight: 900; }
      .fc-intro { margin-top: 20px; }
      .fc-card-text { margin-top: 24px; padding: 0; font-size: 17px; color: #F4F7FB; }
      .fc-disclaimer { margin-top: 20px; font-size: 12px; }
      .fc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
      .fc-card { min-height: 110px; justify-content: center; align-items: center; padding: 20px; text-align: center; cursor: pointer; background: rgba(26,35,64,.75); }
      .fc-card.is-active { border-color: #9B7CFF; background: linear-gradient(135deg, rgba(109,94,245,.45), rgba(26,35,64,.9)); box-shadow: inset 0 -4px #9B7CFF; }
      .fc-card.is-active:hover, .fc-card.is-active:focus-visible { box-shadow: inset 0 -4px #9B7CFF, 0 0 28px rgba(155,124,255,.28); }
      .fc-card:focus-visible { outline: 2px solid #C6B8FF; outline-offset: 3px; }
      .fc-card-title { padding: 0; font-family: inherit; font-size: clamp(1.15rem, 2vw, 1.6rem); font-weight: 900; }
      @media (max-width: 767px) { .fc-wrap { grid-template-columns: 1fr; } }
      .hero-visual { position: relative; width: 100%; aspect-ratio: 16 / 9; overflow: hidden; background: #050816; }
      .home-cta { position: absolute; inset: 0 0 0 auto; display: flex; width: min(56%, 820px); align-items: center; justify-content: flex-end; padding: clamp(2rem, 4vw, 5rem); background: linear-gradient(90deg, rgba(5,8,22,0), rgba(5,8,22,.55) 25%, rgba(5,8,22,.9) 100%); }
      .home-cta-content { display: flex; width: 100%; max-width: 620px; flex-direction: column; align-items: flex-start; gap: 1.75rem; margin-left: auto; }
      .home-cta-eyebrow { margin-bottom: 12px; color: #C6B8FF; font-size: 12px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
      .home-cta h1 { max-width: 560px; font-size: clamp(2.2rem, 4.5vw, 3.8rem); font-weight: 900; line-height: 1.08; }
      .home-cta h1 + p { max-width: 500px; margin-top: 16px; color: #B7C0D8; line-height: 1.7; }
      .home-cta-actions { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
      .home-cta-primary { display: inline-flex; align-items: center; gap: 12px; padding: 14px 22px; border-radius: 999px; background: #6D5EF5; color: #fff; font-weight: 800; }
      .home-cta-primary:hover { background: #8275ff; }
      .home-cta-secondary { color: #C6B8FF; font-weight: 700; }
      .home-cta-secondary:hover { color: #fff; }
      .home-cta-actions a:focus-visible { outline: 2px solid #C6B8FF; outline-offset: 4px; }
      @media (max-width: 767px) {
        .hero-visual { aspect-ratio: auto; overflow: visible; }
        .hero-video { position: relative; inset: auto; height: auto !important; aspect-ratio: 16 / 9; }
        .home-cta { position: relative; inset: auto; width: 100%; padding: clamp(2.5rem, 8vw, 4rem) 1.25rem; background: radial-gradient(ellipse at 75% 0%, rgba(109,94,245,.22), transparent 55%), #050816; }
        .home-cta-content { max-width: 1500px; gap: 1.5rem; }
      }
      .agency-heading { font-size: clamp(2.2rem, 4.7vw, 3.6rem); font-weight: 900; line-height: 1.08; }
      .agency-subtitle { margin-top: 14px; color: #B7C0D8; }
      .agency-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; margin-top: 48px; align-items: stretch; }
      .agency-card { grid-column: span 3; min-width: 0; display: flex; flex-direction: column; overflow: hidden; border: 1px solid rgba(183,192,216,.2); border-radius: 22px; background: rgba(26,35,64,.9); transition: border-color .3s ease, box-shadow .3s ease; }
      .agency-card:hover, .agency-card:focus-within { border-color: rgba(155,124,255,.7); box-shadow: 0 0 28px rgba(155,124,255,.28); }
      @media (prefers-reduced-motion: reduce) { .agency-card { transition: none; } }
      .agency-card-life { grid-column: span 4; }
      .agency-card-annuities { grid-column: span 2; }
      .agency-card-content { flex: 1; padding: 24px; }
      .agency-card-content h3 { font-size: 1.3rem; font-weight: 900; line-height: 1.2; }
      .agency-card-content > p { margin-top: 8px; color: #B7C0D8; font-size: 14px; line-height: 1.5; }
      .agency-card-action { display: inline-block; margin-top: 18px; color: #C6B8FF; font-weight: 800; font-size: 14px; text-align: left; }
      .agency-card-quote { display: block; width: fit-content; margin-top: 14px; color: #C6B8FF; font-size: 14px; font-weight: 800; }
      .agency-card-action:hover, .agency-card-quote:hover, .agency-facts a:hover, .agency-facts button:hover { color: white; }
      .agency-card-action:focus-visible, .agency-card-quote:focus-visible, .agency-facts summary:focus-visible, .agency-facts a:focus-visible, .agency-facts button:focus-visible { outline: 2px solid #C6B8FF; outline-offset: 3px; }
      .agency-card-photo { position: relative; height: clamp(190px, 18vw, 250px); overflow: hidden; }
      .agency-card-photo img { width: 100%; height: 100%; object-fit: cover; }
      .agency-card-life .agency-card-photo, .agency-card-business .agency-card-photo { height: clamp(230px, 26vw, 340px); }
      .agency-card-life .agency-card-photo img { object-position: center top; }
      .agency-card-business .agency-card-photo img { object-position: center 18%; }
      .agency-facts { margin-top: 16px; color: #B7C0D8; font-size: 13px; line-height: 1.6; }
      .agency-facts summary { cursor: pointer; }
      .agency-facts ul { display: grid; gap: 10px; margin: 12px 0; }
      .agency-facts strong { color: #C6B8FF; }
      .agency-facts a, .agency-facts button { display: block; margin-top: 8px; color: #C6B8FF; text-align: left; }
      .agency-inflation { margin-top: 20px; padding: 16px; border: 1px solid rgba(183,192,216,.2); border-radius: 14px; background: rgba(5,8,22,.75); }
      .agency-inflation label { display: flex; align-items: center; justify-content: space-between; gap: 12px; color: #B7C0D8; font-size: 13px; }
      .agency-inflation strong { color: #C6B8FF; font-size: 1.4rem; }
      .agency-inflation input { width: 100%; margin-top: 12px; accent-color: #9B7CFF; }
      .agency-calculator { margin-top: 24px; }
      @media (max-width: 767px) { .agency-card, .agency-card-life, .agency-card-annuities { grid-column: 1 / -1; } .agency-grid { margin-top: 32px; } }
      .app-showcase { position: relative; overflow: hidden; padding: clamp(5rem, 9vw, 8rem) 1.25rem; border-top: 1px solid rgba(183,192,216,.14); color: #F4F7FB; background: radial-gradient(ellipse at 75% 48%, rgba(155,124,255,.22), transparent 44%), #30204F; }
      .app-showcase-wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: clamp(3rem, 7vw, 7rem); max-width: 1500px; margin: 0 auto; }
      .app-showcase-copy h2 { font-size: clamp(2.4rem, 4.5vw, 3.8rem); font-weight: 900; line-height: 1.06; }
      .app-showcase-intro { max-width: 400px; margin-top: 20px; color: #B7C0D8; font-size: 16px; line-height: 1.7; }
      .app-showcase-link { display: inline-flex; align-items: center; gap: 10px; margin-top: 26px; padding: 11px 18px; border: 1px solid rgba(198,184,255,.4); border-radius: 999px; background: rgba(26,35,64,.75); color: #C6B8FF; font-size: 14px; font-weight: 800; transition: border-color .2s, box-shadow .2s; }
      .app-showcase-link > span:first-child { width: 7px; height: 7px; border-radius: 50%; background: #9B7CFF; box-shadow: 0 0 10px #9B7CFF; }
      .app-showcase-link:hover { border-color: #C6B8FF; box-shadow: 0 0 22px rgba(155,124,255,.3); }
      .app-showcase-features { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 24px; margin-top: 32px; }
      .app-showcase-features a { display: flex; flex-direction: column; gap: 4px; padding-top: 12px; border-top: 1px solid rgba(183,192,216,.25); color: #B7C0D8; font-size: 13px; line-height: 1.45; }
      .app-showcase-features strong { color: #F4F7FB; font-size: 14px; }
      .app-showcase-features strong span { color: #9B7CFF; }
      .app-showcase-features a:hover strong { color: #C6B8FF; }
      .app-showcase a:focus-visible { outline: 2px solid #C6B8FF; outline-offset: 4px; }
      .app-phone-stage { position: relative; display: flex; min-width: 0; flex-direction: column; align-items: center; justify-content: center; perspective: 1000px; }
      .app-phone-stage::before, .app-phone-stage::after { content: ""; position: absolute; left: 50%; pointer-events: none; }
      .app-phone-stage::before { bottom: 24px; z-index: 0; width: min(420px, 100%); height: 120px; border-radius: 50%; background: radial-gradient(ellipse, rgba(5,8,22,.8), rgba(109,94,245,.18) 45%, transparent 72%); filter: blur(16px); transform: translateX(-50%); }
      .app-phone-stage::after { bottom: 38px; z-index: 0; width: min(350px, 88%); height: 48px; border: 1px solid rgba(155,124,255,.55); border-radius: 50%; background: radial-gradient(ellipse at 50% 35%, #262448, #111329 60%, #050816 85%); box-shadow: 0 6px 0 #090b19, 0 9px 16px rgba(5,8,22,.65), 0 0 22px rgba(109,94,245,.35), inset 0 0 14px rgba(155,124,255,.2); transform: translateX(-50%) perspective(400px) rotateX(32deg); }
      .app-phone-interaction { position: relative; z-index: 1; width: 278px; height: 548px; }
      .app-phone-tilt { transform: rotateX(var(--phone-tilt-x, 0deg)) rotateY(var(--phone-tilt-y, 0deg)); transform-style: preserve-3d; transition: transform .2s ease-out; }
      .app-phone { position: relative; width: 278px; height: 548px; padding: 10px; border: 1px solid rgba(155,124,255,.32); border-radius: 42px; background: linear-gradient(110deg, #43445f, #101426 13%, #222641 87%, #4b496a); box-shadow: 12px 20px 36px rgba(0,0,0,.65), 3px 1px 0 #30324e, inset 0 0 0 2px rgba(183,192,216,.08), 0 0 48px rgba(109,94,245,.15); transform-style: preserve-3d; animation: app-phone-float 7s ease-in-out infinite; }
      .app-phone::before, .app-phone::after { content: ""; position: absolute; width: 4px; border-radius: 3px; background: linear-gradient(90deg, #13172a, #51516e, #20243c); }
      .app-phone::before { top: 110px; left: -4px; height: 42px; box-shadow: 0 52px 0 #35374f; }
      .app-phone::after { top: 125px; right: -4px; height: 58px; }
      .app-phone-back { position: absolute; inset: 0; border: 1px solid #45445f; border-radius: 42px; background: linear-gradient(120deg, #33354f, #101326 45%, #383a57); transform: translateZ(-26px); }
      .app-phone-side { position: absolute; top: 36px; bottom: 36px; width: 26px; background: linear-gradient(90deg, #101426, #45465f 45%, #1d2138 75%, #51516a); }
      .app-phone-side-left { left: 0; transform-origin: left center; transform: rotateY(90deg); }
      .app-phone-side-right { right: 0; transform-origin: right center; transform: rotateY(-90deg); }
      .app-phone-edge { position: absolute; left: 36px; right: 36px; height: 26px; background: linear-gradient(#474861, #171b30 55%, #383a53); }
      .app-phone-edge-top { top: 0; transform-origin: center top; transform: rotateX(-90deg); }
      .app-phone-edge-bottom { bottom: 0; transform-origin: center bottom; transform: rotateX(90deg); }
      .app-phone-screen { position: relative; height: 100%; overflow: hidden; padding: 10px 12px 8px; border: 1px solid rgba(155,124,255,.18); border-radius: 33px; background: linear-gradient(160deg, #0b1128, #050816 85%); color: #F4F7FB; box-shadow: inset 0 0 0 2px rgba(0,0,0,.65); transform: translateZ(1px); }
      .app-phone-status { position: relative; display: flex; align-items: center; justify-content: space-between; height: 18px; font-size: 8px; font-weight: 800; }
      .app-phone-notch { position: absolute; left: 50%; top: -3px; width: 64px; height: 15px; border-radius: 20px; background: #02030a; transform: translateX(-50%); }
      .app-phone-notch::after { content: ""; position: absolute; top: 5px; right: 8px; width: 5px; height: 5px; border-radius: 50%; background: #172343; box-shadow: inset 0 0 0 1px #303e63; }
      .app-phone-status-icons { display: flex; align-items: center; gap: 3px; color: #F4F7FB; }
      .app-phone-status-icons svg { width: 12px; height: 9px; }
      .app-phone-battery { position: relative; width: 14px; height: 7px; padding: 1px; border: 1px solid rgba(244,247,251,.8); border-radius: 2px; }
      .app-phone-battery::before { content: ""; display: block; width: 80%; height: 100%; border-radius: 1px; background: #F4F7FB; }
      .app-phone-battery::after { content: ""; position: absolute; top: 1px; right: -3px; width: 2px; height: 3px; border-radius: 0 1px 1px 0; background: rgba(244,247,251,.8); }
      .app-phone-address { margin: 8px 8px 13px; padding: 5px; border: 1px solid rgba(183,192,216,.08); border-radius: 999px; background: #10172e; color: #B7C0D8; text-align: center; font-size: 8px; }
      .app-phone-heading { display: flex; align-items: center; justify-content: space-between; margin: 0 2px 9px; }
      .app-phone-heading strong { font-size: 16px; }
      .app-phone-heading span { color: #9B7CFF; font-size: 8px; font-weight: 800; }
      .app-phone-tile { min-width: 0; padding: 10px; border: 1px solid rgba(183,192,216,.08); border-radius: 13px; background: linear-gradient(145deg, #151d39, #0d142b); }
      .app-phone-tile > span { display: block; color: #B7C0D8; font-size: 8px; line-height: 1.3; }
      .app-phone-coverage > strong { display: block; margin-top: 3px; font-size: 25px; line-height: 1.2; }
      .app-phone-bars { display: flex; gap: 3px; height: 7px; margin-top: 8px; }
      .app-phone-bars i { flex: 5; border-radius: 9px; background: #7564f9; }
      .app-phone-bars i:nth-child(2) { flex: 2; background: #9B7CFF; }
      .app-phone-bars i:nth-child(3) { flex: 1.5; background: #C6B8FF; }
      .app-phone-bar-labels { display: flex; justify-content: space-between; margin-top: 4px; color: #B7C0D8; font-size: 7px; }
      .app-phone-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 7px; }
      .app-phone-tiles .app-phone-tile { min-height: 116px; }
      .app-phone-ring { display: grid; width: 65px; height: 65px; place-items: center; margin: 10px auto 0; border-radius: 50%; background: radial-gradient(closest-side, #111a36 78%, transparent 80%), conic-gradient(#B5A5FF 57%, #34405e 0); }
      .app-phone-ring strong { font-size: 13px; }
      .app-phone-inflation strong { display: block; margin-top: 8px; font-size: 19px; line-height: 1; }
      .app-phone-inflation svg { width: 100%; height: 44px; margin-top: 6px; }
      .app-phone-digital { margin-top: 7px; }
      .app-phone-digital > div { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 5px; }
      .app-phone-digital strong { white-space: nowrap; font-size: 11px; }
      .app-phone-digital svg { width: 75px; height: 24px; }
      .app-phone-button { margin-top: 9px; padding: 9px; border-radius: 999px; background: linear-gradient(90deg, #6D5EF5, #9B7CFF); color: white; text-align: center; font-size: 10px; font-weight: 800; }
      .app-phone-nav { display: flex; justify-content: space-between; margin: 14px 3px 0; color: #B7C0D8; font-size: 7px; }
      .app-phone-home { width: 52px; height: 3px; margin: 10px auto 0; border-radius: 4px; background: rgba(244,247,251,.55); }
      .app-phone-caption { position: relative; z-index: 1; max-width: 320px; margin-top: 30px; color: #B7C0D8; text-align: center; font-size: 12px; line-height: 1.5; }
      @keyframes app-phone-float { 0%, 100% { transform: rotateY(-24deg) rotateX(6deg) rotateZ(-4deg) translateY(0); } 50% { transform: rotateY(-16deg) rotateX(3deg) rotateZ(-2deg) translateY(-12px); } }
      @media (max-width: 767px) { .app-showcase-wrap { grid-template-columns: 1fr; gap: 56px; } .app-phone-stage { padding: 0 10px; } }
      @media (prefers-reduced-motion: reduce) { .app-phone-tilt { transform: none; transition: none; } .app-phone { animation: none; transform: rotateY(-20deg) rotateZ(-3deg); } .app-showcase-link { transition: none; } }
      .quote-section { position: relative; overflow: hidden; padding: clamp(4rem, 8vw, 7rem) 1.25rem; border-top: 1px solid rgba(183,192,216,.14); color: #F4F7FB; background: radial-gradient(ellipse at 75% 45%, rgba(155,124,255,.22), transparent 60%), #30204F; }
      .quote-wrap { position: relative; max-width: 1500px; margin: 0 auto; }
      .quote-heading-row { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; }
      .quote-topic { color: #C6B8FF; font-size: 12px; font-weight: 800; letter-spacing: .2em; text-transform: uppercase; }
      .quote-heading-row h2 { font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 900; line-height: 1.1; }
      .quote-pause { padding: 10px 16px; border: 1px solid rgba(198,184,255,.4); border-radius: 999px; color: #C6B8FF; font-size: 13px; font-weight: 700; }
      .quote-viewport { margin-top: 36px; overflow: hidden; }
      .quote-viewport.is-paused { overflow-x: auto; }
      .quote-track { display: flex; width: max-content; animation: quote-scroll 22s linear infinite; }
      .quote-viewport.is-paused .quote-track { animation-play-state: paused; }
      @media (hover: hover) { .quote-viewport:hover .quote-track { animation-play-state: paused; } }
      .quote-group { display: flex; gap: 20px; padding-right: 20px; }
      .quote-card { display: flex; flex-direction: column; width: min(80vw, 360px); min-height: 250px; padding: 28px; border: 1px solid rgba(183,192,216,.2); border-radius: 20px; background: linear-gradient(125deg, rgba(26,35,64,.94), rgba(17,12,43,.92)); }
      .quote-card blockquote { flex: 1; margin: 18px 0 24px; font-size: clamp(1.1rem, 1.6vw, 1.35rem); font-weight: 800; line-height: 1.45; }
      .quote-author { font-weight: 800; }
      .quote-citation { margin-top: 8px; color: #B7C0D8; font-size: 12px; }
      .quote-sources { margin-top: 20px; color: #B7C0D8; font-size: 13px; }
      .quote-sources summary { width: fit-content; cursor: pointer; color: #C6B8FF; }
      .quote-sources ul { display: grid; gap: 8px; margin-top: 12px; }
      .quote-sources a { text-decoration: underline; text-underline-offset: 3px; }
      .quote-pause:hover { border-color: #C6B8FF; background: rgba(109,94,245,.25); }
      .quote-section button:focus-visible, .quote-viewport:focus-visible, .quote-sources summary:focus-visible, .quote-sources a:focus-visible { outline: 2px solid #C6B8FF; outline-offset: 4px; }
      @keyframes quote-scroll { to { transform: translateX(-50%); } }
      .fourcs-sky { position: relative; border-top: 1px solid rgba(183,192,216,.14); background: #050816; }
      .fourcs-sky-bg { position: absolute; inset: 0; pointer-events: none; }
      .fourcs-sky-bg > .calo-fin, .fourcs-sky-bg > .calo-fin > section, .fourcs-sky-bg .calo-fin > section[style] { height: 100% !important; min-height: 0 !important; }
      .fourcs-sky > #four-cs { position: relative; background: transparent; }
      .agency-intro {
        position: relative;
        isolation: isolate;
        border-top: 1px solid rgba(183,192,216,.14);
        background-color: #15021a;
      }
      .agency-intro::before,
      .agency-intro::after {
        content: "";
        position: absolute;
        left: 0;
        width: 100%;
        pointer-events: none;
        z-index: -1;
      }
      .agency-intro::before {
        top: 0;
        aspect-ratio: 2561 / 1440;
        max-height: 100%;
        background: var(--agency-bg-image) center top / 100% auto no-repeat;
        -webkit-mask-image: linear-gradient(to bottom, #000 62%, transparent 100%);
        mask-image: linear-gradient(to bottom, #000 62%, transparent 100%);
      }
      .agency-intro::after {
        top: 0;
        height: 100%;
        background: linear-gradient(180deg, rgba(5,8,22,.46), rgba(5,8,22,.72)), linear-gradient(110deg, rgba(109,94,245,.18), rgba(23,10,50,.22) 48%, rgba(109,94,245,.12));
      }
      .calo-after-chart {
        --cac-navy: #050816;
        --cac-purple: #9B7CFF;
        --cac-indigo: #6D5EF5;
        --cac-slate: #1A2340;
        --cac-white: #F4F7FB;
        --cac-mist: #B7C0D8;
        --cac-aurora: #C6B8FF;
        color: var(--cac-white);
        line-height: 1.7;
      }
      .calo-after-chart-section {
        position: relative;
        overflow: hidden;
        padding: clamp(4rem, 9vw, 7rem) 1.25rem;
      }
      .calo-after-chart-wrap {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 1120px;
        margin: 0 auto;
      }
      .calo-after-chart h2 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(2.4rem, 5vw, 3.8rem);
        font-weight: 700;
        line-height: 1.05;
      }
      .calo-after-chart h3,
      .calo-after-chart p {
        margin-top: 0;
      }
      .calo-after-chart-solutions {
        text-align: center;
        background:
          radial-gradient(1px 1px at 8% 22%,rgba(244,247,251,.7),transparent),
          radial-gradient(1px 1px at 22% 68%,rgba(244,247,251,.5),transparent),
          radial-gradient(1.5px 1.5px at 35% 12%,rgba(198,184,255,.7),transparent),
          radial-gradient(1px 1px at 48% 82%,rgba(244,247,251,.5),transparent),
          radial-gradient(1px 1px at 61% 30%,rgba(244,247,251,.6),transparent),
          radial-gradient(1.5px 1.5px at 74% 74%,rgba(198,184,255,.6),transparent),
          radial-gradient(1px 1px at 86% 16%,rgba(244,247,251,.6),transparent),
          radial-gradient(1px 1px at 93% 58%,rgba(244,247,251,.5),transparent),
          radial-gradient(60% 45% at 50% 0%,rgba(109,94,245,.25),transparent),
          var(--cac-navy);
      }
      .calo-after-chart-solutions h2,
      .calo-after-chart-contact h2 span {
        color: var(--cac-aurora);
        text-shadow: 0 0 22px rgba(155,124,255,.35);
      }
      .calo-after-chart-subtitle {
        max-width: 44ch;
        margin: 1.1rem auto 0;
        color: var(--cac-mist);
        font-size: 1.1rem;
      }
      .calo-after-chart-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.5rem;
        margin-top: 3.25rem;
      }
      .calo-after-chart-card,
      .calo-after-chart-work-card {
        border: 1px solid rgba(183,192,216,.2);
        border-radius: 16px;
        background: rgba(26,35,64,.55);
        box-shadow: inset 0 1px 0 rgba(198,184,255,.14);
        backdrop-filter: blur(14px);
      }
      .calo-after-chart-card {
        padding: 2.4rem 1.25rem;
        color: inherit;
        transition: transform .2s, border-color .2s, box-shadow .2s;
      }
      .calo-after-chart-card:hover,
      .calo-after-chart-card.is-expanded {
        transform: translateY(-3px);
        border-color: rgba(198,184,255,.6);
        box-shadow: 0 0 30px rgba(155,124,255,.18);
      }
      .calo-after-chart-card-trigger {
        width: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        cursor: pointer;
        text-align: center;
      }
      .calo-after-chart-card-trigger:focus-visible {
        outline: 2px solid var(--cac-aurora);
        outline-offset: 4px;
      }
      .calo-after-chart-card h3 {
        margin-bottom: .4rem;
        font-size: 1.05rem;
        font-weight: 600;
      }
      .calo-after-chart-card p {
        margin-bottom: 0;
        color: var(--cac-mist);
        font-size: .92rem;
        line-height: 1.5;
      }
      .calo-after-chart-card-details {
        max-height: 0;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
        transition: max-height .28s ease, margin-top .28s ease, padding-top .28s ease, opacity .2s ease;
      }
      .calo-after-chart-card-details.is-visible {
        max-height: 260px;
        margin-top: 1.1rem;
        padding-top: 1rem;
        border-top: 1px solid rgba(183,192,216,.2);
        opacity: 1;
        pointer-events: auto;
      }
      .calo-after-chart-card-details p {
        font-size: .86rem;
      }
      .calo-after-chart-band {
        border-top: 1px solid rgba(183,192,216,.16);
        background: radial-gradient(50% 70% at 85% 8%,rgba(155,124,255,.24),transparent),linear-gradient(120deg,#050816 0%,#15123C 55%,#2A1F6B 100%);
      }
      .calo-after-chart-two {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: center;
        gap: clamp(2rem, 5vw, 4rem);
      }
      .calo-after-chart-pill {
        display: inline-block;
        margin-bottom: 1.4rem;
        padding: .4rem .9rem;
        border: 1px solid rgba(198,184,255,.4);
        border-radius: 999px;
        background: rgba(155,124,255,.12);
        color: var(--cac-aurora);
        font-size: .75rem;
        font-weight: 700;
        letter-spacing: .1em;
        text-transform: uppercase;
      }
      .calo-after-chart-band h2 { margin-bottom: 1.1rem; }
      .calo-after-chart-lede { margin-bottom: .9rem; font-size: 1.2rem; font-weight: 600; }
      .calo-after-chart-body { max-width: 50ch; margin-bottom: 0; color: var(--cac-mist); }
      .calo-after-chart-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.75rem; }
      .calo-after-chart-button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: .55rem;
        overflow: hidden;
        padding: .9rem 1.5rem;
        border: 1.5px solid var(--cac-purple);
        border-radius: 10px;
        background: var(--cac-purple);
        color: var(--cac-navy);
        font: inherit;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        transition: background .2s, box-shadow .2s, border-color .2s;
      }
      .calo-after-chart-button:hover {
        border-color: var(--cac-aurora);
        background: var(--cac-aurora);
        box-shadow: 0 0 26px rgba(155,124,255,.45);
      }
      .calo-after-chart-button-ghost {
        border-color: rgba(183,192,216,.5);
        background: transparent;
        color: var(--cac-white);
      }
      .calo-after-chart-button-ghost:hover { border-color: var(--cac-aurora); background: rgba(198,184,255,.1); box-shadow: none; }
      .calo-after-chart-work-card { padding: 1.75rem; }
      .calo-after-chart-work-card > h3 {
        margin-bottom: 1.25rem;
        text-align: center;
        font-size: 1.15rem;
      }
      .calo-after-chart-comparison { display: grid; grid-template-columns: 1fr 1fr; gap: .9rem; }
      .calo-after-chart-panel {
        padding: 1rem;
        border: 1px solid rgba(183,192,216,.14);
        border-radius: 12px;
        background: rgba(5,8,22,.5);
      }
      .calo-after-chart-panel strong { display: block; margin-bottom: .9rem; font-size: .85rem; font-weight: 600; }
      .calo-after-chart-bars { display: flex; height: 130px; align-items: flex-end; gap: .5rem; }
      .calo-after-chart-bar-column { display: flex; height: 100%; flex: 1; flex-direction: column; justify-content: flex-end; }
      .calo-after-chart-bar { position: relative; width: 100%; border-radius: 5px 5px 0 0; }
      .calo-after-chart-bitcoin { height: 100%; background: var(--cac-purple); }
      .calo-after-chart-bitcoin span {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 62%;
        border: 2px dashed var(--cac-purple);
        border-bottom: 0;
        border-radius: 5px 5px 0 0;
      }
      .calo-after-chart-loan { height: 66%; background: rgba(183,192,216,.5); }
      .calo-after-chart-covered { background: var(--cac-aurora); }
      .calo-after-chart-policy { height: 66%; background: var(--cac-indigo); }
      .calo-after-chart-bar-column > span { margin-top: .4rem; color: var(--cac-mist); text-align: center; font-size: .75rem; }
      .calo-after-chart-panel p { margin: .9rem 0 0; color: var(--cac-white); font-size: .85rem; line-height: 1.5; }
      .calo-after-chart-fine { margin: 1rem 0 0; color: var(--cac-mist); text-align: center; font-size: .8rem; font-weight: 300; }
      .calo-after-chart-contact {
        border-top: 1px solid rgba(183,192,216,.16);
        background: linear-gradient(90deg,#050816 50%,#10172E 50%);
      }
      .calo-after-chart-contact-layout {
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) minmax(280px, .9fr);
        align-items: center;
        gap: clamp(2rem, 5vw, 4rem);
      }
      .calo-after-chart-contact h2 { margin-bottom: 1.25rem; }
      .calo-after-chart-contact-copy { max-width: 760px; }
      .calo-after-chart-reason { margin-top: 1.6rem; }
      .calo-after-chart-reason h3 { margin-bottom: .2rem; font-size: 1.05rem; }
      .calo-after-chart-reason p { margin: 0; color: var(--cac-mist); font-size: .95rem; line-height: 1.55; }
      .calo-after-chart-four-cs {
        width: 100%;
        min-width: 0;
      }
      .calo-after-chart-four-cs > h3 { margin: 0; text-align: center; font-size: 1.4rem; }
      .calo-after-chart-four-cs-intro { margin: .35rem 0 1rem; color: var(--cac-mist); text-align: center; font-size: .9rem; }
      .calo-after-chart-pie-wrap {
        position: relative;
        width: 100%;
        max-width: 460px;
        aspect-ratio: 1;
        margin: 0 auto;
      }
      .calo-after-chart-four-cs-image {
        width: 100%;
        height: auto;
        filter: grayscale(1);
      }
      .calo-after-chart-hotspots { position: absolute; inset: 0; }
      .calo-after-chart-hotspot {
        position: absolute;
        z-index: 1;
        inset: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        transition: filter .2s ease;
      }
      .calo-after-chart-hotspot::before {
        position: absolute;
        inset: 0;
        background: rgba(155,124,255,.72);
        content: "";
        opacity: 0;
        transition: opacity .16s ease;
      }
      .calo-after-chart-hotspot:hover,
      .calo-after-chart-hotspot:focus-visible { z-index: 2; }
      .calo-after-chart-hotspot:hover::before,
      .calo-after-chart-hotspot:focus-visible::before { opacity: .9; }
      .calo-after-chart-hotspot:focus-visible { outline: 2px solid var(--cac-white); outline-offset: 2px; }
      .calo-after-chart-hotspot-cash-alternatives {
        clip-path: polygon(7% 51%, 42% 51%, 47% 47%, 51% 52%, 55% 48%, 55% 97%, 48% 96%, 40% 94%, 32% 91%, 24% 87%, 17% 81%, 11% 74%, 6% 65%, 4% 57%);
      }
      .calo-after-chart-hotspot-commodities {
        clip-path: polygon(51% 3%, 43% 4%, 35% 7%, 27% 11%, 20% 17%, 14% 23%, 9% 31%, 5% 39%, 3% 47%, 45% 48%, 48% 46%, 43% 42%, 49% 36%, 49% 3%);
      }
      .calo-after-chart-hotspot-crypto {
        clip-path: polygon(52% 3%, 60% 4%, 68% 7%, 76% 11%, 83% 17%, 89% 23%, 94% 31%, 97% 39%, 99% 47%, 84% 48%, 79% 54%, 73% 48%, 55% 48%, 55% 46%, 61% 42%, 55% 36%, 55% 3%);
      }
      .calo-after-chart-hotspot-companies {
        clip-path: polygon(55% 52%, 69% 52%, 74% 58%, 79% 52%, 97% 52%, 96% 61%, 93% 70%, 89% 78%, 83% 85%, 76% 91%, 68% 95%, 59% 97%, 56% 96%, 56% 60%, 52% 55%);
      }
      .calo-after-chart-four-cs-detail {
        max-width: 460px;
        margin: 1rem auto 0;
        padding: 1.2rem 1.35rem;
        border: 1px solid rgba(183,192,216,.2);
        border-radius: 12px;
        background: rgba(26,35,64,.72);
        box-shadow: inset 0 1px 0 rgba(198,184,255,.12);
        transition: border-color .2s ease, box-shadow .2s ease;
      }
      .calo-after-chart-four-cs-detail h4 { margin: 0; color: var(--cac-aurora); font-size: 1.05rem; }
      .calo-after-chart-four-cs-detail p { margin: .4rem 0 0; color: var(--cac-mist); font-size: .86rem; line-height: 1.5; }
      .calo-after-chart-four-cs-detail ul { display: flex; flex-wrap: wrap; gap: .4rem; margin: .8rem 0; padding: 0; list-style: none; }
      .calo-after-chart-four-cs-detail li { padding: .24rem .55rem; border: 1px solid rgba(198,184,255,.2); border-radius: 999px; color: var(--cac-white); font-size: .72rem; line-height: 1.4; }
      .calo-after-chart-four-cs-detail a { color: var(--cac-aurora); font-size: .82rem; font-weight: 600; text-underline-offset: 3px; }
      .calo-after-chart-quote {
        max-width: 30em;
        margin: 2.25rem 0 0;
        padding-left: 1.25rem;
        border-left: 2px solid var(--cac-purple);
        color: var(--cac-aurora);
        font-family: Georgia, "Times New Roman", serif;
        font-size: 1.55rem;
        font-style: italic;
        font-weight: 500;
        line-height: 1.3;
      }
      .calo-after-chart-sky {
        position: absolute;
        z-index: 0;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        background: linear-gradient(118deg,transparent 34%,rgba(109,94,245,.09) 46%,rgba(198,184,255,.06) 52%,transparent 66%);
      }
      .calo-after-chart-sky::before,
      .calo-after-chart-sky::after {
        position: absolute;
        inset: 0;
        background-repeat: no-repeat;
        content: "";
      }
      .calo-after-chart-sky::before {
        background-image: radial-gradient(2px 2px at 61% 60%,rgba(198,184,255,.9),transparent),radial-gradient(1px 1px at 67% 63%,rgba(244,247,251,.95),transparent),radial-gradient(1px 1px at 59% 41%,rgba(244,247,251,.95),transparent),radial-gradient(1px 1px at 70% 91%,rgba(244,247,251,.95),transparent),radial-gradient(1px 1px at 52% 60%,rgba(198,184,255,.9),transparent),radial-gradient(1px 1px at 3% 70%,rgba(198,184,255,.9),transparent),radial-gradient(1px 1px at 6% 27%,rgba(244,247,251,.95),transparent),radial-gradient(1px 1px at 5% 62%,rgba(198,184,255,.9),transparent),radial-gradient(1.5px 1.5px at 77% 28%,rgba(244,247,251,.95),transparent),radial-gradient(1px 1px at 39% 66%,rgba(198,184,255,.9),transparent),radial-gradient(1px 1px at 12% 61%,rgba(198,184,255,.9),transparent),radial-gradient(1.5px 1.5px at 72% 13%,rgba(244,247,251,.95),transparent);
        animation: caloAfterChartTwinkle 6s ease-in-out infinite alternate;
      }
      .calo-after-chart-sky::after {
        background-image: radial-gradient(1px 1px at 28% 9%,rgba(244,247,251,.95),transparent),radial-gradient(2px 2px at 92% 53%,rgba(198,184,255,.9),transparent),radial-gradient(2px 2px at 74% 83%,rgba(244,247,251,.95),transparent),radial-gradient(1.5px 1.5px at 36% 46%,rgba(155,124,255,.85),transparent),radial-gradient(1px 1px at 44% 4%,rgba(198,184,255,.9),transparent),radial-gradient(2px 2px at 19% 34%,rgba(244,247,251,.95),transparent),radial-gradient(1px 1px at 9% 62%,rgba(244,247,251,.95),transparent),radial-gradient(2px 2px at 89% 74%,rgba(244,247,251,.95),transparent);
        animation: caloAfterChartTwinkle 9s ease-in-out -3s infinite alternate;
      }
      .calo-after-chart-sky > i {
        position: absolute;
        top: 7%;
        left: 64%;
        width: var(--cac-star-length, 180px);
        height: 1.5px;
        border-radius: 2px;
        background: linear-gradient(90deg,#fff 0%,rgba(198,184,255,.6) 30%,rgba(155,124,255,0) 100%);
        filter: drop-shadow(0 0 5px rgba(198,184,255,.85));
        opacity: 0;
        transform: rotate(-35deg);
        animation: caloAfterChartShoot var(--cac-star-duration, 12s) linear var(--cac-star-delay, 0s) infinite;
      }
      .calo-after-chart-sky > i:nth-child(2) { top: 24%; left: 93%; --cac-star-length: 120px; --cac-star-duration: 14s; --cac-star-delay: 5.5s; }
      .calo-after-chart-sky > i:nth-child(3) { top: 3%; left: 36%; --cac-star-length: 210px; --cac-star-duration: 19s; --cac-star-delay: 10s; }
      @keyframes caloAfterChartTwinkle { from { opacity: .25; } to { opacity: 1; } }
      @keyframes caloAfterChartShoot {
        0% { opacity: 0; transform: rotate(-35deg) translateX(0); }
        2%, 10% { opacity: 1; }
        13%, 100% { opacity: 0; transform: rotate(-35deg) translateX(-860px); }
      }
      @media (max-width: 860px) {
        .calo-after-chart-two { grid-template-columns: 1fr; }
        .calo-after-chart-contact { background: var(--cac-navy); }
        .calo-after-chart-contact-layout { grid-template-columns: 1fr; }
        .calo-after-chart-contact-copy { max-width: 700px; }
        .calo-after-chart-four-cs { max-width: 700px; justify-self: center; }
      }
      @media (max-width: 520px) {
        .calo-after-chart-grid,
        .calo-after-chart-comparison { grid-template-columns: 1fr; }
        .calo-after-chart-sky > i:nth-child(3) { display: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        .calo-after-chart-card { transition: none; }
        .calo-after-chart-hotspot,
        .calo-after-chart-hotspot::before,
        .calo-after-chart-four-cs-detail { transition: none; }
        .calo-after-chart-sky > i { display: none; }
        .calo-after-chart-sky::before,
        .calo-after-chart-sky::after { animation: none; opacity: .8; }
      }
      .cc-slow-fade {
        animation: ccSlowFade 1.35s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes ccSlowFade {
        from {
          opacity: 0;
          transform: translateY(14px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .cc-slow-fade {
          animation: none;
        }
      }
      img, svg, video, canvas { display: block; max-width: 100%; height: auto; }
      a, button, input, textarea, select { max-width: 100%; }
      chat-widget {
        --chat-widget-bubble-color: linear-gradient(135deg, #6D5EF5 0%, #9B7CFF 42%, #C6B8FF 100%) !important;
        --chat-widget-button-color: linear-gradient(135deg, #6D5EF5 0%, #9B7CFF 42%, #C6B8FF 100%) !important;
      }
      .social-icon { width: clamp(2.9rem, 15vw, 5rem); }
      @media (max-width: 480px) {
        .social-icon { width: clamp(2.6rem, 16vw, 3.6rem); }
      }
      .schedule-call-radiant {
        background: #6D5EF5;
      }
      .schedule-call-radiant:hover {
        background: #7B6DF7;
      }
      .schedule-call-radiant:focus-visible {
        outline: 2px solid #C6B8FF;
        outline-offset: 2px;
      }
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      @keyframes cardAuroraDrift {
        0% { transform: translate3d(-4px, -2px, 0) scale(1); opacity: 0.24; }
        50% { transform: translate3d(7px, 4px, 0) scale(1.03); opacity: 0.34; }
        100% { transform: translate3d(-4px, -2px, 0) scale(1); opacity: 0.24; }
        100% { transform: translateX(-55%); }
      @keyframes serviceIconFloat {
        0% { transform: translate3d(0, 12px, 0) scale(0.96) rotate(-1deg); opacity: 0; }
        15% { opacity: 0.1; }
        50% { transform: translate3d(6px, -4px, 0) scale(1.03) rotate(1deg); opacity: 0.16; }
        85% { opacity: 0.08; }
        100% { transform: translate3d(-2px, -14px, 0) scale(0.98) rotate(0deg); opacity: 0; }
      }
      .service-card-aurora {
      .cloud-layer {
          radial-gradient(circle at 18% 18%, rgba(155,124,255,0.2) 0 18%, transparent 38%),
          radial-gradient(circle at 82% 72%, rgba(109, 94, 245,0.16) 0 16%, transparent 34%),
          linear-gradient(135deg, rgba(155, 124, 255,0.1) 0%, rgba(109, 94, 245,0.04) 34%, transparent 64%);
          radial-gradient(circle at 15% 60%, rgba(255,255,255,.42) 0 55px, transparent 56px),
        animation: cardAuroraDrift 18s ease-in-out infinite;
        0% { transform: translate3d(0, 0, 0); opacity: 0.18; }
        50% { transform: translate3d(-10px, 6px, 0); opacity: 0.28; }
        100% { transform: translate3d(0, 0, 0); opacity: 0.18; }
      }
        box-shadow: 0 0 0 1px rgba(192,132,252,0.12), 0 0 22px rgba(109, 94, 245,0.12);
        0% { transform: translateX(-9px); opacity: 0.12; }
        50% { transform: translateX(9px); opacity: 0.2; }
        100% { transform: translateX(-9px); opacity: 0.12; }
      }
      .service-card-nebula {
        background:
          radial-gradient(circle at 18% 18%, rgba(155,124,255,0.24) 0 22%, transparent 46%),
          radial-gradient(circle at 84% 76%, rgba(109,94,245,0.2) 0 18%, transparent 44%);
        mix-blend-mode: screen;
        animation: cardNebulaDrift 18s ease-in-out infinite;
      }
      .service-card-dust {
        background:
          radial-gradient(circle at 16% 64%, rgba(198,184,255,0.32) 0 1px, transparent 2px),
          radial-gradient(circle at 38% 22%, rgba(183,192,216,0.26) 0 1px, transparent 2px),
          radial-gradient(circle at 64% 58%, rgba(198,184,255,0.26) 0 1px, transparent 2px),
          radial-gradient(circle at 82% 30%, rgba(183,192,216,0.24) 0 1px, transparent 2px),
          radial-gradient(circle at 74% 82%, rgba(198,184,255,0.24) 0 1px, transparent 2px);
        background-size: 100% 100%;
        animation: cardDustDrift 16s ease-in-out infinite;
      }
      .service-card-shimmer {
        background:
          radial-gradient(circle at 50% 50%, rgba(198,184,255,0.05), transparent 40%),
          linear-gradient(122deg, transparent 0%, transparent 46%, rgba(155, 124, 255,0.09) 50%, transparent 54%, transparent 100%);
        animation: cardGridShimmer 20s ease-in-out infinite;
      }
      @keyframes serviceIconFloat {
        0% { transform: translate3d(0, 12px, 0) scale(0.94) rotate(-1deg); opacity: 0.03; }
        15% { opacity: 0.04; }
        50% { transform: translate3d(6px, -4px, 0) scale(0.98) rotate(1deg); opacity: 0.08; }
        85% { opacity: 0.05; }
        100% { transform: translate3d(-2px, -14px, 0) scale(0.95) rotate(0deg); opacity: 0.03; }
      }
      @keyframes shootingStarHorizontal {
        0% { left: -200px; opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { left: 1200px; opacity: 0; }
      }
      @keyframes shootingStarDiagonal {
        0% { left: -200px; opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { left: 1200px; opacity: 0; }
      }
      @keyframes diagonalShootingStarAnimation {
        0% {
          transform: translate(0, 0) rotate(var(--angle)) scaleX(var(--scale));
          opacity: 0;
          box-shadow: 0 0 20px 8px rgba(255, 255, 255, 0.9), 0 0 40px 16px rgba(109, 94, 245, 0.6);
        }
        10% {
          opacity: 1;
        }
        90% {
          opacity: 1;
        }
        100% {
          transform: translate(1500px, 1500px) rotate(var(--angle)) scaleX(var(--scale));
          opacity: 0;
          box-shadow: 0 0 20px 8px rgba(255, 255, 255, 0.4), 0 0 40px 16px rgba(109, 94, 245, 0.2);
        }
      }
      .shooting-star {
        animation: shootingStarHorizontal 3s linear infinite;
      }
      .shooting-star-diagonal {
        animation: shootingStarDiagonal 3.5s linear infinite;
      }
      .diagonal-shooting-star {
        animation: diagonalShootingStarAnimation 4s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
      }
      .constellation-stars {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        z-index: 20;
      }

      .star-line {
        position: absolute;
        width: 260px;
        height: 1px;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(198, 184, 255, 0.9),
          rgba(198, 184, 255, 0.8),
          transparent
        );
        box-shadow:
          0 0 8px rgba(198, 184, 255, 0.9),
          0 0 18px rgba(155, 124, 255, 0.55);
        opacity: 0;
        transform: rotate(var(--angle, 25deg));
        animation: constellationDrift 9s linear infinite;
      }

      .star-line::before,
      .star-line::after {
        content: "";
        position: absolute;
        top: 50%;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: white;
        transform: translateY(-50%);
        box-shadow:
          0 0 10px white,
          0 0 22px rgba(198, 184, 255, 0.9),
          0 0 34px rgba(155, 124, 255, 0.7);
      }

      .star-line::before {
        left: 0;
      }

      .star-line::after {
        right: 0;
      }

      .star-line:nth-child(1) {
        top: 28%;
        left: -18%;
        animation-delay: 0s;
        animation-duration: 11s;
      }

      .star-line:nth-child(2) {
        top: 48%;
        left: -25%;
        animation-delay: 2s;
        animation-duration: 13s;
        --angle: 18deg;
      }

      .star-line:nth-child(3) {
        top: 66%;
        left: -20%;
        animation-delay: 4s;
        animation-duration: 12s;
        --angle: -12deg;
      }

      .star-line:nth-child(4) {
        top: 36%;
        left: 110%;
        animation-delay: 3s;
        animation-duration: 14s;
        --angle: 205deg;
      }

      .star-line:nth-child(5) {
        top: 76%;
        left: 105%;
        animation-delay: 6s;
        animation-duration: 12s;
        --angle: 190deg;
      }

      @keyframes constellationDrift {
        0% {
          opacity: 0;
          transform: translateX(0) translateY(0) rotate(var(--angle, 25deg));
        }

        12% {
          opacity: 1;
        }

        65% {
          opacity: 1;
        }

        100% {
          opacity: 0;
          transform: translateX(135vw) translateY(120px) rotate(var(--angle, 25deg));
        }
      }

      .why-reveal,
      .why-reveal-row {
        opacity: 0;
        transition-property: opacity, transform;
        transition-duration: 0.6s;
        transition-timing-function: ease-out;
      }

      .why-text-fade {
        opacity: 0;
        transition: opacity 0.6s ease-out;
      }

      .why-text-fade.is-visible {
        opacity: 1;
      }

      .why-reveal {
        transform: translateY(30px);
      }

      .why-reveal-row {
        transform: translateY(20px);
      }

      .why-reveal.is-visible,
      .why-reveal-row.is-visible {
        opacity: 1;
        transform: translateY(0);
      }

      .why-principle-label {
        display: inline-block;
        position: relative;
        transition: padding-left 0.24s ease;
      }

      .why-principle-label::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -2px;
        width: 0;
        height: 1px;
        background: #9B7CFF;
        transition: width 0.24s ease;
      }

      .why-principle-row:hover .why-principle-label {
        padding-left: 6px;
      }

      .why-principle-row:hover .why-principle-label::after {
        width: 100%;
      }

      @media (prefers-reduced-motion: reduce) {
        .why-reveal,
        .why-reveal-row,
        .why-text-fade,
        .why-principle-label,
        .why-principle-label::after {
          transition: none !important;
          animation: none !important;
        }

        .why-reveal,
        .why-reveal-row,
        .why-text-fade {
          opacity: 1 !important;
          transform: none !important;
        }
      }

      /* security-css: prevent image saving and dragging */
      img {
        user-select: none;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        pointer-events: none;
        -webkit-user-drag: none;
        -webkit-touch-callout: none;
      }
      img.interactive {
        pointer-events: auto;
      }
      body {
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
      }
      /* service-card-icon styles removed to hide decorative glyphs */
    `}</style>
  );
}

export default function App() {
  const { coins, live } = useMarketData();
  const [currentPage, setCurrentPage] = useState(getPageFromLocation());
  const [renderedPage, setRenderedPage] = useState(getPageFromLocation());
  const [infoPath, setInfoPath] = useState(normalizePath(window.location.pathname));
  const [transitionPhase, setTransitionPhase] = useState("idle");
  const [pendingPage, setPendingPage] = useState(null);
  const transitionTimerRef = useRef(null);
  const [ageConfirmed, setAgeConfirmed] = useState(() => hasCookieValue(AGE_CONFIRMATION_COOKIE, "confirmed"));
  const [cookiesAccepted, setCookiesAccepted] = useState(() => hasCookieValue(COOKIE_CONSENT_COOKIE, "accepted"));
  const [cookieBannerDismissed, setCookieBannerDismissed] = useState(
    () => hasCookieValue(AGE_CONFIRMATION_COOKIE, "confirmed") && hasCookieValue(COOKIE_CONSENT_COOKIE, "accepted")
  );
  const [cookiePreferenceError, setCookiePreferenceError] = useState("");

  useEffect(() => {
    if (normalizePath(window.location.pathname) === "/contact") {
      window.location.replace(CONTACT_FORM_URL);
    }
  }, []);

  useEffect(() => {
    if (ageConfirmed && cookieBannerDismissed) return undefined;
    const { body, documentElement: html } = document;
    const previous = [body.style.overflow, html.style.overflow];
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    return () => {
      body.style.overflow = previous[0];
      html.style.overflow = previous[1];
    };
  }, [ageConfirmed, cookieBannerDismissed]);

  useEffect(() => {
    const path = renderedPage === "Info" ? infoPath : renderedPage === "Contact" ? "/contact" : renderedPage === "Legal" ? "/legal" : renderedPage === "FAQs" ? "/faqs" : "/";
    const meta = getRouteMeta(path);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [renderedPage, infoPath]);

  const TRANSITION_OUT_MS = 160;
  const TRANSITION_IN_MS = 280;

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const startPageTransition = useCallback(
    (nextPage) => {
      if (nextPage === renderedPage) {
        setCurrentPage(nextPage);
        return;
      }

      clearTransitionTimer();
      setCurrentPage(nextPage);
      setPendingPage(nextPage);
      setTransitionPhase("out");
    },
    [clearTransitionTimer, renderedPage]
  );

  useEffect(() => {
    function handleLocationChange() {
      const path = normalizePath(window.location.pathname);
      if (path === "/contact") {
        window.location.replace(CONTACT_FORM_URL);
        return;
      }
      setInfoPath(path);
      startPageTransition(getPageFromLocation());
      if (path === "/" && savedHomeScroll !== null) {
        const y = savedHomeScroll;
        savedHomeScroll = null;
        restoreHomeScroll(y);
      }
    }

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, [startPageTransition]);

  useEffect(() => {
    if (transitionPhase === "out" && pendingPage) {
      clearTransitionTimer();
      transitionTimerRef.current = setTimeout(() => {
        setRenderedPage(pendingPage);
        setTransitionPhase("in");
      }, TRANSITION_OUT_MS);
      return;
    }

    if (transitionPhase === "in") {
      clearTransitionTimer();
      transitionTimerRef.current = setTimeout(() => {
        setTransitionPhase("idle");
        setPendingPage(null);
      }, TRANSITION_IN_MS);
    }
  }, [clearTransitionTimer, pendingPage, transitionPhase]);

  useEffect(() => {
    return () => clearTransitionTimer();
  }, [clearTransitionTimer]);

  useEffect(() => {
    if (renderedPage === "Contact" || renderedPage === "Legal" || renderedPage === "FAQs" || renderedPage === "Info") return;

    requestAnimationFrame(() => {
      if (restoringHomeScroll) return;
      scrollToHomeSection(renderedPage === "Home" ? currentPage : renderedPage);
    });
  }, [currentPage, renderedPage]);

  function setPage(page, hash = "") {
    if (page === "Contact") {
      window.location.replace(CONTACT_FORM_URL);
      return;
    }

    if (page === "FAQs") {
      window.history.pushState({}, "", "/faqs");
      setCurrentPage(page);
      setRenderedPage(page);
      setTransitionPhase("idle");
      setPendingPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "Legal") {
      window.history.pushState({}, "", `/legal${hash ? `#${hash}` : ""}`);
      setCurrentPage(page);
      setRenderedPage(page);
      setTransitionPhase("idle");
      setPendingPage(null);
      requestAnimationFrame(() => {
        if (hash) {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      return;
    }

    if (renderedPage === "Contact" || renderedPage === "Legal" || renderedPage === "FAQs" || renderedPage === "Info") {
      window.history.pushState({}, "", "/");
    }

    const sectionMap = {
      Home: "",
    };

    const targetSectionId = sectionMap[page];
    if (targetSectionId) {
      const element = document.getElementById(targetSectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (page === "Home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    setCurrentPage(page);
    setRenderedPage("Home");
    setTransitionPhase("idle");
    setPendingPage(null);
  }

  function navigate(href) {
    const targetPath = normalizePath(href.split("#")[0] || "/");
    if (renderedPage === "Home" && targetPath !== "/" && !href.startsWith("#")) {
      savedHomeScroll = window.scrollY;
    }
    if (href.startsWith("#")) {
      goToSection(href.slice(1));
      return;
    }

    const [rawPath, hash = ""] = href.split("#");
    const path = normalizePath(rawPath);
    if (path === "/contact") return setPage("Contact");
    if (path === "/faqs") return setPage("FAQs");
    if (path === "/legal") return setPage("Legal", hash);
    if (path === "/") {
      if (renderedPage !== "Home" && savedHomeScroll !== null) return returnHome();
      return goToSection("home");
    }

    if (INFO_PAGES[path]) {
      window.history.pushState({}, "", path);
      setInfoPath(path);
      setCurrentPage("Info");
      setRenderedPage("Info");
      setTransitionPhase("idle");
      setPendingPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.location.assign(href);
  }

  function returnHome() {
    const y = savedHomeScroll;
    savedHomeScroll = null;
    window.history.pushState({}, "", "/");
    setCurrentPage("Home");
    setRenderedPage("Home");
    setTransitionPhase("idle");
    setPendingPage(null);
    restoreHomeScroll(y);
  }

  function goToSection(id) {
    const scroll = () => {
      if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (renderedPage !== "Home") {
      window.history.pushState({}, "", "/");
      setCurrentPage("Home");
      setRenderedPage("Home");
      setTransitionPhase("idle");
      setPendingPage(null);
      setTimeout(scroll, 150);
    } else {
      scroll();
    }
  }

  function acceptCookies() {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_CONSENT_COOKIE}=accepted; Path=/; SameSite=Lax${secure}`;
    document.cookie = `${AGE_CONFIRMATION_COOKIE}=confirmed; Path=/; SameSite=Lax${secure}`;
    setCookiesAccepted(true);
    setAgeConfirmed(true);
    if (hasCookieValue(COOKIE_CONSENT_COOKIE, "accepted") && hasCookieValue(AGE_CONFIRMATION_COOKIE, "confirmed")) {
      setCookieBannerDismissed(true);
      setCookiePreferenceError("");
    } else {
      setCookiePreferenceError("Your browser did not save one or more choices. They apply for this visit only; you may be asked again after reloading.");
    }
  }

  function continueAfterCookieStorageError() {
    setCookieBannerDismissed(true);
  }

  const pageTransitionStateClass = transitionPhase === "out" ? "opacity-0 translate-y-1 scale-[0.998]" : "opacity-100 translate-y-0 scale-100";
  const pageTransitionStyle = {
    filter: transitionPhase === "out" ? "blur(1.2px)" : "blur(0px)",
  };
  const embedsAllowed = ageConfirmed && cookiesAccepted;

  return (
    <>
      <main
        inert={!ageConfirmed || !cookieBannerDismissed}
        className="min-h-screen bg-[#050816] font-body"
      >
        <GlobalStyles />
        <Starfield />
        <MarketTicker coins={coins} live={live} />
        <Navbar currentPage={currentPage} setPage={setPage} goToSection={goToSection} navigate={navigate} />
        <div
          className={`transform-gpu will-change-transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${pageTransitionStateClass}`}
          style={pageTransitionStyle}
        >
          {renderedPage === "Legal" ? <LegalPage /> : renderedPage === "FAQs" ? <FaqsPage /> : renderedPage === "Info" ? <InfoPage path={infoPath} navigate={navigate} /> : <HomePage setPage={setPage} navigate={navigate} />}
        </div>
        <SiteDisclosure />
        <Footer cookiesAccepted={embedsAllowed} />
      </main>
      {!cookieBannerDismissed && (
        <CookieNotice
          onAccept={acceptCookies}
          onContinue={continueAfterCookieStorageError}
          error={cookiePreferenceError}
        />
      )}
    </>
  );
}
