import Image from "next/image";
import type { ReactNode } from "react";

const OVERLAYS: Record<string, string> = {
  warm: "linear-gradient(165deg, rgba(43,33,26,0.38) 0%, rgba(43,33,26,0.12) 45%, rgba(43,33,26,0.55) 100%)",
  deep: "linear-gradient(105deg, rgba(43,33,26,0.80) 0%, rgba(43,33,26,0.38) 55%, rgba(43,33,26,0.18) 100%)",
  soft: "linear-gradient(180deg, rgba(43,33,26,0.08) 0%, rgba(43,33,26,0.44) 100%)",
  veil: "linear-gradient(0deg, rgba(43,33,26,0.32), rgba(43,33,26,0.32))",
};

const pic = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

/**
 * Cadre éditorial Picsum : grade chaud mat, zoom hover, overlay
 * (toujours ≥ 25 % — protection visages ; `veil` ajoute un blur léger).
 */
export function Frame({
  seed,
  alt,
  w = 1200,
  h = 1500,
  aspect = "aspect-[4/5]",
  tone = "warm",
  className = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  children,
}: {
  seed: string;
  alt: string;
  w?: number;
  h?: number;
  aspect?: string;
  tone?: keyof typeof OVERLAYS;
  className?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`group relative overflow-hidden ${aspect} ${className}`}>
      <Image
        src={pic(seed, w, h)}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        sizes={sizes}
        className="img-grade zoom-img object-cover"
      />
      <div
        aria-hidden
        className={`absolute inset-0 ${tone === "veil" ? "backdrop-blur-[1px]" : ""}`}
        style={{ background: OVERLAYS[tone] }}
      />
      {children}
    </div>
  );
}
