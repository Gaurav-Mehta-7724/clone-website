import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMemo, useRef } from "react";

const COPY =
  "all your personal data and transactions are encrypted and secured. there's no room for mistakes because we didn't leave any.";

export default function Security() {
  const root = useRef<HTMLElement>(null);
  const words = useMemo(() => COPY.split(" "), []);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>(".sec-word");
      gsap.set(els, { color: "#333333" });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top-=400px top",
            end: "bottom+=300px bottom",
            scrub: 0.1,
          },
        })
        .set(els, { color: "#ffffff", stagger: 0.5 }, 0.1);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  return (
    <section ref={root} className="home-security">
      <div className="home-security-inner">
        <img src="/cred/home/datasafe.png" alt="" />
        <p className="home-eyebrow">
          YOUR DATA ISN&apos;T OUR BUSINESS. KEEPING IT SAFE IS.
        </p>
        <p className="home-security-copy">
          {words.map((word, i) => (
            <span className="sec-word" key={`${word}-${i}`}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
