import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/Icons";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`text-[11px] uppercase tracking-[0.25em] text-sapin ${className}`}
    >
      {children}
    </span>
  );
}

export function Kicker({
  children,
  className = "",
  tone = "sapin",
}: {
  children: ReactNode;
  className?: string;
  tone?: "sapin" | "laiton";
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] ${
        tone === "laiton" ? "text-laiton" : "text-sapin"
      } ${className}`}
    >
      <span
        className={`h-px w-7 ${tone === "laiton" ? "bg-laiton" : "bg-sapin"}`}
      />
      {children}
    </span>
  );
}

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: "sapin" | "laiton" | "ghost" | "encre" | "ghost-creme";
  external?: boolean;
  withArrow?: boolean;
  className?: string;
};

export function Cta({
  href,
  children,
  variant = "sapin",
  external = false,
  withArrow = false,
  className = "",
}: CtaProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-all duration-300";
  const styles: Record<NonNullable<CtaProps["variant"]>, string> = {
    sapin: "bg-sapin text-creme hover:bg-sapin-h",
    laiton: "bg-laiton text-encre hover:bg-laiton-h",
    encre: "bg-encre text-creme hover:bg-encre-2",
    ghost:
      "border border-[rgba(43,33,26,0.25)] text-encre hover:border-sapin hover:text-sapin",
    "ghost-creme":
      "border border-[rgba(246,241,231,0.32)] text-creme hover:border-laiton hover:text-laiton-h",
  };
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          size={15}
          weight="bold"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (external) {
    const isTel = href.startsWith("tel:");
    return (
      <a
        href={href}
        {...(isTel ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        className={cls}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Halo({
  className = "",
  color = "sapin",
  size = "32rem",
  opacity = 0.1,
}: {
  className?: string;
  color?: "sapin" | "laiton";
  size?: string;
  opacity?: number;
}) {
  const c = color === "sapin" ? "47,93,80" : "185,155,95";
  return (
    <span
      aria-hidden
      className={`halo ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(${c},${opacity}) 0%, rgba(${c},0) 70%)`,
      }}
    />
  );
}

/** Filet sapin — trait signature de la maison. */
export function Filet({
  className = "",
  tone = "sapin",
}: {
  className?: string;
  tone?: "sapin" | "laiton";
}) {
  return (
    <span
      aria-hidden
      className={`block h-0.5 w-12 ${tone === "laiton" ? "bg-laiton" : "bg-sapin"} ${className}`}
    />
  );
}
