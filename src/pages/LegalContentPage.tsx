import { Link } from "react-router-dom";
import type { PageContent } from "../data/site";

type LegalContentPageProps = {
  page: PageContent;
  dense?: boolean;
};

export default function LegalContentPage({
  page,
  dense = false,
}: LegalContentPageProps) {
  return (
    <main className={`legal-page ${dense ? "legal-page--dense" : ""}`}>
      <style>{`
        @font-face{font-family:SecondaryGilroy;src:url('/cred/secondary/fonts/Gilroy-Regular.woff2') format('woff2');font-weight:400;font-display:swap}
        @font-face{font-family:SecondaryGilroy;src:url('/cred/secondary/fonts/Gilroy-ExtraBold.woff2') format('woff2');font-weight:800;font-display:swap}
        .legal-page{min-height:100vh;background:#fff;color:#111;padding:150px 40px 130px;font-family:SecondaryGilroy,Gilroy,sans-serif}
        .legal-page__column{width:100%;max-width:1025px;margin:0 auto}
        .legal-page__back{display:flex;width:235px;height:50px;align-items:center;justify-content:center;border:1px solid #111;color:#111;text-decoration:none;font-size:16px;font-weight:800;letter-spacing:.01em}
        .legal-page__title{max-width:970px;margin:78px 0 62px;font-size:80px;line-height:69px;letter-spacing:-.045em;font-weight:800;white-space:pre-line}
        .legal-page__intro{max-width:850px;margin:-28px 0 52px;font-size:16px;line-height:24px;color:#333}
        .legal-page__section{max-width:900px;margin-top:42px}
        .legal-page__section h2{margin:0 0 14px;font-size:24px;line-height:29px;font-weight:800;letter-spacing:-.015em}
        .legal-page__section p{margin:0;white-space:pre-line;font-size:16px;line-height:24px;color:#292929}
        .legal-page--dense .legal-page__section{margin-top:36px}
        .legal-page--dense .legal-page__section h2{font-size:30px;line-height:33px}
        .legal-page--dense .legal-page__section:nth-of-type(n+2) h2{font-size:24px;line-height:26px}
        .legal-page--dense .legal-page__section p,.legal-page--dense .legal-page__intro{font-size:17px;line-height:26px}
        @media(max-width:700px){
          .legal-page{padding:112px 40px 90px}
          .legal-page__back{width:100%;max-width:235px;height:50px;font-size:14px}
          .legal-page__title{margin:58px 0 45px;font-size:55px;line-height:45px}
          .legal-page__intro{margin:-20px 0 42px;font-size:13px;line-height:24px}
          .legal-page__section{margin-top:34px}
          .legal-page__section h2{font-size:21px;line-height:25px}
          .legal-page__section p{font-size:13px;line-height:24px}
          .legal-page--dense .legal-page__section h2{font-size:25px;line-height:29px}
          .legal-page--dense .legal-page__section:nth-of-type(n+2) h2{font-size:21px;line-height:25px}
          .legal-page--dense .legal-page__section p,.legal-page--dense .legal-page__intro{font-size:14px;line-height:24px}
        }
      `}</style>
      <div className="legal-page__column">
        <Link className="legal-page__back" to="/">
          ← &nbsp;back to CRED
        </Link>
        <h1 className="legal-page__title">{page.headline || page.title}</h1>
        {page.subhead ? (
          <p className="legal-page__intro">{page.subhead}</p>
        ) : null}
        <div>
          {page.sections.map((section) => (
            <section className="legal-page__section" key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
