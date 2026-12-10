"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroSlideData {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  align: "left" | "right";
  theme: "dark" | "light";
  position?: string;
}

const INTERVAL = 6000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Accessible hero carousel: live text over a scrim and 6 s slides that keep
 * rotating like a marketplace banner. Arrows and dots restart the timer;
 * only the visible pause control (WCAG 2.2.2) or keyboard focus inside the
 * banner holds it. With reduced motion it starts paused and the play button
 * starts it.
 */
export function HeroCarousel({ slides }: { slides: HeroSlideData[] }) {
  const [index, setIndex] = useState(0);
  // "auto" follows the reduced motion setting; the button sets an explicit choice
  const [mode, setMode] = useState<"auto" | "playing" | "paused">("auto");
  const [keyboardHeld, setKeyboardHeld] = useState(false);
  const [hoverHeld, setHoverHeld] = useState(false);
  const [round, setRound] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const playing = mode === "playing" || (mode === "auto" && !reduced);
  const running = playing && !keyboardHeld && !hoverHeld && slides.length > 1;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [running, slides.length, round]);

  const goTo = (i: number) => {
    setIndex((i + slides.length) % slides.length);
    // restart the full interval for the slide the shopper picked
    setRound((r) => r + 1);
  };

  return (
    <section
      ref={section}
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className="group/hero relative"
      onMouseEnter={() => setHoverHeld(true)}
      onMouseLeave={() => setHoverHeld(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        const end = e.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (start !== null && end !== undefined && Math.abs(start - end) > 40) {
          goTo(start - end > 0 ? index + 1 : index - 1);
        }
      }}
      onFocusCapture={(e) => {
        if ((e.target as HTMLElement).matches(":focus-visible")) setKeyboardHeld(true);
      }}
      onBlurCapture={(e) => {
        if (!section.current?.contains(e.relatedTarget as Node | null)) setKeyboardHeld(false);
      }}
    >
      <div className="relative h-[420px] overflow-hidden rounded-3xl border border-line bg-brand-50 shadow-card sm:h-[420px] lg:h-[480px]">
        {slides.map((s, i) => {
          const active = i === index;
          const dark = s.theme === "dark";
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
              aria-hidden={!active}
              inert={!active}
              className={cn("absolute inset-0 transition-opacity duration-700 ease-out", active ? "z-10 opacity-100" : "z-0 opacity-0")}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(min-width: 1400px) 1336px, 100vw"
                className={cn("object-cover transition-transform duration-[7000ms] ease-linear", active ? "scale-[1.03]" : "scale-100")}
                style={{ objectPosition: s.position ?? "center" }}
              />
              {/* scrims keep live text readable at every width */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 sm:hidden",
                  dark ? "bg-gradient-to-t from-brand-950/85 via-brand-950/45 to-brand-950/5" : "bg-gradient-to-t from-brand-50 via-white/85 to-white/10",
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 hidden sm:block",
                  s.align === "left" ? "bg-gradient-to-r" : "bg-gradient-to-l",
                  dark ? "from-brand-950/85 via-brand-950/45 to-transparent" : "from-brand-50/95 via-white/75 to-transparent",
                )}
              />
              <div className={cn("relative flex h-full items-end p-6 pb-20 sm:items-center sm:p-10 lg:p-14", s.align === "right" && "sm:justify-end")}>
                <div className={cn("max-w-lg transition-all duration-500 ease-out", active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}>
                  <p
                    className={cn(
                      "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide",
                      dark ? "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur" : "bg-brand-600/10 text-brand-700 ring-1 ring-brand-600/20",
                    )}
                  >
                    {s.eyebrow}
                  </p>
                  <h2
                    className={cn(
                      "mt-4 text-[28px] leading-[1.08] font-bold tracking-tight sm:text-4xl lg:text-[46px]",
                      dark ? "text-white" : "text-ink-900",
                    )}
                  >
                    {s.title}
                  </h2>
                  <p className={cn("mt-3 text-[15px] leading-relaxed sm:text-base", dark ? "text-brand-100" : "text-ink-600")}>{s.body}</p>
                  <Link
                    href={s.href}
                    tabIndex={active ? 0 : -1}
                    className={cn(
                      "mt-6 inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold shadow-xs transition-all",
                      dark ? "bg-white text-brand-900 hover:bg-brand-50" : "bg-brand-600 text-white hover:bg-brand-700",
                    )}
                  >
                    {s.cta}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <div
                    className={cn(
                      "mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium lg:flex",
                      dark ? "text-brand-100/90" : "text-ink-600",
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Truck size={14} className={dark ? "text-accent-300" : "text-brand-600"} aria-hidden="true" /> Express dispatch
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck size={14} className={dark ? "text-accent-300" : "text-brand-600"} aria-hidden="true" /> 100% authentic
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCcw size={14} className={dark ? "text-accent-300" : "text-brand-600"} aria-hidden="true" /> Easy 7-day returns
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* a single slide has nothing to rotate to */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
            className="absolute top-1/2 -left-4 z-20 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink-800 shadow-raised transition-all hover:scale-105 hover:border-brand-300 hover:text-brand-700 sm:flex lg:-left-5"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
            className="absolute top-1/2 -right-4 z-20 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink-800 shadow-raised transition-all hover:scale-105 hover:border-brand-300 hover:text-brand-700 sm:flex lg:-right-5"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 shadow-raised ring-1 ring-ink-900/5 backdrop-blur-md sm:bottom-5">
            <button
              type="button"
              onClick={() => setMode(playing ? "paused" : "playing")}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="flex size-7 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-100"
            >
              {playing ? <Pause size={13} fill="currentColor" aria-hidden="true" /> : <Play size={13} fill="currentColor" aria-hidden="true" />}
            </button>
            <div className="flex items-center gap-1.5 px-1" role="group" aria-label="Choose slide">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="flex h-5 items-center"
                >
                  {i === index ? (
                    <span className="relative block h-1.5 w-7 overflow-hidden rounded-full bg-ink-200">
                      {/* fills over the slide's time while the banner rotates */}
                      <span
                        key={`${index}-${round}-${running}`}
                        className="absolute inset-0 origin-left rounded-full bg-brand-600"
                        style={running ? { animation: `hero-progress ${INTERVAL}ms linear` } : undefined}
                      />
                    </span>
                  ) : (
                    <span className="block h-1.5 w-1.5 rounded-full bg-ink-300 transition-all duration-300 hover:bg-brand-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
