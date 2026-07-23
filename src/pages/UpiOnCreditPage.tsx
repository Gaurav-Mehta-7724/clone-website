import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import CredVideo from "../components/CredVideo";
import { PageShell } from "../layout/SiteLayout";

const UPI = "/cred/upi";

const faqs = [
  {
    q: "how does RuPay credit card on UPI work?",
    a: "RuPay credit card on UPI allows you to make payments using your RuPay credit card through the Unified Payments Interface (UPI). you can pay merchants without carrying your physical card — for convenience, security (2FA), rewards, and the flexibility to scan & pay via UPI QR.",
  },
  {
    q: "does credit card on UPI work everywhere and on every card?",
    a: "you can only make payments to merchants — by scanning UPI QRs, paying utility bills/rent/education fees, shopping on CRED store, or on digital checkout screens. currently, UPI can be enabled only on RuPay credit cards, and not all banks have enabled the feature yet.",
  },
  {
    q: "is it safe to use credit card on UPI?",
    a: "yes. UPI uses two-factor authentication. do not share your card details with anyone and monitor expenses for suspicious activity. if you spot anything unusual, contact your bank immediately.",
  },
  {
    q: "how can i get a RuPay credit card if i don't have one?",
    a: "CRED partners with leading banks to help members get access to RuPay credit cards. until then, apply via your preferred bank or explore options at rupay.co.in.",
  },
  {
    q: "how can i start using UPI on my RuPay credit card?",
    a: "link an eligible RuPay credit card with your UPI account. once linked, you’ll see the option to use credit card on UPI on digital checkout screens, or scan merchant QRs and pay via the UPI ID linked to your credit card.",
  },
  {
    q: "can i send money to friends using credit card on UPI?",
    a: "no. you cannot pay friends and family with credit card on UPI — only merchants.",
  },
  {
    q: "which banks are currently live for credit card on UPI?",
    a: "NPCI has approved RuPay on UPI for banks including Axis, Bank of Baroda, Canara, HDFC, ICICI, Indian Bank, Kotak Mahindra, Punjab National Bank, Union Bank, and Yes Bank.",
  },
];

export default function UpiOnCreditPage() {
  const root = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".upi-hero > *", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".upi-reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 80%" },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".upi-onboarding",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        })
        .to(".upi-onboard-copy-1", { yPercent: -80, opacity: 0, duration: 1 })
        .to(".upi-onboard-video-1", { opacity: 0, duration: 0.15 }, "<")
        .fromTo(
          ".upi-onboard-video-2",
          { opacity: 0 },
          { opacity: 1, duration: 0.15 },
          "<",
        )
        .fromTo(
          ".upi-onboard-copy-2",
          { yPercent: 80, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1 },
          "<",
        );
    },
    { scope: root },
  );

  return (
    <PageShell>
      <div ref={root} className="bg-black text-white">
        {/* HERO */}
        <section className="relative min-h-screen overflow-hidden">
          <div className="absolute inset-0">
            <CredVideo
              src={`${UPI}/desktop-hero-video.mp4`}
              poster={`${UPI}/desktop-hero-thumbnail.jpg`}
              playInView={false}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black" />
          </div>

          <div className="upi-hero relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 pb-24 pt-28 text-center">
            <img
              src={`${UPI}/cred-logo.svg`}
              alt="CRED"
              className="mb-8 h-10 w-auto"
            />
            <p className="text-[12px] font-medium tracking-[0.2em] text-white/70">
              your credit card is now accepted everywhere
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,7vw,6.25rem)] font-medium leading-[0.97]">
              give your RuPay credit card
              <br />
              the UPI advantage
            </h1>
            <p className="mt-6 max-w-3xl text-[clamp(1.1rem,2vw,2rem)] font-semibold leading-[1.15] text-white/70">
              activate UPI on your RuPay credit card. pay on credit, wherever
              you shop.
            </p>
            <a
              href="#download"
              className="mt-9 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[13px] font-bold tracking-[0.08em] text-black transition hover:bg-transparent hover:text-white"
            >
              Activate now <span aria-hidden>↗</span>
            </a>
            <div className="mt-12 flex flex-col items-center gap-3">
              <p className="text-[11px] tracking-[0.18em] text-white/45">
                in partnership with
              </p>
              <img
                src={`${UPI}/rupay-logo.png`}
                alt="RuPay"
                className="h-8 w-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* Sticky two-state onboarding */}
        <section className="upi-onboarding relative h-[175vh] bg-black">
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="absolute inset-0">
              <CredVideo
                src={`${UPI}/desktop-onboarding-01-video.mp4`}
                poster={`${UPI}/desktop-onboarding-01-thumbnail.png`}
                className="upi-onboard-video-1 h-full w-full object-cover"
              />
              <CredVideo
                src={`${UPI}/desktop-onboarding-02-video.mp4`}
                poster={`${UPI}/desktop-onboarding-02-thumbnail.png`}
                className="upi-onboard-video-2 absolute inset-0 h-full w-full object-cover opacity-0"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-black/35" />
            </div>

            <div className="relative z-10 mx-auto h-full max-w-[1200px] px-6 md:px-10">
              <div className="upi-onboard-copy-1 absolute left-6 top-1/2 max-w-xl -translate-y-1/2 md:left-10">
                <h2 className="text-[clamp(2.5rem,5vw,4.0625rem)] font-bold leading-[1.08]">
                  scan any QR & pay.
                  <br />
                  on credit.
                </h2>
                <p className="mt-6 max-w-lg text-[clamp(1rem,1.7vw,1.5rem)] leading-[1.45] text-white/65">
                  reach your spend milestones faster, and earn credit card
                  rewards — pay merchants by scanning any UPI QR.
                </p>
              </div>

              <div className="upi-onboard-copy-2 absolute left-6 top-1/2 max-w-xl -translate-y-1/2 opacity-0 md:left-10">
                <h2 className="text-[clamp(2.5rem,5vw,4.0625rem)] font-bold leading-[1.08]">
                  pay online.
                  <br />
                  without CVV or OTP.
                </h2>
                <p className="mt-6 max-w-lg text-[clamp(1rem,1.7vw,1.5rem)] leading-[1.45] text-white/65">
                  make purchases on credit by entering only your UPI PIN at
                  checkout.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KNOW YOUR CARDS */}
        <section className="border-y border-white/10 bg-[#0a0a0a] px-6 py-24 md:px-10 md:py-32">
          <div className="upi-reveal mx-auto max-w-[1100px] text-center">
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.08]">
              know your cards.
              <br />
              inside out.
            </h2>
            <p className="mt-4 text-[15px] text-white/55">
              everything you need. in one place.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-[1200px] gap-8 md:grid-cols-3">
            {[
              {
                icon: "track-icon.svg",
                title: "track",
                body: "track your spends, credit limit, bills, and due dates.",
                shot: "feature-01.jpg",
              },
              {
                icon: "savor-icon.svg",
                title: "savor",
                body: "shop smarter by browsing card offers & benefits.",
                shot: "feature-02.jpg",
              },
              {
                icon: "reflect-icon.svg",
                title: "reflect",
                body: "get insights on your spends and access to monthly smart statements.",
                shot: "feature-03.jpg",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="upi-reveal overflow-hidden border border-white/10 bg-black"
              >
                <img
                  src={`${UPI}/${item.shot}`}
                  alt={item.title}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <img
                      src={`${UPI}/${item.icon}`}
                      alt=""
                      className="h-6 w-6"
                    />
                    <h3 className="text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-relaxed text-white/55">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* REWARDS */}
        <section className="upi-reveal px-6 py-28 text-center md:px-10 md:py-36">
          <img
            src={`${UPI}/reward-icon.svg`}
            alt=""
            className="mx-auto h-16 w-16 object-contain"
          />
          <h2 className="mx-auto mt-8 max-w-3xl font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.08]">
            twice the reasons
            <br />
            to celebrate.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/55">
            earn reward points when you pay with a RuPay credit card & unlock
            member-exclusive rewards on CRED. déjà vu, for the rewarding
            feeling.
          </p>
        </section>

        {/* SIGNUP / FINAL CTA */}
        <section className="relative min-h-[70vh] overflow-hidden">
          <div className="absolute inset-0">
            <CredVideo
              src={`${UPI}/desktop-signup-video.mp4`}
              poster={`${UPI}/desktop-signup-thumbnail.jpg`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />
          </div>
          <div className="upi-reveal relative z-10 mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
            <h2 className="font-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.08]">
              pay via CRED UPI.
              <br />
              on credit.
            </h2>
            <a
              href="#download"
              className="mt-10 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[13px] font-bold tracking-[0.08em] text-black transition hover:bg-transparent hover:text-white"
            >
              become a member
              <img
                src={`${UPI}/arrow-icon.svg`}
                alt=""
                className="h-3 w-3 invert"
              />
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-24 md:px-10 md:py-28">
          <div className="upi-reveal mx-auto max-w-3xl">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)]">
              frequently asked questions
            </h2>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {faqs.map((item, index) => {
                const open = openFaq === index;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-6 py-6 text-left"
                      onClick={() => setOpenFaq(open ? null : index)}
                      aria-expanded={open}
                    >
                      <span className="flex gap-4 text-[15px] md:text-[16px]">
                        <span className="text-white/35">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{item.q}</span>
                      </span>
                      <span
                        className={`text-2xl font-light text-white/40 transition ${open ? "rotate-45" : ""}`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-12 pr-8 text-[14px] leading-relaxed text-white/55">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
