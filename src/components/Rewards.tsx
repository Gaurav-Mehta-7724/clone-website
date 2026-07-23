import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Rewards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".home-rewards-copy > *", {
        scrollTrigger: { trigger: root.current, start: "top 70%" },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="home-rewards">
      <div className="home-rewards-media">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/cred/home/desktop/rewards-poster.jpg"
        >
          <source
            media="(max-width: 767px)"
            src="/cred/home/mobile/rewards.mp4"
            type="video/mp4"
          />
          <source src="/cred/home/desktop/rewards.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="home-rewards-copy">
        <h2>
          feel the odds fall
          <br />
          in your favor
        </h2>
        <p>
          unlock cashback, exclusive rewards from select brands, and special
          access to curated products and experiences.
        </p>
      </div>
    </section>
  );
}
