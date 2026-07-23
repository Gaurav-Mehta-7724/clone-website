import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const products = [
  [
    "scan-n-pay.png",
    "snp-logo-final.png",
    "scan & pay",
    "any UPI QR",
    "/pay-via-upi",
  ],
  [
    "cc-on-upi.png",
    "rupay-logo-final.png",
    "UPI payments.",
    "on credit.",
    "/upi-on-credit",
  ],
  [
    "tap-n-pay.png",
    "tnp-logo-final.png",
    "tap your phone.",
    "pay on credit.",
    "/tap",
  ],
  [
    "p2p.png",
    "p2p-logo-final.png",
    "send money to",
    "any UPI app",
    "/pay-via-upi",
  ],
  [
    "garage.png",
    "garage-logo-final.png",
    "manage your",
    "cars' vitals",
    "/garage",
  ],
] as const;

export default function Upgrades() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".up-title", {
        scrollTrigger: { trigger: root.current, start: "top 75%" },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".up-item", {
        scrollTrigger: { trigger: ".up-row", start: "top 80%" },
        y: 50,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <section id="upgrades" ref={root} className="home-upgrades">
      <div className="home-upgrades-heading">
        <h2 className="up-title">
          upgrade your life.
          <br />
          bit by bit.
        </h2>
      </div>

      <div className="up-row">
        {products.map(([image, logo, line1, line2, href]) => (
          <article
            key={image}
            className="up-item"
            style={{ backgroundImage: `url(/cred/home/desktop/${image})` }}
          >
            <img
              src={`/cred/home/desktop/${logo}`}
              alt=""
              className="up-logo"
            />
            <h3>
              {line1}
              <br />
              {line2}
            </h3>
            <a href={href}>
              Know more <span aria-hidden>→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
