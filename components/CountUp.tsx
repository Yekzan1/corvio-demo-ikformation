"use client";

import { useEffect, useRef, useState } from "react";

export function CountUp({
  value,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let started = false;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;

    const animate = () => {
      if (started) return;
      started = true;
      // Safety net: land the final value even if rAF is throttled.
      timer = setTimeout(
        () => {
          cancelAnimationFrame(raf);
          setDisplay(value);
        },
        duration * 1000 + 500,
      );

      let t0: number | undefined;
      const tick = (t: number) => {
        if (t0 === undefined) t0 = t;
        const p = Math.min((t - t0) / (duration * 1000), 1);
        setDisplay(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setDisplay(value);
      };
      raf = requestAnimationFrame(tick);
    };

    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) animate();
    };

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) animate();
        },
        { threshold: 0.2 },
      );
      io.observe(el);
    }
    window.addEventListener("scroll", check, { passive: true });
    check();

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", check);
      cancelAnimationFrame(raf);
      clearTimeout(timer);    };
  }, [value, duration]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace(".", ",")
      : Math.round(display).toString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
