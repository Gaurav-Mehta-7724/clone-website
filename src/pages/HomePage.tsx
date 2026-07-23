import { useState } from "react";
import Hero from "../components/Hero";
import Story from "../components/Story";
import Phones from "../components/Phones";
import CreditCards from "../components/CreditCards";
import Upgrades from "../components/Upgrades";
import Rewards from "../components/Rewards";
import Security from "../components/Security";
import Ratings from "../components/Ratings";
import FinalCta from "../components/FinalCta";
import { PageShell } from "../layout/SiteLayout";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Story />
      <Phones />
      <CreditCards />
      <Upgrades />
      <Rewards />
      <Security />
      <Ratings />
      <FinalCta />
      <Faq />
    </PageShell>
  );
}

const FAQS = [
  [
    "about CRED",
    "CRED is a members-only club that rewards trustworthy individuals with financial and lifestyle progress. members are rewarded with exclusive perks and privileges for making sound financial decisions. trusted by over 25 million creditworthy members, CRED transforms each payment into a rewarding experience.",
  ],
  [
    "getting a membership",
    "to become a CRED member, you need a credit score of 750 or above. you can apply for membership by signing up on CRED with your name and a valid mobile number (issued within India). if your credit score makes the cut, we'll see you there.",
  ],
  [
    "the CRED member experience",
    "CRED's suite of products is designed to help the creditworthy fast-track their financial & lifestyle progress. we partner with premier brands to offer unparalleled experiences and rewards to our members. members also earn cashback and coins on their payments, along with opportunities to elevate their lifestyle.",
  ],
  [
    "checking your credit score",
    "members can check and refresh their credit score on the CRED app. CRED acquires the updated credit score through a CIBIL score soft inquiry. you can access your credit score data anytime without any extra charges. as a member, this helps you keep regular checks on your credit score and re-evaluate your spending patterns to maintain a healthy credit status.",
  ],
  [
    "banks supported on CRED",
    "CRED supports credit card bill payments for American Express, Standard Chartered, Citibank, HSBC, HDFC, ICICI, SBI, AXIS, RBL, PNB, and other top Indian banks. We support VISA, MasterCard, American Express & RuPay cards.",
  ],
] as const;

function Faq() {
  const [open, setOpen] = useState(false);
  return (
    <section className={`home-faq ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="home-faq-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        <span className="faq-desktop">FREQUENTLY ASKED QUESTIONS</span>
        <span className="faq-mobile">FAQs</span>
        <img src="/cred/home/down-arrow.png" alt="" />
      </button>
      <div className="home-faq-content">
        <div>
          {FAQS.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
