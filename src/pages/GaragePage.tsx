import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import CredVideo from "../components/CredVideo";
import ScrollCanvasSequence from "../components/ScrollCanvasSequence";
import { PageShell } from "../layout/SiteLayout";

const GARAGE = "/cred/garage";

const policies = [
  {
    image: "policy-1.png",
    title: (
      <>
        unlock
        <br />
        handpicked
        <br />
        policies
      </>
    ),
    description:
      "unlock personalized policy recommendations for your cars. it's time your car experienced the perks of being a CRED member.",
    background:
      "radial-gradient(70% 70% at 50% 100%, rgba(58,58,58,.88), rgba(0,0,0,0) 70%), #000",
  },
  {
    image: "policy-2.png",
    title: (
      <>
        earn member
        <br />
        privileges
      </>
    ),
    description:
      "get access to members-only discounts on your insurance premium, among other perks.",
    background:
      "radial-gradient(80% 65% at 0% 55%, rgba(55,55,55,.85), rgba(0,0,0,0) 72%), #000",
  },
  {
    image: "policy-3.png",
    title: (
      <>
        make and
        <br />
        track claims
      </>
    ),
    description:
      "file your insurance claim and track its progress. experience a hassle-free claims process from start to finish.",
    background:
      "radial-gradient(85% 75% at 90% 100%, rgba(55,55,55,.82), rgba(0,0,0,0) 72%), #000",
  },
];

export default function GaragePage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".garage-hero-copy > *", {
        opacity: 0,
        y: 34,
        duration: 1.15,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".garage-reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 46,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 82%" },
        });
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".garage-track-sequence",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        })
        .fromTo(
          ".track-copy-one",
          { opacity: 1 },
          { opacity: 0, y: -35, duration: 1 },
        )
        .fromTo(
          ".track-copy-two",
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 1 },
        )
        .to(".track-copy-two", { opacity: 0, y: -35, duration: 1 }, "+=.8")
        .fromTo(
          ".track-copy-three",
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 1 },
        );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".garage-big-sequence",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
          },
        })
        .fromTo(".big-copy-one", { opacity: 1 }, { opacity: 0, duration: 1 })
        .fromTo(".big-copy-two", { opacity: 0 }, { opacity: 1, duration: 1 })
        .to(".big-copy-two", { opacity: 0, duration: 1 }, "+=.7")
        .fromTo(".big-copy-three", { opacity: 0 }, { opacity: 1, duration: 1 });
    },
    { scope: root },
  );

  return (
    <PageShell>
      <div ref={root} className="overflow-clip bg-black text-white">
        <section className="relative min-h-screen overflow-hidden bg-black">
          <CredVideo
            src={`${GARAGE}/hero.mp4`}
            poster={`${GARAGE}/track/1000.png`}
            playInView={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/5 to-black/45" />
          <div className="garage-hero-copy relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-16 pt-28 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.42em] text-white/65">
              CRED GARAGE
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3.4rem,9vw,8.8rem)] leading-[.82] tracking-[-.055em]">
              every car deserves
              <br />
              its own space
            </h1>
            <p className="mt-8 max-w-lg text-[13px] font-medium leading-[1.7] tracking-[.04em] text-white/65 md:text-[16px]">
              manage, maintain, and obsess over your vehicles.
              <br className="hidden md:block" /> all in one space.
            </p>
          </div>
        </section>

        <ScrollCanvasSequence
          directory={`${GARAGE}/track`}
          frameCount={162}
          extension="png"
          className="garage-track-sequence h-[420vh]"
          fit="cover"
          scrub={0.5}
        >
          <div className="pointer-events-none relative z-10 h-full">
            <div className="track-copy-one absolute left-[7vw] top-[17vh] max-w-md">
              <p className="text-[11px] font-semibold uppercase tracking-[.35em] text-white/45">
                your cars. one space.
              </p>
              <h2 className="mt-5 font-serif text-[clamp(3rem,6.4vw,6.5rem)] leading-[.9]">
                know your car
                <br />
                inside out
              </h2>
            </div>
            <div className="track-copy-two absolute right-[7vw] top-[20vh] max-w-md text-right opacity-0">
              <h2 className="font-serif text-[clamp(2.8rem,5.7vw,5.8rem)] leading-[.92]">
                keep every
                <br />
                detail close
              </h2>
              <p className="mt-6 text-[14px] leading-[1.65] text-white/55">
                documents, challans, FASTag, service history and more — right
                where they belong.
              </p>
            </div>
            <div className="track-copy-three absolute bottom-[12vh] left-1/2 max-w-lg -translate-x-1/2 text-center opacity-0">
              <h2 className="font-serif text-[clamp(2.8rem,6vw,6rem)] leading-[.92]">
                built for everything
                <br />
                you drive
              </h2>
            </div>
          </div>
        </ScrollCanvasSequence>

        <ScrollCanvasSequence
          directory={`${GARAGE}/big`}
          frameCount={275}
          extension="jpg"
          className="garage-big-sequence h-[520vh]"
          fit="cover"
          scrub={0.55}
        >
          <div className="pointer-events-none relative z-10 h-full">
            <div className="big-copy-one absolute left-[7vw] top-[16vh] max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[.35em] text-white/45">
                one dashboard. complete clarity.
              </p>
              <h2 className="mt-5 font-serif text-[clamp(3rem,6.4vw,6.4rem)] leading-[.9]">
                stay ahead of
                <br />
                every deadline
              </h2>
            </div>
            <div className="big-copy-two absolute bottom-[12vh] right-[7vw] max-w-lg text-right opacity-0">
              <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] leading-[.92]">
                maintain.
                <br />
                without the effort.
              </h2>
            </div>
            <div className="big-copy-three absolute left-[7vw] top-[16vh] max-w-lg opacity-0">
              <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] leading-[.92]">
                your car&apos;s story.
                <br />
                always up to date.
              </h2>
            </div>
          </div>
        </ScrollCanvasSequence>

        <section className="bg-black">
          <div className="garage-reveal mx-auto max-w-[1200px] px-6 pb-16 pt-28 text-center md:px-10 md:pb-24 md:pt-40">
            <p className="text-[11px] font-semibold uppercase tracking-[.35em] text-white/40">
              insurance, upgraded
            </p>
            <h2 className="mt-6 font-serif text-[clamp(3rem,7vw,7rem)] leading-[.9]">
              protection that
              <br />
              keeps up
            </h2>
          </div>
          {policies.map((policy, index) => (
            <article
              key={policy.image}
              className="sticky top-0 min-h-screen overflow-hidden border-t border-white/5"
              style={{ background: policy.background, zIndex: index + 1 }}
            >
              <div className="mx-auto grid min-h-screen max-w-[1320px] items-center gap-4 px-6 pt-24 md:grid-cols-2 md:px-12">
                <div className="garage-reveal relative z-10 max-w-xl pb-10 md:pb-0">
                  <p className="mb-5 text-[10px] font-semibold tracking-[.35em] text-white/35">
                    0{index + 1}
                  </p>
                  <h3 className="font-serif text-[clamp(3.2rem,6.7vw,7rem)] leading-[.86]">
                    {policy.title}
                  </h3>
                  <p className="mt-7 max-w-md text-[14px] font-medium leading-[1.7] text-white/55 md:text-[17px]">
                    {policy.description}
                  </p>
                </div>
                <img
                  src={`${GARAGE}/${policy.image}`}
                  alt=""
                  className="mx-auto max-h-[72vh] w-full object-contain object-bottom"
                />
              </div>
            </article>
          ))}
        </section>

        <section className="relative min-h-screen overflow-hidden">
          <CredVideo
            src={`${GARAGE}/enter.mp4`}
            poster={`${GARAGE}/big/1274.jpg`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35" />
          <div className="garage-reveal relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
            <h2 className="font-serif text-[clamp(3.5rem,9vw,9rem)] leading-[.85]">
              park your cars
              <br />
              where they belong
            </h2>
            <a
              href="https://app.cred.club/"
              target="_blank"
              rel="noreferrer"
              className="mt-12 border border-white/70 bg-white px-8 py-4 text-[11px] font-bold tracking-[.25em] text-black transition hover:bg-transparent hover:text-white"
            >
              ENTER CRED GARAGE
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
