const calculators = [
  {
    type: "investments",
    label: "compound interest calculator",
    slug: "compound-interest-calculator",
    image: "compound.jpg",
    wide: true,
  },
  {
    type: "investments",
    label: "fixed deposit calculator",
    slug: "fixed-deposit-calculator",
    image: "fixed-deposit.jpg",
  },
  {
    type: "investments",
    label: "sip calculator",
    slug: "sip-calculator",
    image: "sip.jpg",
  },
  {
    type: "loans",
    label: "car loan calculator",
    slug: "car-loan-calculator",
    image: "car-loan.jpg",
    wide: true,
  },
  {
    type: "savings",
    label: "ppf calculator",
    slug: "ppf-calculator",
    image: "ppf.jpg",
    wide: true,
  },
  {
    type: "loans",
    label: "simple loan calculator",
    slug: "simple-loan-calculator",
    image: "simple-loan.jpg",
  },
  {
    type: "loans",
    label: "home loan calculator",
    slug: "home-loan-calculator",
    image: "home-loan.jpg",
  },
  {
    type: "loans",
    label: "emi calculator",
    slug: "emi-calculator",
    image: "emi.jpg",
  },
  {
    type: "investments",
    label: "rd calculator",
    slug: "rd-calculator",
    image: "rd.jpg",
  },
];

export default function CalculatorsPage() {
  return (
    <main className="calculators-page">
      <style>{`
        @font-face{font-family:CalcGilroy;src:url('/cred/secondary/fonts/Gilroy-Regular.woff2') format('woff2');font-weight:400;font-display:swap}
        @font-face{font-family:CalcGilroy;src:url('/cred/secondary/fonts/Gilroy-SemiBold.woff2') format('woff2');font-weight:700;font-display:swap}
        .calculators-page{background:#fff;color:#000;font-family:CalcGilroy,Gilroy,sans-serif}
        .calc-hero{width:1140px;max-width:calc(100% - 80px);margin:0 auto;padding:165px 0 105px}
        .calc-hero h1{margin:0;font-size:48px;line-height:46.8px;letter-spacing:-.035em;font-weight:700}
        .calc-hero p{max-width:760px;margin:24px 0 66px;font-size:18px;line-height:28px;color:#555}
        .calc-grid{display:grid;grid-template-columns:repeat(4,270px);gap:20px}
        .calc-card{height:300px;padding:45px 35px;border-radius:26px;background-color:#c1d2c9;background-position:bottom right;background-repeat:no-repeat;background-size:cover;color:#fff;text-decoration:none;display:flex;flex-direction:column;justify-content:space-between}
        .calc-card--wide{grid-column:span 2}
        .calc-card__type{font-size:11px;color:#000;opacity:.6;font-weight:700}
        .calc-card h2{margin:4px 0 0;font-size:24px;line-height:28px;letter-spacing:-.02em}
        .calc-card__cta{width:max-content;padding:13px 22px;border-radius:28px;background:#fff;color:#000;font-size:12px;letter-spacing:.59px;font-weight:700}
        .calc-article{background:#161616;color:#f7f7f7;padding:115px 40px 135px}
        .calc-article__inner{width:1140px;max-width:100%;margin:0 auto}
        .calc-article h2{max-width:900px;margin:0 0 45px;font-size:48px;line-height:52px;letter-spacing:-.035em}
        .calc-article h3{margin:45px 0 12px;font-size:25px;line-height:31px}
        .calc-article p,.calc-article li{max-width:980px;font-size:16px;line-height:27px;color:#b9b9b9}
        .calc-article strong{color:#fff}
        .calc-faq{margin-top:95px;padding-top:75px;border-top:1px solid #333}
        @media(max-width:900px){
          .calc-hero{max-width:calc(100% - 40px);padding:120px 0 70px}
          .calc-hero h1{font-size:38px;line-height:40px}
          .calc-hero p{font-size:15px;line-height:24px;margin-bottom:42px}
          .calc-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
          .calc-card{height:170px;padding:26px 18px;border-radius:15px}
          .calc-card--wide{grid-column:span 2}
          .calc-card__type{font-size:9px}
          .calc-card h2{font-size:15px;line-height:18px;max-width:175px}
          .calc-card__cta{padding:6px 14px;border-radius:15px;font-size:9px}
          .calc-article{padding:80px 20px 100px}
          .calc-article h2{font-size:34px;line-height:38px}
          .calc-article p,.calc-article li{font-size:14px;line-height:24px}
        }
      `}</style>

      <section className="calc-hero">
        <h1>calculators</h1>
        <p>
          from finding returns on investments to the ideal EMI to pay for your
          dream car: take the first step towards securing your financial health
          with the help of these calculators
        </p>
        <div className="calc-grid">
          {calculators.map((calculator) => (
            <a
              key={calculator.slug}
              href={`/calculators/${calculator.slug}`}
              className={`calc-card ${calculator.wide ? "calc-card--wide" : ""}`}
              style={{
                backgroundImage: `url('/cred/secondary/calculators/${calculator.image}')`,
              }}
            >
              <div>
                <div className="calc-card__type">{calculator.type}</div>
                <h2>{calculator.label}</h2>
              </div>
              <span className="calc-card__cta">Try now</span>
            </a>
          ))}
        </div>
      </section>

      <article className="calc-article">
        <div className="calc-article__inner">
          <h2>
            make the correct investment decision with the online financial
            calculators
          </h2>
          <p>
            all of us have numerous financial goals like purchasing a car,
            retirement planning, buying a new home, securing a child's future,
            and more. so whether you are a regular investor or a seasoned
            investor, it is very important for you to plan your investments and
            make a sensible decision with the help of best investment tools such
            as financial calculators.
          </p>
          <p>
            we have numerous financial calculators that help you create your own
            customized investment plan and let you know the maturity value. with
            these calculators, you can precisely plan your investments and
            calculate the amount that you need to save, invest or pay.
          </p>
          <h3>car loan calculator</h3>
          <p>
            owning a car provides you and your family the ease of travelling to
            different places. with this car loan calculator, you can find the
            EMI amount for your car loan by entering the loan duration and
            interest rate, along with the total interest to be paid.
          </p>
          <h3>ppf calculator</h3>
          <p>
            public provident fund is a long-term tax-deductible scheme with a
            lock-in period of 15 years. this handy tool lets you calculate the
            PPF rate of interest and the returns you would get.
          </p>
          <h3>emi / personal loan calculator</h3>
          <p>
            an EMI calculator helps with financial planning by calculating the
            EMI you need to pay and providing a breakup of principal and
            interest.
          </p>
          <h3>sip calculator</h3>
          <p>
            our online SIP calculator helps you decide the monthly investment
            amount and duration, and estimate how much you can earn by investing
            for a specific period.
          </p>
          <section className="calc-faq">
            <h2>frequently asked questions</h2>
            <h3>how is EMI calculated for a car loan?</h3>
            <p>
              EMI amount = [P × R × (1+R)^N] / [(1+R)^N-1], where P is
              principal, R is the rate of interest and N is the loan tenure.
            </p>
            <h3>is SIP tax free?</h3>
            <p>
              gains earned after one year by investments made through SIPs in
              equity and balanced mutual fund schemes are treated as long-term
              capital gains under applicable tax rules.
            </p>
            <h3>can I withdraw PPF after 5 years?</h3>
            <p>
              investors can partially withdraw money from their PPF accounts
              after five years from opening the account.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
