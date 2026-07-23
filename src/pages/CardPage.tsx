import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import CredVideo from "../components/CredVideo";
import ScrollCanvasSequence from "../components/ScrollCanvasSequence";
import { PageShell } from "../layout/SiteLayout";

const CARD = "/cred/card";

const useCases = [
  {
    image: "usecase-1.png",
    title: "wherever you shop",
    body: "get rewarded, whether you're shopping online or at your favorite store.",
  },
  {
    image: "usecase-2.png",
    title: "whatever you buy",
    body: "make every indulgence count. earn reward points on every spend via CRED and outside it.",
  },
  {
    image: "usecase-3.png",
    title: "wherever you go",
    body: "scan & pay any QR code, no matter where you are when the whim strikes.",
  },
];

const privileges = [
  {
    image: "hotel.png",
    title: "curated stays on CRED hotels",
    body: "redeem your points on hotels booked via CRED. 1 point = ₹1.",
  },
  {
    image: "flight.png",
    title: "flights, powered by your points",
    body: "access an exclusive flight booking experience on CRED, and redeem your points for free flights. 1 point = ₹1.",
  },
  {
    image: "merchants.png",
    title: "pay with points",
    body: "redeem your points on 500+ CRED merchants, including Flipkart, Myntra, Zomato, and more. 1 point = ₹1.",
  },
];

export default function CardPage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".card-hero-copy > *", {
        opacity: 0,
        y: 34,
        duration: 1.15,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".card-reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 55,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 82%" },
        });
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".card-main-sequence",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
          },
        })
        .fromTo(".sequence-label", { opacity: 1 }, { opacity: 0, duration: 1 })
        .fromTo(
          ".sequence-design",
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 1 },
        )
        .to(".sequence-design", { opacity: 0, y: -30, duration: 1 }, "+=1")
        .fromTo(
          ".sequence-final",
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 1 },
        );

      gsap.to(".card-art", {
        rotateY: 8,
        rotateX: -5,
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: ".card-cta",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    },
    { scope: root },
  );

  return (
    <PageShell>
      <div ref={root} className="overflow-clip bg-[#070d17] text-white">
        <section className="relative min-h-screen overflow-hidden">
          <CredVideo
            src={`${CARD}/hero.mp4`}
            poster={`${CARD}/hero-poster.png`}
            playInView={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070d17]/65 via-transparent to-[#070d17]" />
          <div className="card-hero-copy relative z-10 flex min-h-screen flex-col items-center justify-end px-6 pb-[11vh] pt-28 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[.44em] text-white/55">
              CRED · INDUSIND BANK · RUPAY
            </p>
            <h1 className="mt-6 max-w-5xl font-serif text-[clamp(3.4rem,8.8vw,8.5rem)] uppercase leading-[.86] tracking-[-.045em]">
              a reflection
              <br />
              of clarity
            </h1>
          </div>
        </section>

        <ScrollCanvasSequence
          directory={`${CARD}/sequence`}
          frameCount={491}
          extension="jpg"
          className="card-main-sequence h-[500vh]"
          fit="cover"
          scrub={0.55}
        >
          <div className="pointer-events-none relative z-10 h-full">
            <p className="sequence-label absolute left-1/2 top-[12vh] -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.48em] text-white/55">
              clarity. cast in metal.
            </p>
            <div className="sequence-design absolute left-[7vw] top-[18vh] max-w-lg opacity-0">
              <h2 className="font-serif text-[clamp(3.1rem,6.3vw,6.4rem)] leading-[.88]">
                designed to
                <br />
                outlast time.
              </h2>
              <p className="mt-7 max-w-md text-[14px] leading-[1.7] text-white/55 md:text-[17px]">
                a design that&apos;s timeless, honest, and precise; so that it
                feels right in your hand today, tomorrow, and for as long as you
                carry it.
              </p>
            </div>
            <div className="sequence-final absolute bottom-[10vh] left-1/2 w-full max-w-3xl -translate-x-1/2 px-6 text-center opacity-0">
              <p className="font-serif text-[clamp(2.7rem,5.7vw,5.8rem)] leading-[.92]">
                made with clarity.
                <br />
                made for you.
              </p>
            </div>
          </div>
        </ScrollCanvasSequence>

        <section
          className="relative flex min-h-screen items-center bg-cover bg-center px-6 py-28 md:px-12"
          style={{ backgroundImage: `url(${CARD}/intro-bg.svg)` }}
        >
          <div className="card-reveal mx-auto w-full max-w-[1180px]">
            <h2 className="max-w-4xl font-serif text-[clamp(4rem,10vw,10rem)] leading-[.8] tracking-[-.055em]">
              it pays
              <br />
              to be you
            </h2>
            <div className="mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
              <p className="text-[15px] font-medium leading-[1.7] text-white/55 md:text-[18px]">
                you don&apos;t need a card that promises the good life. you need
                one that keeps up with yours. this one&apos;s designed to reward
                your life, just as you live it.
              </p>
              <p className="text-[15px] font-semibold leading-[1.7] text-white/90 md:text-[18px]">
                meet a credit card that&apos;s an embodiment of clarity.
                <br />
                in form and function.
              </p>
            </div>
          </div>
        </section>

        <section
          className="bg-cover bg-center px-6 py-28 md:px-12 md:py-40"
          style={{ backgroundImage: `url(${CARD}/usecase-bg.svg)` }}
        >
          <div className="mx-auto max-w-[1280px]">
            <h2 className="card-reveal font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[.88]">
              earn with every spend
            </h2>
            <div className="mt-16 grid gap-6 lg:grid-cols-3">
              {useCases.map((item, index) => (
                <article
                  key={item.title}
                  className="card-reveal group relative min-h-[70vh] overflow-hidden border border-white/10 bg-[#07101b]"
                >
                  <img
                    src={`${CARD}/${item.image}`}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                    <p className="mb-4 text-[10px] font-semibold tracking-[.35em] text-white/40">
                      0{index + 1}
                    </p>
                    <h3 className="font-serif text-[clamp(2.4rem,3.7vw,4rem)] leading-[.92]">
                      {item.title}
                    </h3>
                    <p className="mt-5 max-w-sm text-[14px] leading-[1.65] text-white/55">
                      {item.body}
                    </p>
                    {index === 2 && (
                      <div className="mt-7 flex items-center gap-4 text-[10px] uppercase tracking-[.3em] text-white/45">
                        powered by
                        <img
                          src={`${CARD}/rupay.png`}
                          alt="RuPay"
                          className="h-7 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative min-h-[130vh] bg-cover bg-center"
          style={{ backgroundImage: `url(${CARD}/rewards-bg.svg)` }}
        >
          <div className="sticky top-0 grid min-h-screen items-center gap-10 overflow-hidden px-6 py-24 md:grid-cols-2 md:px-12 lg:px-[7vw]">
            <div className="card-reveal relative z-10 max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[.36em] text-white/40">
                every spend returns the favour
              </p>
              <h2 className="mt-5 font-serif text-[clamp(4rem,8vw,8rem)] leading-[.82]">
                all desires
                <br />
                pay back
              </h2>
              <p className="mt-7 max-w-lg text-[15px] leading-[1.7] text-white/55">
                earn 5 points for every ₹100 spent on all major shopping sites
                and transactions within CRED.
              </p>
              <div className="mt-10 flex items-end gap-7">
                <span className="font-serif text-[clamp(5rem,10vw,9rem)] leading-none">
                  5%
                </span>
                <span className="pb-3 text-[13px] font-semibold uppercase tracking-[.2em] text-white/55">
                  back on every spend
                </span>
              </div>
              <p className="mt-4 text-[10px] text-white/30">*T&amp;C apply</p>
            </div>
            <CredVideo
              src={`${CARD}/shopping.mp4`}
              poster={`${CARD}/shopping-poster.png`}
              className="mx-auto max-h-[78vh] w-full object-contain"
            />
          </div>
        </section>

        <section
          className="bg-cover bg-center px-6 py-28 md:px-12 md:py-40"
          style={{ backgroundImage: `url(${CARD}/privileges-bg.svg)` }}
        >
          <div className="mx-auto max-w-[1280px]">
            <h2 className="card-reveal max-w-4xl font-serif text-[clamp(3.5rem,7.3vw,7.2rem)] leading-[.88]">
              turn your points
              <br />
              into privileges
            </h2>
            <div className="mt-16 flex snap-x gap-6 overflow-x-auto pb-6">
              {privileges.map((item) => (
                <article
                  key={item.title}
                  className="card-reveal relative min-h-[620px] min-w-[86vw] snap-center overflow-hidden border border-white/10 bg-[#08101b] md:min-w-[440px]"
                >
                  <img
                    src={`${CARD}/${item.image}`}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                    <h3 className="font-serif text-[clamp(2.5rem,4vw,4.2rem)] leading-[.92]">
                      {item.title}
                    </h3>
                    <p className="mt-5 text-[14px] leading-[1.65] text-white/55">
                      {item.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative min-h-screen overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${CARD}/security-bg.svg)` }}
        >
          <CredVideo
            src={`${CARD}/security.mp4`}
            poster={`${CARD}/security-poster.png`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070d17]/90 via-[#070d17]/35 to-transparent" />
          <div className="card-reveal relative z-10 mx-auto flex min-h-screen max-w-[1280px] items-center px-6 py-28 md:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[.35em] text-white/40">
                in partnership with IndusInd Bank
              </p>
              <h2 className="mt-6 font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[.87]">
                peace of mind is priceless.
                <br />
                for you, it&apos;s free.
              </h2>
              <p className="mt-8 max-w-xl text-[14px] leading-[1.75] text-white/55 md:text-[16px]">
                IndusInd Bank&apos;s Total Protect program safeguards you for an
                amount equal to your credit limit — whether your card is lost,
                stolen, or compromised online.
                <br />
                <br />
                it includes protection against unauthorised transactions and
                counterfeit fraud.
              </p>
            </div>
          </div>
        </section>

        <section
          className="card-cta relative min-h-screen overflow-hidden bg-cover bg-center px-6 py-28"
          style={{ backgroundImage: `url(${CARD}/cta-bg.svg)` }}
        >
          <div className="mx-auto flex min-h-[75vh] max-w-[1280px] flex-col items-center justify-center text-center">
            <div className="[perspective:1200px]">
              <img
                src={`${CARD}/card.png`}
                alt="CRED IndusInd Bank RuPay credit card"
                className="card-art mx-auto w-full max-w-[600px] [transform-style:preserve-3d]"
              />
            </div>
            <div className="card-reveal mt-12">
              <h2 className="font-serif text-[clamp(3.2rem,7vw,7rem)] leading-[.88]">
                this piece of art belongs in your wallet
              </h2>
              <p className="mt-7 text-[15px] text-white/55">
                we&apos;ll notify you when you can apply for the card.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
