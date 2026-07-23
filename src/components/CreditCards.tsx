import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function CreditCards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".home-cc-copy > *", {
        scrollTrigger: { trigger: root.current, start: "top 70%" },
        x: -36,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".home-cc-video", {
        scrollTrigger: { trigger: root.current, start: "top 65%" },
        x: 40,
        opacity: 0,
        duration: 1.15,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="home-cc">
      <div className="home-cc-video">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/cred/home/desktop/ccbp-poster.jpg"
        >
          <source
            media="(max-width: 767px)"
            src="/cred/home/mobile/ccbp.mp4"
            type="video/mp4"
          />
          <source src="/cred/home/desktop/ccbp.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="home-cc-copy">
        <h2>
          do more with
          <br />
          your credit cards
        </h2>
        <p>
          manage your credit cards better and improve your credit score: receive
          payment
          <br className="desktop-copy" /> reminders, uncover hidden fees, get
          spending insights, and discover ways to maximize
          <br className="desktop-copy" />
          card benefits.
        </p>
      </div>
    </section>
  );
}
