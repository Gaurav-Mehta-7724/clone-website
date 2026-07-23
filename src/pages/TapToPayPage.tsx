import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import CredVideo from "../components/CredVideo";
import ScrollCanvasSequence from "../components/ScrollCanvasSequence";
import { PageShell } from "../layout/SiteLayout";

const TAP = "/cred/tap";

const faqs = [
  {
    q: "what is CRED tap to pay?",
    a: "tap to pay lets you make secure, seamless, and instant card payments with nothing but your phone. simply tap your phone on card readers at stores to pay. for payments above ₹5,000, you may be required to enter your PIN to complete your payment.",
  },
  {
    q: "why should you tap to pay with CRED?",
    a: "tap to pay was designed with safety, security, and speed in mind. it's the fastest way to pay at a store, using nothing but your phone.",
  },
  {
    q: "how does tap to pay work?",
    a: "tap to pay uses secure card tokenization technology to store card tokens on your device. when you tap your phone on a card reader, this token data is transferred via NFC to the reader to initiate a payment. this way, your card data is never shared with the merchant.",
  },
  {
    q: "what is NFC and how do you enable it?",
    a: "NFC technology allows two devices to exchange information when they are close together. search for NFC on your phone settings, and turn it on to enable tap to pay.",
  },
  {
    q: "is tap to pay available on all devices?",
    a: "tap to pay is supported only on android devices that have NFC enabled. for security reasons, rooted or tampered devices are prevented from making payments via tap to pay. additionally, not all cards support contactless payments.",
  },
  {
    q: "where can you find tap to pay on CRED?",
    a: "open tap to pay via the 'pay' tab or the 'cards' tab on CRED.",
  },
];

const steps = [
  {
    title: "look",
    body: "for the contactless symbol on the card reader, wherever you are",
  },
  {
    title: "tap",
    body: "your phone on the card reader. watch the payment process in seconds.",
  },
  {
    title: "leave",
    body: "after instant confirmation from the card reader.",
  },
];

export default function TapToPayPage() {
  const root = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".tap-hero > *", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".tap-reveal").forEach((el) => {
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
            trigger: ".metaverse-section",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        })
        .fromTo(".metaverse-look", { opacity: 1 }, { opacity: 0, duration: 1 })
        .fromTo(".metaverse-tap", { opacity: 0 }, { opacity: 1, duration: 1 })
        .to(".metaverse-tap", { opacity: 0, duration: 1 })
        .fromTo(
          ".metaverse-leave",
          { opacity: 0 },
          { opacity: 1, duration: 1 },
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".cards-sequence",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        })
        .fromTo(
          ".cards-copy",
          { opacity: 0, y: 45 },
          { opacity: 1, y: 0, duration: 1 },
        )
        .to(".cards-copy", { opacity: 0, y: -35, duration: 1 }, "+=1");

      gsap.to(".shield-ring-a", {
        rotate: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".shield-ring-b", {
        rotate: -360,
        duration: 13,
        repeat: -1,
        ease: "none",
      });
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
              src={`${TAP}/hero.mp4`}
              poster={`${TAP}/hero-th.png`}
              playInView={false}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black" />
          </div>

          <div className="tap-hero relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 pb-24 pt-28 text-center">
            <img
              src={`${TAP}/cred-logo-h.png`}
              alt="CRED"
              className="mb-8 h-7 w-auto"
            />
            <p className="text-[12px] font-medium tracking-[0.22em] text-white/65">
              the end is here. for your wallet.
            </p>
            <h1 className="font-swear mt-5 text-[clamp(3.4rem,8vw,6.875rem)] font-bold leading-[1]">
              say hello to the tap
            </h1>
            <a
              href="#download"
              className="mt-10 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[13px] font-bold tracking-[0.08em] text-black transition hover:bg-transparent hover:text-white"
            >
              download CRED
            </a>
          </div>
        </section>

        {/* CRED's 136-frame phone tap sequence */}
        <ScrollCanvasSequence
          directory={`${TAP}/hero-seq`}
          frameCount={136}
          extension="png"
          className="hero-phone-sequence h-[250vh]"
          fit="contain"
        >
          <div className="pointer-events-none relative z-10 flex h-full flex-col items-center px-6 pt-[10vh] text-center">
            <p className="text-[12px] tracking-[0.25em] text-white/55">
              introducing
            </p>
            <p className="font-swear mt-2 text-[clamp(5rem,12vw,10.375rem)] font-bold leading-[0.8]">
              tap
              <br />
              to
              <br />
              pay
            </p>
            <p className="mt-4 text-[13px] tracking-[0.2em] text-white/70">
              with CRED
            </p>
          </div>
        </ScrollCanvasSequence>

        {/* CRED's 241-frame card-fetching sequence */}
        <ScrollCanvasSequence
          directory={`${TAP}/cards-seq`}
          frameCount={241}
          extension="png"
          className="cards-sequence h-[280vh]"
          fit="contain"
        >
          <div className="cards-copy pointer-events-none relative z-10 flex h-full items-center px-6 md:px-12">
            <div className="max-w-xl">
              <h2 className="font-serif text-[clamp(2.3rem,5.5vw,4.5rem)] leading-[1.06]">
                introduce your cards
                <br />
                to a new life
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-white/60 md:text-[17px]">
                make payments.
                <br />
                without testing your patience.
              </p>
            </div>
          </div>
        </ScrollCanvasSequence>

        {/* Rotating 5X shield transition */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 text-center">
          <div className="tap-reveal relative flex h-[min(72vw,620px)] w-[min(72vw,620px)] items-center justify-center">
            <div className="shield-ring-a absolute inset-0 rounded-full border border-white/20" />
            <div className="shield-ring-b absolute inset-[10%] rounded-full border border-dashed border-white/25" />
            <div className="absolute inset-[20%] rounded-full border border-white/15 bg-white/[0.03]" />
            <img
              src={`${TAP}/5xText.png`}
              alt="5X"
              className="relative z-10 w-[42%] object-contain"
            />
          </div>
          <h2 className="font-swear tap-reveal absolute z-20 text-[clamp(2.5rem,5vw,3.312rem)] font-bold leading-[1.05]">
            make payments.
            <br />
            without testing your patience.
          </h2>
        </section>

        {/* CRED's 150-frame look / tap / leave metaverse sequence */}
        <ScrollCanvasSequence
          directory={`${TAP}/metaverse-seq`}
          frameCount={150}
          extension="jpg"
          className="metaverse-section h-[300vh]"
          fit="cover"
        >
          <div className="pointer-events-none relative z-10 h-full">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className={`absolute right-[8%] top-[28%] max-w-xs text-right md:right-[12%] ${
                  index === 0
                    ? "metaverse-look"
                    : index === 1
                      ? "metaverse-tap opacity-0"
                      : "metaverse-leave top-[45%] opacity-0"
                }`}
              >
                <h3 className="font-swear text-[clamp(3rem,7vw,4.5rem)] font-bold leading-none">
                  {step.title}
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-white/75 md:text-[16px]">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </ScrollCanvasSequence>

        {/* SECURITY / SHIELD — full-viewport strokes video */}
        <section className="relative min-h-screen overflow-hidden bg-black">
          <div className="absolute inset-0">
            <CredVideo
              src={`${TAP}/strokes.mp4`}
              poster={`${TAP}/strokes-th.png`}
              loop={false}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>
          <div className="tap-reveal relative z-10 mx-auto flex min-h-screen max-w-[1200px] items-center justify-end px-6 py-24 text-right md:px-10">
            <div className="max-w-xl">
              <h2 className="font-swear text-[clamp(3rem,7vw,6.875rem)] font-bold leading-[0.95]">
                engineered to
                <br />
                shield every tap
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-white/70">
                the tap to pay experience is securely designed by engineers from
                Visa and Mastercard, with Google&apos;s HCE technology ensuring
                your card data stays behind unbreakable vaults.
              </p>
            </div>
          </div>
        </section>

        {/* Whitebox cryptography continuation — cards loop */}
        <section className="relative min-h-screen overflow-hidden bg-black">
          <div className="absolute inset-0">
            <CredVideo
              src={`${TAP}/cards-loop.mp4`}
              poster={`${TAP}/cards-th.png`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/35" />
          </div>
          <div className="tap-reveal relative z-10 mx-auto flex min-h-screen max-w-[1200px] items-center px-6 py-24 md:px-10">
            <p className="max-w-lg text-[clamp(1.25rem,2.4vw,2rem)] leading-relaxed text-white/85">
              Guardsquare&apos;s DexGuard technology adds an extra layer of
              protection with whitebox cryptography and RASP tools.
              <br />
              <strong className="mt-3 block text-white">
                a tap has never felt this safe.
              </strong>
            </p>
          </div>
        </section>

        {/* POWERED BY YOUR RULES — full-viewport video */}
        <section className="relative min-h-screen overflow-hidden bg-black">
          <div className="absolute inset-0">
            <CredVideo
              src={`${TAP}/power-by-rule.mp4`}
              poster={`${TAP}/power-th.png`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-black/20" />
          </div>
          <div className="tap-reveal relative z-10 mx-auto flex min-h-screen max-w-[1200px] items-center px-6 py-24 md:px-10">
            <div className="max-w-lg">
              <h2 className="font-swear text-[clamp(3rem,7vw,6.875rem)] font-bold leading-[0.95]">
                powered by
                <br />
                your rules
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-white/70">
                your cards remain yours to be enabled, disabled, deactivated, or
                reluctantly returned to your wallet.
              </p>
            </div>
          </div>
        </section>

        {/* MAGIC UNLOCKED */}
        <section className="relative min-h-[75vh] overflow-hidden">
          <div className="absolute inset-0">
            <CredVideo
              src={`${TAP}/magic-unlocked.mp4`}
              poster={`${TAP}/magic-th.png`}
              loop={false}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />
          </div>
          <div className="tap-reveal relative z-10 mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
            <h2 className="font-swear text-[clamp(3rem,7vw,6.875rem)] font-bold leading-[0.95]">
              the magic is unlocked
              <br />
              for a few
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">
              tap to pay is currently accessible only on NFC enabled Android
              devices and NFC cards from the following bank partners. if your
              bank isn&apos;t currently on the list, don&apos;t worry. good
              things take time after all.
            </p>
            <img
              src={`${TAP}/banks.png`}
              alt="partner banks"
              className="mt-10 w-full max-w-2xl object-contain"
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-24 md:px-10 md:py-28">
          <div className="tap-reveal mx-auto max-w-3xl">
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
