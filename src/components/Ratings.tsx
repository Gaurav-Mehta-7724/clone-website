import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Ratings() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".rt-el", {
        scrollTrigger: { trigger: root.current, start: "top 70%" },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section id="download" ref={root} className="home-ratings">
      <div className="home-ratings-inner">
        <div className="home-ratings-copy">
          <p className="rt-el home-eyebrow">TRUSTED BY 15M MEMBERS</p>
          <h2 className="rt-el">
            the proof
            <br />
            writes itself
          </h2>
        </div>

        <div className="rt-el home-rating-pair">
          <StoreRating label="APP STORE" />
          <StoreRating label="PLAY STORE" />
        </div>
      </div>
    </section>
  );
}

function StoreRating({ label }: { label: string }) {
  return (
    <div>
      <img src="/cred/home/rating-stars.png" alt="" />
      <p className="rating-score">
        4.8<span>/5</span>
      </p>
      <p className="rating-label">{label}</p>
    </div>
  );
}
