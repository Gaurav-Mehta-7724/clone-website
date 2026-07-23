import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import CredVideo from "../components/CredVideo";
import ScrollCanvasSequence from "../components/ScrollCanvasSequence";
import { PageShell } from "../layout/SiteLayout";

const CASH = "/cred/cash-plus";

const faqs = [
  [
    "how does CRED cash+ work?",
    "your mutual fund units are secured via Mutual Funds Central (MF Central) and pledged in favor of the lender. based on their value, the lender calculates your credit balance. you can withdraw money up to this balance while your mutual funds remain yours and continue earning returns. once repaid, your funds are fully restored.",
  ],
  [
    "how is the credit balance calculated?",
    "your credit balance is determined by a percentage of the current value of your mutual funds, typically ranging from 40% to 90%, in accordance with RBI guidelines and the internal policies of the lender.",
  ],
  [
    "what is the maximum loan amount I can avail with CRED cash+?",
    "the amount depends on the type, quantity, and value of the mutual funds secured. typically, it ranges between 40–50% for equity funds and 70–90% for debt and hybrid funds.",
  ],
  [
    "are all types of mutual funds eligible for CRED cash+?",
    "equity and debt mutual funds are eligible. ELSS funds with lock-in periods and mutual funds held in a DEMAT account are currently not supported.",
  ],
  [
    "can I take a loan against SIP investments?",
    "yes, but only accumulated units from your SIPs can be secured. new SIP units do not get automatically secured.",
  ],
  [
    "who is eligible for CRED cash+?",
    "anyone above 18 years of age with holdings in eligible schemes can apply. applicants need valid KYC as per RBI guidelines; final eligibility is subject to lender policies.",
  ],
  [
    "how is CRED cash+ different from others?",
    "CRED cash+ gives you flexibility and control. withdraw multiple times, repay with flexible EMIs, and secure only the units required. approval and credit are completely digital—no paperwork, no queues.",
  ],
];

function CashFaqs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="cash-faq">
      <div className="cash-wrap">
        <p className="cash-kicker">FREQUENTLY ASKED QUESTIONS</p>
        <div className="cash-faq-list">
          {faqs.map(([q, a], index) => (
            <article className="cash-faq-item" key={q}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                aria-expanded={open === index}
              >
                <span>{q}</span>
                <span
                  className={open === index ? "cash-plus open" : "cash-plus"}
                >
                  +
                </span>
              </button>
              <div
                className={open === index ? "cash-answer open" : "cash-answer"}
              >
                <p>{a}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CashPlusPage() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".cash-hero-copy > *", {
        opacity: 0,
        y: 35,
        duration: 1,
        stagger: 0.13,
        delay: 0.35,
        ease: "power3.out",
      });
      gsap.utils.toArray<HTMLElement>(".cash-reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 50,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 78%" },
        });
      });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".cash-demand",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        })
        .fromTo(
          ".cash-demand-copy",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1 },
        )
        .to(
          ".cash-demand-copy",
          { opacity: 0, scale: 1.06, duration: 1 },
          "+=2",
        );
    },
    { scope: root },
  );

  return (
    <PageShell>
      <div ref={root} className="cash-page">
        <style>{`
      @font-face{font-family:CashDenton;src:url('${CASH}/Denton-Regular.woff2')}@font-face{font-family:CashDenton;src:url('${CASH}/Denton-Bold.woff2');font-weight:700}
      @font-face{font-family:CashGilroy;src:url('${CASH}/Gilroy-Regular.woff2')}@font-face{font-family:CashGilroy;src:url('${CASH}/Gilroy-SemiBold.woff2');font-weight:600}
      .cash-page{background:#000;color:#fff;font-family:CashGilroy,sans-serif}.cash-page *{box-sizing:border-box}.cash-wrap{width:min(1180px,86vw);margin:auto}.cash-kicker{font-size:13px;line-height:1.3;letter-spacing:.27em;font-weight:600}
      .cash-hero{height:100vh;position:relative;overflow:hidden}.cash-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cash-hero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.14),rgba(0,0,0,.05) 60%,#000)}
      .cash-hero-copy{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:0 24px 8vh}.cash-logo{font-size:19px;font-weight:600;letter-spacing:.16em}.cash-hero-copy .cash-kicker{margin:24px 0 0;color:rgba(255,255,255,.72)}.cash-hero-copy h1{font:400 clamp(44px,6.5vw,94px)/.95 CashDenton;letter-spacing:-.045em;margin:16px 0 0}
      .cash-intro{min-height:100vh;position:relative;overflow:hidden;display:flex;align-items:center}.cash-intro img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cash-intro:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.08) 66%,rgba(0,0,0,.35))}.cash-intro-copy{position:relative;z-index:2;width:min(650px,80vw);margin-left:8vw}.cash-title{font:400 clamp(48px,6.5vw,94px)/.96 CashDenton;letter-spacing:-.045em;margin:0}.cash-body{font-size:17px;line-height:1.55;color:rgba(255,255,255,.68);max-width:560px;margin-top:28px}
      .cash-feature{min-height:100vh;position:relative;overflow:hidden;display:flex;align-items:center}.cash-feature-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cash-feature-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.83),rgba(0,0,0,.04) 70%)}.cash-copy{position:relative;z-index:2;margin-left:8vw;max-width:620px}.cash-copy.right{margin-left:auto;margin-right:8vw;text-align:right}.cash-copy h2{font:400 clamp(46px,6vw,88px)/.96 CashDenton;letter-spacing:-.045em;margin:0}.cash-copy h2 em{font-style:italic;color:#c9e36c}.cash-copy p{font-size:17px;line-height:1.55;color:rgba(255,255,255,.68);max-width:530px;margin-top:26px}.cash-copy.right p{margin-left:auto}.cash-image{position:absolute;right:0;bottom:0;width:72%;height:100%;object-fit:cover}
      .cash-demand-overlay{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;text-align:center}.cash-demand-copy{opacity:0}.cash-demand-copy h2{font:400 clamp(64px,9vw,130px)/.85 CashDenton;letter-spacing:-.055em;margin:0}.cash-demand-copy p{font-size:15px;letter-spacing:.15em;margin-top:28px;text-transform:uppercase}
      .cash-fine{min-height:100vh;display:flex;align-items:center;background:radial-gradient(circle at 72% 50%,#171717 0,#050505 42%,#000 70%)}.cash-fine-inner{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:8vw}.cash-fine h2{font:400 clamp(48px,6vw,84px)/.96 CashDenton;letter-spacing:-.045em;margin:0}.cash-fine p{font-size:16px;line-height:1.65;color:#858585}.cash-lock{width:min(260px,60%);margin:auto;display:block}
      .cash-outro{height:100vh;position:relative;overflow:hidden}.cash-outro-copy{position:absolute;z-index:2;inset:0;display:flex;align-items:flex-end;justify-content:space-between;padding:0 7vw 8vh}.cash-outro h2{font:400 clamp(48px,7vw,100px)/.94 CashDenton;letter-spacing:-.045em;margin:0}.cash-qr{display:flex;align-items:center;gap:18px;font-size:12px;letter-spacing:.15em;text-transform:uppercase}.cash-qr img{width:100px}
      .cash-faq{padding:130px 0}.cash-faq-list{margin-top:42px;border-top:1px solid #292929}.cash-faq-item{border-bottom:1px solid #292929}.cash-faq-item button{border:0;background:none;color:#fff;width:100%;display:flex;justify-content:space-between;text-align:left;padding:27px 0;font:600 18px CashGilroy;cursor:pointer}.cash-plus{font-size:28px;line-height:18px;font-weight:400;transition:.3s}.cash-plus.open{transform:rotate(45deg)}.cash-answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s}.cash-answer.open{grid-template-rows:1fr}.cash-answer p{overflow:hidden;margin:0;padding-right:80px;color:#888;font-size:15px;line-height:1.65}.cash-answer.open p{padding-bottom:30px}
      @media(max-width:700px){.cash-intro-copy,.cash-copy{margin:0 24px;width:auto}.cash-copy.right{margin:0 24px;text-align:left}.cash-copy.right p{margin-left:0}.cash-feature-shade{background:linear-gradient(180deg,rgba(0,0,0,.15),#000 88%)}.cash-feature{align-items:flex-end;padding-bottom:10vh}.cash-image{width:100%}.cash-fine-inner{grid-template-columns:1fr;text-align:center}.cash-outro-copy{align-items:center;justify-content:flex-end;flex-direction:column;text-align:center}.cash-qr{display:none}}
    `}</style>
        <section className="cash-hero">
          <CredVideo
            src={`${CASH}/hero.mp4`}
            poster={`${CASH}/hero-poster.png`}
            playInView={false}
            loop={false}
            className="cash-media"
          />
          <div className="cash-hero-copy">
            <div className="cash-logo">CRED cash+</div>
            <p className="cash-kicker">MORE WAYS TO ACCESS YOUR MONEY</p>
            <h1>
              liquidity &amp; growth.
              <br />
              get both with
            </h1>
          </div>
        </section>
        <section className="cash-intro">
          <img src={`${CASH}/intro.png`} alt="" />
          <div className="cash-intro-copy cash-reveal">
            <h1 className="cash-title">
              borrow against your
              <br />
              mutual funds.
            </h1>
            <p className="cash-body">
              leverage your mutual funds to unlock a pre-approved credit line,
              without disrupting your investments' growth.
            </p>
          </div>
        </section>
        <section className="cash-feature">
          <CredVideo src={`${CASH}/rates.mp4`} className="cash-feature-video" />
          <div className="cash-feature-shade" />
          <div className="cash-copy cash-reveal">
            <h2>
              privileged
              <br />
              interest rates
            </h2>
            <p>
              unlock exclusive interest rates tailored to your portfolio.
              starting as low as <strong>8.99%.</strong>
            </p>
          </div>
        </section>
        <section className="cash-feature">
          <img className="cash-image" src={`${CASH}/secure.png`} alt="" />
          <div className="cash-feature-shade" />
          <div className="cash-copy cash-reveal">
            <h2>
              <em>instant,</em> secure
              <br />
              credit line
            </h2>
            <p>
              your credit line is determined by the value of your eligible
              investments. withdraw any amount instantly, whenever you need it.
            </p>
          </div>
        </section>
        <ScrollCanvasSequence
          directory={`${CASH}/cash-seq`}
          frameCount={470}
          extension="jpg"
          className="cash-demand h-[500vh]"
          fit="cover"
        >
          <div className="cash-demand-overlay">
            <div className="cash-demand-copy">
              <h2>
                cash on
                <br />
                demand
              </h2>
              <p>no paperwork. no waiting line.</p>
            </div>
          </div>
        </ScrollCanvasSequence>
        <section className="cash-feature">
          <CredVideo
            src={`${CASH}/cash-in.mp4`}
            className="cash-feature-video"
          />
          <div className="cash-feature-shade" />
          <div className="cash-copy right cash-reveal">
            <h2>
              cash in without
              <br />
              cashing out
            </h2>
            <p>your funds continue to grow uninterrupted.</p>
          </div>
        </section>
        <section className="cash-feature">
          <CredVideo src={`${CASH}/reset.mp4`} className="cash-feature-video" />
          <div className="cash-feature-shade" />
          <div className="cash-copy cash-reveal">
            <h2>
              press reset <em>anytime,</em>
              <br />
              any day.
            </h2>
            <p>
              you can choose to restore or unpledge your mutual funds anytime.
              if you wish to close a borrowing early, do it at zero foreclosure
              charges.
            </p>
          </div>
        </section>
        <section className="cash-fine">
          <div className="cash-wrap cash-fine-inner cash-reveal">
            <div>
              <h2>
                our fine print is
                <br />
                written in bold.
              </h2>
              <p>
                complete transparency, always. you'll always have a clear view
                of how your limit is calculated, which funds are eligible, and
                full control over which ones you choose to leverage.
                <br />
                <br />
                all secured mutual funds are administered through MF Central and
                monitored by the lender to keep your LTV within approved limits.
                nothing happens without your nod, ever.
              </p>
            </div>
            <img className="cash-lock" src={`${CASH}/lock.png`} alt="" />
          </div>
        </section>
        <section className="cash-outro">
          <CredVideo src={`${CASH}/outro.mp4`} className="cash-media" />
          <div className="cash-outro-copy">
            <h2>
              your money.
              <br />
              still moving.
            </h2>
            <div className="cash-qr">
              <img src={`${CASH}/qr.png`} alt="download CRED" />
              <span>
                scan to
                <br />
                access cash+
              </span>
            </div>
          </div>
        </section>
        <CashFaqs />
      </div>
    </PageShell>
  );
}
