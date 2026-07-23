import { useState } from "react";

const reads = [
  {
    title: "what data do we keep?",
    body: "we only collect information needed to provide and improve CRED, keep your account secure, complete transactions, and meet our legal obligations.",
  },
  {
    title: "what is done with this data?",
    body: "your data helps us operate CRED, prevent fraud, personalise your experience, and communicate information that is relevant to your membership.",
  },
  {
    title: "will my data be shared?",
    body: "only with trusted service providers, regulated partners, and authorities where necessary to provide services or comply with applicable law.",
  },
];

export default function PrivacyPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <main className="privacy-page">
      <style>{`
        @font-face{font-family:PrivacyGilroy;src:url('/cred/secondary/fonts/Gilroy-Regular.woff2') format('woff2');font-weight:400;font-display:swap}
        @font-face{font-family:PrivacyGilroy;src:url('/cred/secondary/fonts/Gilroy-SemiBold.woff2') format('woff2');font-weight:700;font-display:swap}
        @font-face{font-family:PrivacyDenton;src:url('/cred/secondary/fonts/Denton-Regular.woff2') format('woff2');font-weight:400;font-display:swap}
        .privacy-page{background:#fff;color:#0a0a0a;font-family:PrivacyGilroy,Gilroy,sans-serif;overflow:hidden}
        .privacy-hero,.privacy-section,.privacy-cards,.privacy-contact{width:min(1160px,calc(100% - 80px));margin:0 auto}
        .privacy-hero{padding:155px 0 130px}
        .privacy-hero h1{margin:0;font-family:PrivacyDenton,Denton,serif;font-size:130px;line-height:111px;font-weight:400;letter-spacing:-.045em}
        .privacy-highlights{margin:112px 0 26px;font-size:57px;line-height:61px;font-weight:700;letter-spacing:-.045em}
        .privacy-lead{max-width:770px;margin:0;font-size:22px;line-height:32px;color:#383838}
        .privacy-lead a,.privacy-copy a{color:#4c9c31;font-weight:700}
        .privacy-statement{padding:105px 0;border-top:1px solid #e4e4e4}
        .privacy-statement h2{max-width:900px;margin:0;font-size:80px;line-height:75px;letter-spacing:-.055em;font-weight:700}
        .privacy-copy{max-width:760px;margin:48px 0 0;font-size:18px;line-height:29px;color:#404040}
        .privacy-cards{display:grid;grid-template-columns:repeat(3,351px);gap:26px;padding:25px 0 120px}
        .privacy-read{height:507px;padding:36px 32px;border:0;background:#f1f1f1;text-align:left;display:flex;flex-direction:column;justify-content:space-between;color:#111;cursor:pointer}
        .privacy-read h3{margin:0;max-width:260px;font-size:35px;line-height:37px;letter-spacing:-.04em}
        .privacy-read__button{width:104px;height:45px;background:#91e95d;color:#12220d;display:grid;place-items:center;font-size:12px;font-weight:700;letter-spacing:.12em}
        .privacy-read p{font-size:15px;line-height:23px;margin:28px 0 auto;color:#444}
        .privacy-security{background:#f6f6f1}
        .privacy-compliance{background:#fff}
        .privacy-contact{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:120px 0}
        .privacy-contact article{min-height:335px;background:#effae8;padding:36px;display:flex;flex-direction:column}
        .privacy-contact h3{margin:0;font-size:42px;line-height:44px;letter-spacing:-.04em}
        .privacy-contact p{margin:auto 0 0;font-size:17px;line-height:27px;color:#34502d}
        .privacy-contact button{margin-top:24px;width:max-content;border:0;background:#91e95d;padding:15px 21px;font-weight:700}
        @media(max-width:760px){
          .privacy-hero,.privacy-section,.privacy-cards,.privacy-contact{width:calc(100% - 80px)}
          .privacy-hero{padding:120px 0 85px}
          .privacy-hero h1{font-size:88px;line-height:75px}
          .privacy-highlights{margin-top:72px;font-size:42px;line-height:45px}
          .privacy-lead{font-size:16px;line-height:25px}
          .privacy-statement{padding:75px 0}
          .privacy-statement h2{font-size:50px;line-height:48px}
          .privacy-copy{margin-top:34px;font-size:15px;line-height:25px}
          .privacy-cards{display:flex;overflow-x:auto;width:100%;padding:0 40px 85px;scroll-snap-type:x mandatory}
          .privacy-read{min-width:351px;scroll-snap-align:start}
          .privacy-contact{grid-template-columns:1fr;padding:80px 0}
          .privacy-contact article{min-height:300px}
        }
      `}</style>

      <header className="privacy-hero">
        <h1>
          privacy
          <br />
          policy
        </h1>
        <div className="privacy-highlights">the highlights</div>
        <p className="privacy-lead">
          your time is valuable. but so is your data. if you skip reading the
          entire privacy policy <a href="/legal/privacy">read it</a>, here are
          the highlights:
        </p>
      </header>

      <section className="privacy-statement">
        <div className="privacy-section">
          <h2>it starts with your consent.</h2>
          <p className="privacy-copy">
            your consent holds absolute power. you can revoke our access to your
            data anytime by changing your permission settings. however, revoking
            access to crucial permissions may cause certain side effects: some
            features may not work as expected or may even be unavailable for
            your use. you can also request the deletion of your data. in certain
            cases, CRED and relevant third parties may retain the data as
            required by applicable laws.
          </p>
        </div>
      </section>

      <div className="privacy-cards">
        {reads.map((item, index) => (
          <button
            className="privacy-read"
            key={item.title}
            onClick={() => setOpen(open === index ? null : index)}
          >
            <h3>{item.title}</h3>
            {open === index ? <p>{item.body}</p> : null}
            <span className="privacy-read__button">
              {open === index ? "CLOSE" : "READ"}
            </span>
          </button>
        ))}
      </div>

      <section className="privacy-statement privacy-security">
        <div className="privacy-section">
          <h2>security comes first. and second.</h2>
          <p className="privacy-copy">
            security is built into everything we do. we use strong physical,
            administrative, and technical safeguards to protect your data from
            unauthorized access, use, and disclosure. our products have multiple
            security levels and state-of-the-art technology to protect against
            threats.
            <br />
            <br />
            when using CRED, you may encounter links to third-party
            websites/apps that aren't affiliated with us. do note that CRED
            holds no responsibility for their privacy practices, content, or any
            actions taken by these third parties during your transactions with
            them. from our end, we'll ensure your data is anonymized or
            pseudonymized wherever possible.
          </p>
        </div>
      </section>

      <section
        className="privacy-statement privacy-compliance"
        id="compliance-with-google-oauth-api-scopes"
      >
        <div className="privacy-section">
          <h2>100% compliant</h2>
          <p className="privacy-copy">
            CRED is in compliance with ISO 27701:2019 and 27001:2022 standards.
            we meet RBI's data localization rules, ensuring that all payment
            data is securely stored within India. our use of{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes">
              Google APIs
            </a>{" "}
            is also compliant with their data policy.
          </p>
        </div>
      </section>

      <div className="privacy-contact">
        <article>
          <h3>let's talk</h3>
          <p>
            for any concerns regarding your experience with CRED, reach out to
            us via our support channels. if your issue remains unresolved, you
            can escalate it to our grievance officer (Mr. Atul Patro).
          </p>
          <button type="button">Grievance redressal</button>
        </article>
        <article>
          <h3>found a bug?</h3>
          <p>
            report it to us at security@cred.club, and prepare to receive good
            karma.
          </p>
        </article>
      </div>

      <section className="privacy-statement privacy-security">
        <div className="privacy-section">
          <h2>change, as always, is inevitable</h2>
          <p className="privacy-copy">
            CRED reserves the right to modify its privacy policy when required.
            any changes will be put into effect immediately after posting the
            revised Privacy Policy. we recommend periodically reviewing this
            page for the most recent information on our privacy practices. using
            the CRED app means you agree to the modified privacy policy.
          </p>
        </div>
      </section>
    </main>
  );
}
