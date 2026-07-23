import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, delay: 0.15 })
        .from(".home-hero-media", { scale: 1.035, opacity: 0, duration: 1.4 })
        .from(
          ".home-hero-copy > *",
          { y: 32, opacity: 0, duration: 1, stagger: 0.14 },
          "-=0.85",
        );
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="home-hero">
      <div className="home-hero-media">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/cred/home/desktop/hero-poster.jpg"
        >
          <source
            media="(max-width: 767px)"
            src="/cred/home/mobile/hero.mp4"
            type="video/mp4"
          />
          <source src="/cred/home/desktop/hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="home-hero-copy">
        <h1>
          crafted for the
          <br />
          creditworthy
        </h1>
        <p>
          CRED is a members-only club that enables the
          <br />
          trustworthy to make financial progress
        </p>
      </div>
    </section>
  );
}
