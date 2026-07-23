import { Link } from "react-router-dom";
import { navGroups } from "../data/site";
import { useMenu } from "../layout/SiteLayout";

export default function SiteMenu() {
  const { open, setOpen } = useMenu();

  return (
    <div
      className={`fixed inset-0 z-[60] transition ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className={`absolute inset-0 bg-black/70 transition ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-label="Close menu backdrop"
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0a0a0a] transition-transform duration-500 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <p className="text-xs font-semibold tracking-[0.22em] text-white/60">
            MENU
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-2xl leading-none text-white/70 hover:text-white"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="mb-8 block font-serif text-3xl text-white hover:opacity-80"
          >
            home
          </Link>

          <div className="space-y-10">
            {navGroups.map((group) => (
              <div key={group.title}>
                <p className="mb-4 text-[11px] font-bold tracking-[0.2em] text-white/40">
                  {group.title}
                </p>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-white/75 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
