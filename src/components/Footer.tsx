import { Link } from "react-router-dom";
import { assets } from "../assets";
import { navGroups } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 pb-10 pt-16 md:px-10">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <Link to="/">
            <img
              src={assets.footerLogo}
              alt="CRED"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <Link
            to="/card"
            className="relative w-full max-w-md overflow-hidden border border-white/10"
          >
            <img
              src={assets.cardBanner}
              alt="CRED IndusInd RuPay credit card"
              className="w-full"
            />
          </Link>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {navGroups.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] font-bold tracking-[0.2em] text-white">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/45 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-2">
          <div>
            <img
              src={assets.securityBadges}
              alt="security certifications"
              className="mb-5 h-10 object-contain"
            />
            <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
              complete security. no asterisks.
            </h3>
            <p className="mt-3 max-w-md text-sm text-white/45">
              CRED encrypts all data and transactions to ensure a completely
              secure experience for our members.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            copyright © 2020-26 Dreamplug Technologies Pvt Ltd. — interview
            clone
          </p>
          <p>
            <Link to="/privacy" className="hover:text-white">
              privacy policy
            </Link>
            <span className="mx-2">|</span>
            <Link to="/terms" className="hover:text-white">
              terms and conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
