import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import CredVideo from "../components/CredVideo";
import ScrollCanvasSequence from "../components/ScrollCanvasSequence";
import { PageShell } from "../layout/SiteLayout";

const MONEY = "/cred/money";

const featureCopy = [
  [
    "all accounts, accounted for.",
    "take the shortcut. switch to a single view of your transactions and bank balances across all your accounts.",
  ],
  [
    "tomorrow's wealth, tracked today.",
    "see where your pension corpus stands today, how it has grown, and where it is headed, without multiple logins.",
  ],
  [
    "mutual funds, in full view.",
    "see daily changes at a glance, track long-term XIRR, and study growth charts of your mutual funds. your portfolio's story, told securely and without noise.",
  ],
  [
    "equities, without the blind spots.",
    "track your stocks and EPF holdings across platforms in one place. benchmark your growth against the market with real-time clarity.",
  ],
];

const faqs = [
  [
    "unlocking access to CRED money",
    "good things come to those who wait, and CRED money is no exception. currently, access is limited to a select group of members, but patience will bring it to you soon. in the meantime, you can also request an invite from a member with access.",
  ],
  [
    "how does CRED money work?",
    "CRED money is built on RBI's account aggregator (AA) framework. with your consent, Finvu, our AA partner, consolidates data from your banks and transfers it directly to CRED money. your data becomes insights that help align your financial behaviors with what you truly want.",
  ],
  [
    "what is an account aggregator?",
    "account aggregators are RBI-regulated entities that allow you to share your financial information securely and privately. they cannot share your data without your consent. they are also data-blind, meaning they cannot read or store your data.",
  ],
  [
    "which banks are currently supported on CRED money?",
    "CRED money supports leading institutions including HDFC, ICICI, Axis, Bank of Baroda, IDFC, Federal, Yes Bank, PNB, Kotak Mahindra and IndusInd Bank, with more being added.",
  ],
  [
    "can I link multiple bank accounts at the same time?",
    "absolutely. CRED money gives you a centralized view across accounts, so you can view balances, track transactions, and receive updates on dues paid through those accounts.",
  ],
  [
    "can I revoke my consent at any time?",
    "yes. revoking consent stops the flow of bank data to CRED money. CRED is mandated to delete your data once consent expires or is revoked.",
  ],
  [
    "how secure is my data?",
    "our Account Aggregator partners retrieve bank data securely and keep it encrypted. the AA framework ensures your data is controlled solely by you, backed by stringent security measures and regular audits.",
  ],
];

function Faqs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="money-faq">
      <div className="money-wrap">
        <p className="money-kicker">FREQUENTLY ASKED QUESTIONS</p>
        <div className="money-faq-list">
          {faqs.map(([question, answer], index) => (
            <article key={question} className="money-faq-item">
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                aria-expanded={open === index}
              >
                <span>{question}</span>
                <span className={open === index ? "money-x open" : "money-x"}>
                  +
                </span>
              </button>
              <div
                className={
                  open === index ? "money-answer open" : "money-answer"
                }
              >
                <p>{answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MoneyPage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".money-hero-copy > *", {
        opacity: 0,
        y: 32,
        stagger: 0.13,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.35,
      });
      gsap.utils.toArray<HTMLElement>(".money-reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 45,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 78%" },
        });
      });
      const featureTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".money-features",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      featureCopy.forEach((_, index) => {
        const selector = `.money-feature-${index}`;
        featureTimeline
          .fromTo(selector, { opacity: 0 }, { opacity: 1, duration: 1 })
          .to(selector, { opacity: 0, duration: 1 }, "+=1.1");
      });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".money-gold",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        })
        .fromTo(".money-gold-copy", { opacity: 0 }, { opacity: 1, duration: 1 })
        .to(".money-gold-copy", { opacity: 0, duration: 1 }, "+=1.3")
        .fromTo(".money-fd-copy", { opacity: 0 }, { opacity: 1, duration: 1 })
        .to(".money-fd-copy", { opacity: 0, duration: 1 }, "+=1.5");
    },
    { scope: root },
  );

  return (
    <PageShell>
      <div ref={root} className="money-page">
        <style>{`
          @font-face{font-family:MoneyDenton;src:url('${MONEY}/Denton-Regular.woff2')}@font-face{font-family:MoneyDenton;src:url('${MONEY}/Denton-Bold.woff2');font-weight:700}
          @font-face{font-family:MoneyGilroy;src:url('${MONEY}/Gilroy-Regular.woff2')}@font-face{font-family:MoneyGilroy;src:url('${MONEY}/Gilroy-SemiBold.woff2');font-weight:600}
          .money-page{background:#000;color:#fff;font-family:MoneyGilroy,sans-serif}.money-page *{box-sizing:border-box}.money-wrap{width:min(1180px,86vw);margin:auto}
          .money-hero{height:100vh;position:relative;overflow:hidden}.money-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.money-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.08) 55%,#000)}
          .money-hero-copy{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 24px 8vh;text-align:center}.money-logo{font-size:20px;letter-spacing:.38em;font-weight:600}.money-ticker{display:flex;gap:20px;margin-top:24px;font-size:13px;letter-spacing:.28em;font-weight:600;opacity:.85}
          .money-intro{min-height:90vh;display:flex;align-items:center;text-align:center}.money-kicker{font-size:13px;line-height:1.3;letter-spacing:.27em;font-weight:600}.money-title{font-family:MoneyDenton,serif;font-size:clamp(50px,7.2vw,108px);font-weight:400;line-height:.98;letter-spacing:-.045em;margin:30px auto 0}.money-intro .money-title{max-width:1050px}.money-body{font-size:clamp(16px,1.35vw,20px);line-height:1.55;color:rgba(255,255,255,.68);max-width:620px;margin:32px auto 0}
          .money-overlay{position:absolute;inset:0;z-index:2;pointer-events:none}.money-feature-copy{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 8vw;opacity:0}.money-feature-copy h2,.money-product h2{font-family:MoneyDenton,serif;font-weight:400;white-space:pre-line;font-size:clamp(42px,5.3vw,76px);line-height:1;letter-spacing:-.035em;max-width:550px}.money-feature-copy p{width:340px;font-size:16px;line-height:1.55;color:rgba(255,255,255,.72)}
          .money-product{position:absolute;left:8vw;top:50%;transform:translateY(-50%);max-width:690px;opacity:0}.money-product .money-kicker{margin-bottom:24px}.money-product h2{margin:0}.money-product p{max-width:650px;margin-top:26px;font-size:16px;line-height:1.55;color:rgba(255,255,255,.72)}
          .money-privacy{min-height:100vh;display:flex;align-items:center;text-align:center;background:radial-gradient(circle at 50% 43%,#191a14 0,#090909 42%,#000 70%)}.money-seal{width:94px;margin:0 auto 26px}.money-privacy h2{font-family:MoneyDenton,serif;font-size:clamp(42px,5.8vw,84px);line-height:1;letter-spacing:-.04em;font-weight:400;max-width:900px;margin:auto}
          .money-faq{padding:130px 0}.money-faq-list{margin-top:42px;border-top:1px solid #292929}.money-faq-item{border-bottom:1px solid #292929}.money-faq-item button{appearance:none;border:0;background:none;color:#fff;width:100%;display:flex;justify-content:space-between;text-align:left;padding:27px 0;font:600 18px MoneyGilroy;cursor:pointer}.money-x{font-size:28px;line-height:18px;font-weight:400;transition:.3s}.money-x.open{transform:rotate(45deg)}.money-answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s}.money-answer.open{grid-template-rows:1fr}.money-answer p{overflow:hidden;margin:0;padding-right:80px;color:#888;font-size:15px;line-height:1.65}.money-answer.open p{padding-bottom:30px}
          .money-cta{height:100vh;position:relative;overflow:hidden}.money-cta-copy{position:absolute;z-index:2;inset:0;display:flex;align-items:flex-end;justify-content:space-between;padding:0 7vw 8vh}.money-cta h2{font:400 clamp(48px,7vw,100px)/.94 MoneyDenton;letter-spacing:-.045em;margin:0}.money-qr{display:flex;align-items:center;gap:18px;font-size:12px;letter-spacing:.18em;text-transform:uppercase}.money-qr img{width:100px}
          @media(max-width:700px){.money-ticker{gap:9px;font-size:8px}.money-feature-copy{justify-content:flex-end;flex-direction:column;padding:0 25px 12vh;text-align:center}.money-feature-copy p{width:auto}.money-product{left:24px;right:24px;text-align:center}.money-product h2{font-size:42px}.money-cta-copy{justify-content:flex-end;align-items:center;flex-direction:column;text-align:center}.money-qr{display:none}}
        `}</style>
        <section className="money-hero">
          <CredVideo
            src={`${MONEY}/hero.mp4`}
            poster={`${MONEY}/hero-poster.jpg`}
            playInView={false}
            loop={false}
            className="money-bg"
          />
          <div className="money-shade" />
          <div className="money-hero-copy">
            <div className="money-logo">CRED money</div>
            <div className="money-ticker">
              <span>BANK BALANCE</span>
              <span>MF</span>
              <span>STOCKS</span>
              <span>NPS</span>
              <span>FD</span>
              <span>GOLD</span>
            </div>
          </div>
        </section>
        <section className="money-intro">
          <div className="money-wrap money-reveal">
            <p className="money-kicker">YOUR WEALTH, IN FOCUS.</p>
            <h1 className="money-title">
              wealth thrives when you see it whole, not in fragments.
            </h1>
            <p className="money-body">
              CRED gathers the pieces of your assets into a single view, so that
              every decision moves your wealth forward.
            </p>
          </div>
        </section>
        <ScrollCanvasSequence
          directory={`${MONEY}/features-seq`}
          frameCount={228}
          extension="jpg"
          className="money-features h-[800vh]"
          fit="cover"
        >
          <div className="money-overlay">
            {featureCopy.map(([title, body], index) => (
              <div
                className={`money-feature-copy money-feature-${index}`}
                key={title}
              >
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </ScrollCanvasSequence>
        <ScrollCanvasSequence
          directory={`${MONEY}/gold-seq`}
          frameCount={144}
          extension="jpg"
          className="money-gold h-[800vh]"
          fit="cover"
        >
          <div className="money-overlay">
            <article className="money-product money-gold-copy">
              <p className="money-kicker">CRED GOLD</p>
              <h2>24K permanence in your portfolio.</h2>
              <p>
                for centuries, gold has held its value through change. with
                CRED, you own 24k gold—pure, digital, and liquid. buy, sell, or
                convert it when you choose, with insured delivery to your
                doorstep.
              </p>
            </article>
            <article className="money-product money-fd-copy">
              <p className="money-kicker">CRED FIXED DEPOSITS</p>
              <h2>fixed deposits made flexible.</h2>
              <p>
                not every investment demands risk. sometimes, wealth that
                endures is wealth that's protected. invest in fixed deposits
                from India's top banks and NBFCs tailored to your
                timeline—high-yield, transparent, and redeemable at your
                command.
              </p>
            </article>
          </div>
        </ScrollCanvasSequence>
        <section className="money-privacy">
          <div className="money-wrap money-reveal">
            <img className="money-seal" src={`${MONEY}/seal.png`} alt="" />
            <h2>your wealth stays unseen by everyone but you.</h2>
            <p className="money-body">
              CRED is ISO 27001 &amp; 27701 certified and built on RBI's account
              aggregator framework. every detail of your wealth is encrypted,
              consent-driven, and invisible to everyone else.
            </p>
          </div>
        </section>
        <Faqs />
        <section className="money-cta">
          <CredVideo
            src={`${MONEY}/cta.mp4`}
            poster={`${MONEY}/cta-poster.jpg`}
            className="money-bg"
          />
          <div className="money-cta-copy">
            <h2>
              put your wealth
              <br />
              in focus.
            </h2>
            <div className="money-qr">
              <img src={`${MONEY}/qr.png`} alt="download CRED money" />
              <span>
                scan to
                <br />
                claim access
              </span>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
