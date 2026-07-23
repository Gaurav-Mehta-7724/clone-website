import {
  useEffect,
  useState,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "../components/Navbar";
import QrDownload from "../components/QrDownload";
import Footer from "../components/Footer";
import SiteMenu from "../components/SiteMenu";

gsap.registerPlugin(ScrollTrigger);

type MenuCtx = {
  open: boolean;
  setOpen: (v: boolean) => void;
};

const MenuContext = createContext<MenuCtx | null>(null);

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used within SiteLayout");
  return ctx;
}

export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [location.pathname]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 500);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(ticker);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <MenuContext.Provider value={{ open, setOpen }}>
      <div className="relative min-h-screen bg-black text-white">
        <Navbar />
        <SiteMenu />
        <QrDownload />
        <Outlet />
        <Footer />
      </div>
    </MenuContext.Provider>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen">{children}</main>;
}
