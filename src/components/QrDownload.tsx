import { assets } from "../assets";

export default function QrDownload() {
  return (
    <a
      href="#download"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 border border-white/60 bg-black/70 px-3 py-2.5 backdrop-blur-md md:bottom-8 md:right-8"
      aria-label="Download CRED"
    >
      <img src={assets.qr} alt="" className="h-11 w-11 object-contain" />
      <span className="pr-1 text-[13px] font-medium leading-tight tracking-wide text-white">
        download
        <br />
        <span className="font-bold tracking-[0.04em]">CRED</span>
      </span>
    </a>
  );
}
