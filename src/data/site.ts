export type NavLink = { label: string; to: string };

export const navGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "UPGRADES",
    links: [
      { label: "CRED money", to: "/money" },
      { label: "CRED mint", to: "/mint" },
      { label: "CRED garage", to: "/garage" },
      { label: "CRED cash+", to: "/cash-plus" },
    ],
  },
  {
    title: "PAYMENTS",
    links: [
      { label: "Tap to Pay", to: "/tap" },
      { label: "Pay anyone", to: "/pay-via-upi" },
      { label: "RuPay cards on UPI", to: "/upi-on-credit" },
      { label: "Payment details", to: "/card" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "about CRED", to: "/about" },
      { label: "careers", to: "/careers" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "calculators", to: "/calculators" },
      { label: "tech blog", to: "/tech-blog" },
      { label: "customer care", to: "/customer-care" },
    ],
  },
  {
    title: "POLICY",
    links: [
      {
        label: "transaction & user verification",
        to: "/transaction-and-user-verification-policy",
      },
      { label: "Google API disclosure", to: "/privacy" },
      { label: "UPI FAQ & grievances", to: "/upi-faqs" },
      { label: "returns and refunds", to: "/return-policy" },
      { label: "security", to: "/security" },
      { label: "equal opportunity policy", to: "/equal-opportunity" },
      { label: "investor relations", to: "/investor-relations" },
      { label: "other disclosures", to: "/legal/other-disclosures" },
      { label: "privacy policy", to: "/privacy" },
      { label: "terms and conditions", to: "/terms" },
    ],
  },
];

export type PageContent = {
  path: string;
  title: string;
  eyebrow?: string;
  headline: string;
  subhead?: string;
  sections: { heading: string; body: string }[];
  cta?: string;
};

export const pages: PageContent[] = [
  {
    path: "/money",
    title: "CRED money",
    eyebrow: "CRED MONEY",
    headline: "grow your money.\nwithout the noise.",
    subhead:
      "park idle cash, earn returns, and move money seamlessly — designed for members who expect more from every rupee.",
    sections: [
      {
        heading: "built for everyday progress",
        body: "CRED money helps members put surplus cash to work with clear visibility, flexible access, and a product experience that feels as premium as the rest of CRED.",
      },
      {
        heading: "clarity first",
        body: "track balances, understand growth, and move funds when you need them — without paperwork theatre or confusing jargon.",
      },
      {
        heading: "members only",
        body: "like everything on CRED, money is crafted for the creditworthy: trustworthy behaviour, better products, better rules.",
      },
    ],
    cta: "open CRED money",
  },
  {
    path: "/mint",
    title: "CRED mint",
    eyebrow: "CRED MINT",
    headline: "for those who like to\nwatch their wealth multiply",
    subhead:
      "an exclusive peer-to-peer investment experience designed for returns up to 9% — reserved for a few.",
    sections: [
      {
        heading: "invest in the creditworthy",
        body: "your investment is diversified and lent to creditworthy borrowers vetted with partners, so you can earn interest while staying aligned with CRED’s trust-first philosophy.",
      },
      {
        heading: "transparent. at all times.",
        body: "track your investment’s progress in real time, chart future growth, and request a withdrawal when you wish.",
      },
      {
        heading: "early access",
        body: "CRED mint is reserved for a few. what’s revolutionary is rarely open to all — apply for access from the CRED app.",
      },
    ],
    cta: "apply for early access",
  },
  {
    path: "/garage",
    title: "CRED garage",
    eyebrow: "CRED GARAGE",
    headline: "manage your cars'\nvitals in one place",
    subhead:
      "documents, reminders, challans, FASTag, insurance and more — keep every vehicle detail organised.",
    sections: [
      {
        heading: "everything your car needs",
        body: "store RC details, track pollution checks, monitor insurance status, and stay ahead of challans without digging through folders or SMS threads.",
      },
      {
        heading: "pay and renew with ease",
        body: "handle FASTag recharges and related payments from the same place you already trust for credit card bills.",
      },
      {
        heading: "built for owners who care",
        body: "garage turns car admin into a calm, premium workflow — so you spend less time chasing paperwork and more time driving.",
      },
    ],
    cta: "open CRED garage",
  },
  {
    path: "/cash-plus",
    title: "CRED cash+",
    eyebrow: "CRED CASH+",
    headline: "borrow against your\nmutual funds.",
    subhead:
      "unlock liquidity without disrupting your investments’ growth. get a pre-approved credit line with exclusive rates starting at 8.99%.",
    sections: [
      {
        heading: "instant, secure credit line",
        body: "your credit line is determined by eligible mutual fund value. withdraw what you need instantly while your funds remain invested and continue earning.",
      },
      {
        heading: "flexible by design",
        body: "restore or unpledge funds anytime. close early with zero foreclosure charges. only required units are secured — the rest stay available.",
      },
      {
        heading: "100% digital",
        body: "no paperwork queues. eligibility and pledging flow through MF Central and the lender with full transparency.",
      },
    ],
    cta: "check eligibility",
  },
  {
    path: "/tap",
    title: "Tap to Pay",
    eyebrow: "TAP TO PAY",
    headline: "the end is here.\nfor your wallet.",
    subhead:
      "say hello to tap — make secure contactless card payments with nothing but your phone.",
    sections: [
      {
        heading: "how it works",
        body: "look for the contactless symbol, tap your phone on the reader, and leave after instant confirmation. payments above ₹5,000 may ask for your PIN.",
      },
      {
        heading: "engineered to shield every tap",
        body: "built with secure tokenization and layered device protections so card data stays vaulted — never casually shared with merchants.",
      },
      {
        heading: "availability",
        body: "currently for NFC-enabled Android devices and supported bank cards. open tap to pay from the Pay or Cards tab in CRED.",
      },
    ],
    cta: "know more",
  },
  {
    path: "/upi-on-credit",
    title: "UPI on credit",
    eyebrow: "UPI ON CREDIT",
    headline: "UPI payments.\non credit.",
    subhead:
      "use RuPay credit cards on UPI to pay anyone, anywhere — and keep earning on the spends that matter.",
    sections: [
      {
        heading: "pay with credit, settle later",
        body: "link supported RuPay credit cards and make UPI payments without leaving the CRED experience.",
      },
      {
        heading: "rewards stay in the loop",
        body: "everyday UPI spends can still unlock cashback and member benefits when paid via eligible credit rails.",
      },
      {
        heading: "secure by default",
        body: "CRED encrypts transactions and keeps verification flows strict so convenience never outruns trust.",
      },
    ],
    cta: "know more",
  },
  {
    path: "/pay-via-upi",
    title: "Pay anyone",
    eyebrow: "CRED UPI",
    headline: "send money to\nany UPI app",
    subhead:
      "switch to CRED UPI for fast transfers, QR payments, and a cleaner way to move money.",
    sections: [
      {
        heading: "scan & pay any UPI QR",
        body: "pay merchants instantly by scanning any UPI QR — with reminders, history, and rewards sitting in the same club.",
      },
      {
        heading: "pay anyone",
        body: "transfer to any UPI ID or bank account with a flow built for speed and clarity.",
      },
      {
        heading: "one app, fewer tabs",
        body: "bills, UPI, cards, and lifestyle upgrades live together so financial progress doesn’t feel fragmented.",
      },
    ],
    cta: "know more",
  },
  {
    path: "/card",
    title: "CRED card",
    eyebrow: "NEW LAUNCH",
    headline: "CRED IndusInd Bank\nRuPay Credit Card",
    subhead:
      "a members-first credit card experience designed with IndusInd Bank on RuPay — built for people who already get it.",
    sections: [
      {
        heading: "crafted for the creditworthy",
        body: "enjoy a card that fits the CRED worldview: better rewards, cleaner digital controls, and a premium everyday spend experience.",
      },
      {
        heading: "RuPay native advantages",
        body: "use the card across RuPay acceptance networks including UPI-linked credit journeys where supported.",
      },
      {
        heading: "apply from CRED",
        body: "check offers and complete application flows inside the CRED app when the card is available for your profile.",
      },
    ],
    cta: "explore the card",
  },
  {
    path: "/about",
    title: "about CRED",
    eyebrow: "ABOUT",
    headline: "a members-only club\nfor the trustworthy",
    subhead:
      "CRED rewards individuals for sound credit behaviour with exclusive offers, premium experiences, and tools that make financial progress feel inevitable.",
    sections: [
      {
        heading: "what CRED is",
        body: "CRED is a platform that helps credit card users manage multiple cards, track spends, improve credit health, and unlock lifestyle upgrades — all gated by trustworthiness.",
      },
      {
        heading: "who gets in",
        body: "membership typically requires a strong credit score (around 750+). sign up with your name and a valid Indian mobile number; if your score makes the cut, welcome to the club.",
      },
      {
        heading: "the member experience",
        body: "from bill payments and UPI to garage, money, and curated rewards — every product is designed to help the creditworthy ascend faster.",
      },
    ],
  },
  {
    path: "/careers",
    title: "careers",
    eyebrow: "CAREERS",
    headline: "build the status quo\nwe believe in",
    subhead:
      "CRED hires people who care about craft, trust, and making ambitious products feel effortless.",
    sections: [
      {
        heading: "openings",
        body: "explore roles across engineering, design, product, growth, and operations on CRED’s careers portal.",
      },
      {
        heading: "culture",
        body: "high bar for quality, obsession with member experience, and a bias for building things that feel like art and work like infrastructure.",
      },
      {
        heading: "how to apply",
        body: "visit careers.cred.club for live openings. this clone links locally for interview navigation demos.",
      },
    ],
    cta: "view openings",
  },
  {
    path: "/calculators",
    title: "calculators",
    eyebrow: "RESOURCES",
    headline: "calculators for\nclearer money decisions",
    subhead:
      "estimate EMIs, interest, and payoff paths before you commit — simple tools for creditworthy planning.",
    sections: [
      {
        heading: "plan before you pay",
        body: "use calculators to understand monthly obligations, interest impact, and how different tenures change your cashflow.",
      },
      {
        heading: "stay credit-healthy",
        body: "better planning supports on-time payments — the behaviour CRED is built to reward.",
      },
    ],
  },
  {
    path: "/customer-care",
    title: "customer care",
    eyebrow: "SUPPORT",
    headline: "we’re here when\nyou need us",
    subhead:
      "reach CRED support for payments, membership, rewards, and product questions.",
    sections: [
      {
        heading: "in-app help",
        body: "the fastest path is usually Help inside the CRED app — chat and ticket flows are tied to your member account.",
      },
      {
        heading: "common topics",
        body: "bill payment status, UPI issues, reward redemption, card linking, and membership eligibility are the most frequent asks.",
      },
    ],
  },
  {
    path: "/security",
    title: "security",
    eyebrow: "SECURITY",
    headline: "complete security.\nno asterisks.",
    subhead:
      "CRED encrypts personal data and transactions so members can focus on progress, not paranoia.",
    sections: [
      {
        heading: "encryption by default",
        body: "sensitive data and payment flows are protected with modern encryption and strict access controls.",
      },
      {
        heading: "trust is the product",
        body: "from soft credit inquiries to tokenized tap payments, CRED designs for safety without making members do extra homework.",
      },
    ],
  },
  {
    path: "/privacy",
    title: "privacy policy",
    eyebrow: "POLICY",
    headline: "privacy policy",
    subhead: "how CRED collects, uses, and protects member information.",
    sections: [
      {
        heading: "your data isn’t our business",
        body: "CRED uses data to operate products, prevent fraud, personalize experiences, and meet legal obligations — not to casually trade member trust.",
      },
      {
        heading: "Google API disclosure",
        body: "where Google APIs are used, CRED’s use of information received from Google APIs adheres to Google API Services User Data Policy, including Limited Use requirements.",
      },
      {
        heading: "your controls",
        body: "members can review permissions, request support for data questions, and manage notification preferences inside the app.",
      },
    ],
  },
  {
    path: "/terms",
    title: "terms and conditions",
    eyebrow: "POLICY",
    headline: "terms and conditions",
    subhead: "the rules that govern use of CRED products and membership.",
    sections: [
      {
        heading: "membership",
        body: "access to CRED features may depend on eligibility, KYC, creditworthiness, and partner/lender policies.",
      },
      {
        heading: "acceptable use",
        body: "members agree not to misuse payments, rewards, or referral systems, and to provide accurate information.",
      },
      {
        heading: "changes",
        body: "CRED may update terms as products evolve. continued use after updates constitutes acceptance of the revised terms.",
      },
    ],
  },
  {
    path: "/upi-faqs",
    title: "UPI FAQ & grievances",
    eyebrow: "UPI",
    headline: "UPI FAQ &\ngrievances",
    subhead: "answers for CRED UPI payments, failures, and escalation paths.",
    sections: [
      {
        heading: "payment pending or failed?",
        body: "check transaction history in-app. if money was debited but status is unclear, raise a ticket with UTR/reference details.",
      },
      {
        heading: "grievance redressal",
        body: "use in-app support first. unresolved cases can follow CRED’s published grievance timelines and escalation contacts.",
      },
    ],
  },
  {
    path: "/return-policy",
    title: "returns and refunds",
    eyebrow: "POLICY",
    headline: "returns and refunds",
    subhead:
      "how refunds work for eligible CRED transactions and partner purchases.",
    sections: [
      {
        heading: "payment refunds",
        body: "failed or reversed payments are credited back according to bank/UPI network timelines. CRED support can help track status.",
      },
      {
        heading: "partner orders",
        body: "for marketplace or partner experiences, refund/return rules may follow the partner’s policy in addition to CRED’s terms.",
      },
    ],
  },
  {
    path: "/equal-opportunity",
    title: "equal opportunity",
    eyebrow: "POLICY",
    headline: "equal opportunity policy",
    subhead: "CRED is committed to fair hiring and an inclusive workplace.",
    sections: [
      {
        heading: "our commitment",
        body: "employment decisions are based on merit, skills, and potential — without discrimination based on protected characteristics.",
      },
    ],
  },
  {
    path: "/investor-relations",
    title: "investor relations",
    eyebrow: "COMPANY",
    headline: "investor relations",
    subhead:
      "information for investors following Dreamplug Technologies / CRED.",
    sections: [
      {
        heading: "disclosures",
        body: "material updates and disclosures are published through official CRED channels. this clone page is for navigation parity in demos.",
      },
    ],
  },
  {
    path: "/transaction-and-user-verification-policy",
    title: "verification policy",
    eyebrow: "POLICY",
    headline: "transaction & user\nverification policy",
    subhead: "how CRED verifies users and secures payment activity.",
    sections: [
      {
        heading: "why verification exists",
        body: "KYC and transaction checks protect members and partners from fraud while keeping genuine payments fast.",
      },
      {
        heading: "what we may ask for",
        body: "depending on product and risk signals, CRED may request identity documents, bank confirmation, or additional authentication.",
      },
    ],
  },
  {
    path: "/legal/other-disclosures",
    title: "other disclosures",
    eyebrow: "LEGAL",
    headline: "other disclosures",
    subhead:
      "additional legal and compliance disclosures related to CRED products.",
    sections: [
      {
        heading: "partner products",
        body: "some offerings (lending, investments, insurance-adjacent services) are facilitated with regulated partners. terms of those partners also apply.",
      },
    ],
  },
  {
    path: "/tech-blog",
    title: "tech blog",
    eyebrow: "RESOURCES",
    headline: "CRED tech blog",
    subhead:
      "engineering notes, design systems, and lessons from building for millions of members.",
    sections: [
      {
        heading: "what you’ll find",
        body: "posts on performance, mobile architecture, design systems like NeoPOP, and reliability at scale.",
      },
      {
        heading: "interview tip",
        body: "mentioning NeoPOP, scroll storytelling, and video-first landing performance is a strong CRED-culture signal.",
      },
    ],
  },
];

export const pageByPath = Object.fromEntries(pages.map((p) => [p.path, p]));
