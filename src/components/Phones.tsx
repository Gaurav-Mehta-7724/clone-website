import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Phones() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".home-phones-video", {
        scrollTrigger: { trigger: root.current, start: "top 75%" },
        yPercent: 14,
        scale: 0.96,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="home-phones">
      <div className="home-phones-video">
        <video
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster="/cred/home/desktop/phone-ticker-poster.jpg"
        >
          <source
            media="(max-width: 767px)"
            src="/cred/home/mobile/phone-ticker.mp4"
            type="video/mp4"
          />
          <source src="/cred/home/desktop/phone-ticker.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="home-phones-copy">
        <h2 className="desktop-copy">
          all that you deserve.
          <br />
          and some more.
        </h2>
        <h2 className="mobile-copy">
          all that you
          <br />
          deserve. and
          <br />
          some more.
        </h2>
        <p>
          if you&apos;re a CRED member, you&apos;re already a step ahead. every
          <br className="desktop-copy" /> experience you unlock takes you higher
          up the pedestal.
        </p>
      </div>
    </section>
  );
}
