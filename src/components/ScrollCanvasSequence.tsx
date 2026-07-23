import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  directory: string;
  frameCount: number;
  extension: "png" | "jpg";
  className?: string;
  stickyClassName?: string;
  fit?: "cover" | "contain";
  scrub?: number;
  children?: ReactNode;
};

export default function ScrollCanvasSequence({
  directory,
  frameCount,
  extension,
  className = "h-[250vh]",
  stickyClassName = "",
  fit = "contain",
  scrub = 0.7,
  children,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!section || !canvas || !context) return;

    let disposed = false;
    let currentFrame = 0;
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    const frameUrl = (index: number) =>
      `${directory}/${String(index + 1000).padStart(4, "0")}.${extension}`;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      draw(currentFrame);
    };

    const draw = (frame: number) => {
      const image = images[frame];
      if (!image?.complete || !image.naturalWidth || disposed) return;

      context.clearRect(0, 0, canvas.width, canvas.height);
      const scaleX = canvas.width / image.naturalWidth;
      const scaleY = canvas.height / image.naturalHeight;
      const scale =
        fit === "cover" ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;

      context.drawImage(
        image,
        (canvas.width - width) / 2,
        (canvas.height - height) / 2,
        width,
        height,
      );
    };

    for (let index = 0; index < frameCount; index += 1) {
      const image = new Image();
      image.decoding = "async";
      image.src = frameUrl(index);
      image.onload = () => {
        loaded += 1;
        if (index === 0 || loaded === frameCount) draw(currentFrame);
      };
      images.push(image);
    }

    const playhead = { frame: 0 };
    const tween = gsap.to(playhead, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub,
        invalidateOnRefresh: true,
      },
      onUpdate: () => {
        currentFrame = Math.round(playhead.frame);
        draw(currentFrame);
      },
    });

    resize();
    window.addEventListener("resize", resize);

    return () => {
      disposed = true;
      window.removeEventListener("resize", resize);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [directory, extension, fit, frameCount, scrub]);

  return (
    <section ref={sectionRef} className={`relative ${className}`}>
      <div
        className={`sticky top-0 h-screen overflow-hidden bg-black ${stickyClassName}`}
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        {children}
      </div>
    </section>
  );
}
