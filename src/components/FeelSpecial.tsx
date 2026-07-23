import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function FeelSpecial() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".feel-el", {
        scrollTrigger: { trigger: root.current, start: "top 70%" },
        y: 50,
        opacity: 0,
        duration: 1.15,
        stagger: 0.16,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-black px-6 py-32 md:py-40"
    >
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="feel-el font-serif text-[clamp(2.5rem,6.8vw,5.4rem)] leading-[1.05] text-white">
          all that you deserve.
          <br />
          and some more.
        </h2>
        <p className="feel-el mx-auto mt-8 max-w-xl text-[14px] leading-relaxed text-white/55 md:text-[16px]">
          if you&apos;re a CRED member, you&apos;re already a step ahead. every
          experience you unlock takes you higher up the pedestal.
        </p>
      </div>
    </section>
  );
}
