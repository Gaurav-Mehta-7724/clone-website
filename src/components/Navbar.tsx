import { Link } from "react-router-dom";
import { assets } from "../assets";
import { useMenu } from "../layout/SiteLayout";

export default function Navbar() {
  const { open, setOpen } = useMenu();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex items-start justify-between px-5 pt-5 md:px-8 md:pt-7">
        <Link
          to="/"
          className="flex flex-col items-center text-white"
          aria-label="CRED"
        >
          <img
            src={assets.logo}
            alt="CRED"
            className="h-9 w-9 object-contain md:h-10 md:w-10"
          />
          <span className="mt-1 text-[11px] font-bold tracking-[0.28em]">
            CRED
          </span>
        </Link>

        <div className="flex items-stretch border border-white/50">
          <Link
            to="/card"
            className="hidden px-4 py-2.5 text-[10px] font-medium tracking-[0.12em] text-white/90 sm:block"
          >
            CRED INDUSIND BANK RUPAY CREDIT CARD
          </Link>
          <button
            type="button"
            className="flex h-10 w-11 items-center justify-center border-l border-white/50"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="flex w-4 flex-col gap-[3px]">
              <span
                className={`h-px w-full bg-white transition ${open ? "translate-y-[4px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-full bg-white transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-full bg-white transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
