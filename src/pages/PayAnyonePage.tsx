import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import CredVideo from "../components/CredVideo";
import ScrollCanvasSequence from "../components/ScrollCanvasSequence";
import { PageShell } from "../layout/SiteLayout";

const PAY = "/cred/pay-anyone";

function HeroFace({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`pay-hero-face ${dark ? "pay-hero-face--light" : ""}`}>
      <img
        src={`${PAY}/${dark ? "cred-logo-dark.png" : "cred-logo.png"}`}
        alt="CRED pay"
        className="pay-hero-logo"
      />
      <h1>payments, for the ones with taste.</h1>
    </div>
  );
}

function PoweredBy() {
  return (
    <div className="pay-powered">
      <span>POWERED BY</span>
      <img src={`${PAY}/upi-black.svg`} alt="UPI" />
    </div>
  );
}

export default function PayAnyonePage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".pay-hero-face h1",
        { opacity: 0, y: 0 },
        {
          opacity: 1,
          y: -100,
          duration: 1.15,
          ease: "power3.out",
          stagger: 0.05,
        },
      );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".pay-hero",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        })
        .to(".pay-hero-clip", {
          clipPath: "inset(50%)",
          rotation: -12,
          transformOrigin: "center",
          ease: "none",
        })
        .to(
          ".pay-hero-black-face",
          { rotation: 12, transformOrigin: "center", ease: "none" },
          "<",
        )
        .to(".pay-hero-light", { opacity: 0, ease: "none" }, 0.72);

      gsap.utils.toArray<HTMLElement>(".pay-rise").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 75%",
              end: "top 45%",
              scrub: 0.7,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <PageShell>
      <div ref={root} className="pay-page">
        <style>{`
          @font-face{font-family:PayDenton;src:url('${PAY}/Denton-ExtraBold.woff2') format('woff2');font-weight:800;font-display:swap}
          @font-face{font-family:PayGilroy;src:url('${PAY}/Gilroy-SemiBold.woff2') format('woff2');font-weight:600;font-display:swap}
          @font-face{font-family:PayGilroy;src:url('${PAY}/Gilroy-Bold.woff2') format('woff2');font-weight:700;font-display:swap}
          .pay-page{--paper:#f3f3f3;background:#fff;color:#000;overflow:hidden;font-family:PayGilroy,Gilroy,sans-serif}
          .pay-hero{position:relative;height:150vh;z-index:2}
          .pay-hero-sticky{position:sticky;top:0;height:100vh;overflow:hidden;background:#fff}
          .pay-hero-light,.pay-hero-clip,.pay-hero-black-face{position:absolute;inset:0;height:100vh}
          .pay-hero-light{z-index:1;background:#fff}
          .pay-hero-clip{z-index:2;clip-path:inset(0);will-change:clip-path,transform}
          .pay-hero-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
          .pay-hero-face{position:absolute;inset:0;z-index:2;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center}
          .pay-hero-face--light{color:#000}
          .pay-hero-logo{position:absolute;top:70px;left:50%;transform:translateX(-50%);width:90px;height:auto}
          .pay-hero-face h1{width:min(1043px,86vw);font:800 136px/106px PayDenton,Denton,serif;letter-spacing:-4px}
          .pay-story{position:relative;height:50vh;display:flex;align-items:center;justify-content:center;padding:0 5vw;background:#fff;z-index:1}
          .pay-story p{max-width:1020px;text-align:center;font-size:36px;line-height:1.6;font-weight:600;letter-spacing:-.2px}
          .pay-story em{font-family:PayDenton,Denton,serif;font-weight:800}
          .pay-superior{position:relative;height:230vh;background:#fff url('${PAY}/bg-lines-desktop.png') center/100% 100% no-repeat;z-index:1}
          .pay-superior-copy{position:absolute;top:18vh;left:10%;z-index:4}
          .pay-powered{display:flex;align-items:center;gap:20px;font-size:22px;line-height:26px;font-weight:700;letter-spacing:5px}
          .pay-powered img{width:112px;height:auto}
          .pay-superior h2{margin:34px 0;font:800 132px/106px PayDenton,Denton,serif;letter-spacing:-.8px}
          .pay-superior p{max-width:600px;font-size:22px;line-height:36px;font-weight:600;opacity:.8}
          .pay-phone-seq{position:absolute!important;inset:0;height:230vh!important}
          .pay-phone-seq>div{background:transparent!important}
          .pay-coin-wrap{position:relative;height:250vh;margin-top:-70vh;background:#000}
          .pay-coin-seq{height:250vh!important}
          .pay-grid{position:relative;z-index:2;background:#fff;padding:185px;margin-top:100px}
          .pay-grid-columns{display:grid;grid-template-columns:1fr 1fr;gap:32px}
          .pay-column{display:flex;flex-direction:column;gap:32px}
          .pay-card{position:relative;background:var(--paper);display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden}
          .pay-invite{min-height:560px;padding:100px 25px}
          .pay-invite>div{width:100%}
          .pay-invite img{width:min(780px,100%);height:auto}
          .pay-kicker{margin:48px auto 0;max-width:430px;font-size:22px;line-height:32px;font-weight:700;letter-spacing:5px}
          .pay-copy{margin:40px auto 0;max-width:438px;font-size:22px;line-height:36px;color:rgba(0,0,0,.8)}
          .pay-receipts{min-height:770px;padding-top:86px;display:block}
          .pay-receipts .pay-kicker{margin:0}
          .pay-receipts h2,.pay-alias h2{margin:20px 0 30px;font:800 104px/85px PayDenton,Denton,serif;letter-spacing:-2px}
          .pay-receipts>img{display:block;width:100%;margin-top:30px}
          .pay-upi{min-height:255px;padding:70px 60px}
          .pay-upi .pay-powered{justify-content:center}
          .pay-upi-mobile{display:none}
          .pay-alias{min-height:550px;padding:85px 55px;display:block;text-align:left}
          .pay-alias h2{margin:0 0 55px}
          .pay-alias>img{display:block;width:calc(100% + 55px);max-width:555px;max-height:106px;object-fit:contain;object-position:left;margin-bottom:55px}
          .pay-alias .pay-copy{margin:0;text-align:left}
          .pay-ray{min-height:80vh;align-items:stretch;justify-content:stretch;text-align:left;background:#000}
          .pay-ray-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
          .pay-ray-copy{position:relative;z-index:2;padding:12% 10%;color:#fff}
          .pay-ray h2{font:800 116px/94px PayDenton,Denton,serif;letter-spacing:-2px}
          .pay-ray .pay-kicker{margin:30px 0 0;color:#fff}
          .pay-cta{display:inline-flex;align-items:center;gap:18px;margin-top:70px;background:#fff;color:#0d0d0d;padding:22px 45px;font-size:24px;font-weight:600;letter-spacing:3px}
          .pay-cta span{font-size:32px;line-height:1}
          @media(max-width:1024px){
            .pay-hero-face h1{font-size:102px;line-height:90px;max-width:620px}
            .pay-story p{max-width:575px;font-size:26px}
            .pay-superior h2{font-size:84px;line-height:68px}
            .pay-grid{padding:70px 40px}
            .pay-receipts h2,.pay-alias h2{font-size:70px;line-height:60px}
            .pay-ray h2{font-size:80px;line-height:67px}
          }
          @media(max-width:767px){
            .pay-hero{height:150vh}
            .pay-hero-logo{top:70px;width:52px}
            .pay-hero-face h1{max-width:330px;font-size:64px;line-height:52px;letter-spacing:-2px}
            .pay-story{height:30vh;margin-top:-20vh}
            .pay-story p{max-width:325px;font-size:18px;line-height:32px}
            .pay-superior{height:200vh;background-size:auto 100%}
            .pay-superior-copy{top:14vh;left:30px}
            .pay-powered{gap:12px;font-size:14px;line-height:18px;letter-spacing:3px}
            .pay-powered img{width:61px}
            .pay-superior h2{margin:24px 0;font-size:64px;line-height:56px}
            .pay-superior p{width:320px;font-size:16px;line-height:28px}
            .pay-phone-seq{height:200vh!important}
            .pay-coin-wrap,.pay-coin-seq{height:300vh!important}
            .pay-grid{padding:30px;margin-top:0}
            .pay-grid-columns{display:flex;flex-direction:column;gap:16px}
            .pay-column{gap:16px}
            .pay-invite{min-height:420px;padding:50px 30px}
            .pay-kicker{font-size:14px;line-height:20px;letter-spacing:2.5px;margin-top:25px}
            .pay-copy{font-size:14px;line-height:20px;margin-top:18px}
            .pay-receipts{min-height:570px;padding-top:37px;order:2}
            .pay-receipts h2,.pay-alias h2{font-size:54px;line-height:42px;letter-spacing:-.9px}
            .pay-upi{min-height:160px;padding:50px 30px}
            .pay-upi-mobile{display:flex;order:1}
            .pay-upi-desktop{display:none}
            .pay-alias{min-height:440px;padding:52px 25px}
            .pay-alias>img{width:calc(100% + 25px)}
            .pay-ray{min-height:80vh}
            .pay-ray h2{font-size:68px;line-height:60px}
            .pay-cta{margin-top:53px;padding:15px 30px;font-size:13px}
          }
        `}</style>

        <section className="pay-hero">
          <div className="pay-hero-sticky">
            <div className="pay-hero-light">
              <HeroFace dark />
            </div>
            <div className="pay-hero-clip">
              <CredVideo
                src={`${PAY}/hero.mp4`}
                poster={`${PAY}/hero-poster.jpg`}
                playInView={false}
                className="pay-hero-video"
              />
              <div className="pay-hero-black-face">
                <HeroFace />
              </div>
            </div>
          </div>
        </section>

        <section className="pay-story">
          <p className="pay-rise">
            every payment has a story. some of which deserve to be celebrated:
            the payments made to special people. these deserve a UPI experience,{" "}
            <em>designed tastefully.</em>
          </p>
        </section>

        <section className="pay-superior">
          <div className="pay-superior-copy pay-rise">
            <PoweredBy />
            <h2>
              deliberately
              <br />
              superior
            </h2>
            <p>
              the experience of sending money, now rebuilt from the ground up.
              because the creditworthy deserve more.
            </p>
          </div>
          <ScrollCanvasSequence
            directory={`${PAY}/phoneSeq`}
            frameCount={128}
            extension="png"
            className="pay-phone-seq"
            stickyClassName="!bg-transparent"
            fit="contain"
            scrub={0.7}
          />
        </section>

        <div className="pay-coin-wrap">
          <ScrollCanvasSequence
            directory={`${PAY}/coinSeq`}
            frameCount={186}
            extension="png"
            className="pay-coin-seq"
            fit="cover"
            scrub={0.7}
          />
        </div>

        <section className="pay-grid">
          <div className="pay-grid-columns">
            <div className="pay-column">
              <article className="pay-card pay-invite">
                <div>
                  <img src={`${PAY}/win-win-logo.svg`} alt="win win" />
                  <div className="pay-kicker">
                    INVITE FRIENDS.
                    <br />
                    MULTIPLY YOUR REWARD.
                  </div>
                  <p className="pay-copy">
                    send money to eligible contacts &amp; unlock additional
                    rewards for the both of you.
                  </p>
                </div>
              </article>
              <article className="pay-card pay-upi pay-upi-mobile">
                <PoweredBy />
              </article>
              <article className="pay-card pay-receipts">
                <div className="pay-kicker">
                  announce your
                  <br />
                  status with SHAREABLE
                </div>
                <h2>
                  payment
                  <br />
                  receipts
                </h2>
                <img
                  src={`${PAY}/receipt-phone.png`}
                  alt="shareable CRED payment receipt"
                />
              </article>
            </div>

            <div className="pay-column">
              <article className="pay-card pay-upi pay-upi-desktop">
                <PoweredBy />
              </article>
              <article className="pay-card pay-alias">
                <h2>
                  pay with
                  <br />
                  an alias
                </h2>
                <img src={`${PAY}/upi-id.png`} alt="custom CRED UPI ID" />
                <p className="pay-copy">
                  keep sensitive details secure on all payments by generating
                  your own alias UPI ID on CRED.
                </p>
              </article>
              <article className="pay-card pay-ray">
                <CredVideo
                  src={`${PAY}/ray.mp4`}
                  poster={`${PAY}/ray-poster.png`}
                  className="pay-ray-video"
                />
                <div className="pay-ray-copy">
                  <h2>
                    start
                    <br />
                    sending
                    <br />
                    money.
                  </h2>
                  <div className="pay-kicker">
                    when the occasion
                    <br />
                    calls for more.
                  </div>
                  <a
                    className="pay-cta"
                    href="https://app.cred.club/k63y/ifse5jlv"
                    target="_blank"
                    rel="noreferrer"
                  >
                    TRY IT NOW <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
