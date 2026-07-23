import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  /** Play only when mostly in view (saves CPU) */
  playInView?: boolean;
  loop?: boolean;
};

export default function CredVideo({
  src,
  poster,
  className = "",
  playInView = true,
  loop = true,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (!playInView) {
      video.play().catch(() => undefined);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    io.observe(video);
    return () => io.disconnect();
  }, [playInView]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop={loop}
      playsInline
      autoPlay
      preload="metadata"
      poster={poster}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
