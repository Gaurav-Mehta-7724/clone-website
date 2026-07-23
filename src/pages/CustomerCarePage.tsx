export default function CustomerCarePage() {
  return (
    <main className="care-page">
      <style>{`
        @font-face{font-family:CareGilroy;src:url('/cred/secondary/fonts/Gilroy-Regular.woff2') format('woff2');font-weight:400;font-display:swap}
        @font-face{font-family:CareGilroy;src:url('/cred/secondary/fonts/Gilroy-SemiBold.woff2') format('woff2');font-weight:700;font-display:swap}
        .care-page{background:#141414;color:#f8f8f8;font-family:CareGilroy,Gilroy,sans-serif}
        .care-hero{min-height:100vh;padding:170px 40px 125px;display:flex;flex-direction:column;align-items:center;text-align:center}
        .care-hero h1{max-width:960px;margin:0;font-size:90px;line-height:94.5px;letter-spacing:-.045em;color:#9ee890;opacity:.9;font-weight:700}
        .care-hero__intro{max-width:960px;margin:70px 0 150px;font-size:39px;line-height:46.8px;letter-spacing:.005em;color:rgba(248,248,248,.7)}
        .care-hero__steps{font-size:22px;line-height:28px;font-weight:700}
        .care-video{width:min(1120px,100%);margin:75px auto 0;display:block}
        .care-warning{background:#9ee890;color:#132211;padding:75px 40px;text-align:center}
        .care-warning h2{max-width:900px;margin:0 auto 34px;font-size:42px;line-height:48px}
        .care-warning p{max-width:900px;margin:0 auto;font-size:20px;line-height:31px}
        .care-support{width:1025px;max-width:calc(100% - 80px);margin:0 auto;padding:110px 0 135px}
        .care-support section{padding:55px 0;border-top:1px solid #393939}
        .care-support h2{margin:0 0 25px;font-size:39px;line-height:44px;letter-spacing:-.025em}
        .care-support p,.care-support li{font-size:17px;line-height:29px;color:#bcbcbc}
        .care-support a{color:#9ee890}
        .care-support button{margin-top:24px;border:0;background:#9ee890;color:#10200c;padding:16px 24px;font-weight:700}
        @media(max-width:700px){
          .care-hero{min-height:auto;padding:130px 40px 95px}
          .care-hero h1{font-size:55px;line-height:58px}
          .care-hero__intro{margin:45px 0 75px;font-size:24px;line-height:31px}
          .care-hero__steps{font-size:17px;line-height:24px}
          .care-video{display:none}
          .care-warning{padding:60px 40px}
          .care-warning h2{font-size:30px;line-height:35px}
          .care-warning p{font-size:16px;line-height:25px}
          .care-support{max-width:calc(100% - 80px);padding:75px 0 100px}
          .care-support section{padding:42px 0}
          .care-support h2{font-size:29px;line-height:34px}
          .care-support p,.care-support li{font-size:14px;line-height:24px}
        }
      `}</style>

      <section className="care-hero">
        <h1>get support, on-demand.</h1>
        <p className="care-hero__intro">
          real help doesn’t hide behind forms or waiting rooms. it lives where
          you already are: inside the CRED app. support is available round the
          clock, handled by people who understand your time matters. when
          something needs fixing, it gets attention.
        </p>
        <div className="care-hero__steps">
          follow the steps below to contact CRED support
        </div>
        <video
          className="care-video"
          autoPlay
          loop
          muted
          playsInline
          poster="/cred/secondary/customer-care/poster.png"
        >
          <source
            src="/cred/secondary/customer-care/customer-care.mp4"
            type="video/mp4"
          />
        </video>
      </section>

      <section className="care-warning">
        <h2>protect yourself from fraudsters. follow these safe practises.</h2>
        <p>
          never share your bank account number, UPI pin, CVV, OTP, and other
          such sensitive information with anyone even if they claim to be from
          CRED
        </p>
      </section>

      <div className="care-support">
        <section>
          <h2>contact CRED customer support</h2>
          <p>the most direct way to reach us is through in-app support.</p>
          <p>
            you can also write to us via direct messages on Facebook, LinkedIn,
            Instagram, and X (Twitter). from credit cards and bill payments to
            autopay, rewards, or account queries — if it concerns your CRED
            experience, it concerns us.
          </p>
        </section>
        <section>
          <h2>how to contact CRED customer care via the app</h2>
          <ul>
            <li>
              open the CRED app and go to <strong>more</strong>.
            </li>
            <li>
              tap <strong>support</strong>.
            </li>
            <li>
              view recent conversations, select a transaction, or browse help
              topics.
            </li>
            <li>choose the transaction or topic related to your query.</li>
            <li>
              scroll down and tap <strong>contact support</strong>.
            </li>
          </ul>
          <p>
            you’ll be connected to the customer care team through the available
            in-app support option.
          </p>
        </section>
        <section>
          <h2>how to contact CRED customer care through social media</h2>
          <ol>
            <li>
              Facebook: DM{" "}
              <a href="https://www.facebook.com/support.CRED">@support.cred</a>.
            </li>
            <li>
              Instagram: DM{" "}
              <a href="https://www.instagram.com/cred_club">cred_club</a>.
            </li>
            <li>
              X (Twitter): DM{" "}
              <a href="https://twitter.com/CRED_support">@CRED_support</a>.
            </li>
            <li>
              LinkedIn: visit{" "}
              <a href="https://www.linkedin.com/company/credapp/">
                CRED’s LinkedIn page
              </a>
              .
            </li>
          </ol>
        </section>
        <section>
          <h2>
            how to escalate your issue to a CRED grievance redressal officer
          </h2>
          <p>
            Grievance officer: Mr. Atul Patro.
            <br />
            <br />
            if your issue remains unresolved by CRED support, you can escalate
            it to our grievance officer. ensure your ticket is open or resolved
            within the last 30 days to proceed.
          </p>
          <button type="button">Grievance redressal</button>
        </section>
      </div>
    </main>
  );
}
