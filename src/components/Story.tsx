import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMemo, useRef } from "react";

const COPY =
  "the story of CRED begins with trust. we believe individuals who've proven their trustworthiness deserve better: better experiences, better rewards, better rules. this is the status quo we're building. make it to the club, and experience the ascension yourself.";

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const words = useMemo(() => COPY.split(" "), []);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>(".story-word");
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
    <section ref={root} className="home-story">
      <div className="home-story-inner">
        <p className="home-eyebrow">NOT EVERYONE MAKES IT IN.</p>
        <p className="home-story-copy">
          {words.map((word, i) => (
            <span className="story-word" key={`${word}-${i}`}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
