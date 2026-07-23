import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".final-el", {
        scrollTrigger: { trigger: root.current, start: "top 65%" },
        y: 48,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="home-final">
      <div className="home-final-inner">
        <div className="home-final-spacer" />
        <div className="home-final-copy">
          <h2 className="final-el">
            not everyone
            <br />
            gets it
          </h2>
          <p className="final-el">
            like all good things in life, earning a CRED membership is not easy;
            but the possibility of unlocking a greater future makes the effort
            worthwhile.
          </p>

          <a href="#download" className="final-el home-download">
            <img src="/cred/home/desktop/qr.png" alt="" />
            <span>
              download
              <br />
              <span className="font-bold">CRED</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
