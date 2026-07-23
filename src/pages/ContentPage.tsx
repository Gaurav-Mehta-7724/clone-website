import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import type { PageContent } from "../data/site";
import { assets } from "../assets";
import { PageShell } from "../layout/SiteLayout";

export default function ContentPage({ page }: { page: PageContent }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".pg-anim", {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });
    },
    { scope: root, dependencies: [page.path] },
  );

  return (
    <PageShell>
      <article
        ref={root}
        className="bg-black px-6 pb-24 pt-28 md:px-10 md:pt-32"
      >
        <div className="mx-auto max-w-4xl">
          {page.eyebrow ? (
            <p className="pg-anim text-[11px] font-semibold tracking-[0.28em] text-white/50">
              {page.eyebrow}
            </p>
          ) : null}

          <h1 className="pg-anim mt-5 whitespace-pre-line font-serif text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05] text-white">
            {page.headline}
          </h1>

          {page.subhead ? (
            <p className="pg-anim mt-7 max-w-2xl text-[15px] leading-relaxed text-white/55 md:text-[17px]">
              {page.subhead}
            </p>
          ) : null}

          {page.cta ? (
            <a
              href="#download"
              className="pg-anim mt-10 inline-flex items-center gap-3 border border-white/60 px-3 py-2.5 text-sm transition hover:bg-white hover:text-black"
            >
              <img
                src={assets.qr}
                alt=""
                className="h-10 w-10 object-contain"
              />
              <span>
                {page.cta}
                <span className="mt-0.5 block text-[11px] tracking-wide opacity-70">
                  download CRED
                </span>
              </span>
            </a>
          ) : null}

          <div className="mt-16 space-y-12 border-t border-white/10 pt-12">
            {page.sections.map((section) => (
              <section key={section.heading} className="pg-anim max-w-2xl">
                <h2 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
                  {section.heading}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-white/55">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>
    </PageShell>
  );
}
