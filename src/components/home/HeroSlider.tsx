"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import type { HeroBanner } from "@/lib/api/banners";

const AUTOPLAY_DELAY = 6000;

const labelColorMap: Record<string, string> = {
  amber: "bg-[#f59e0b] text-[#0d1b35]",
  teal:  "bg-[#0d9488] text-white",
  navy:  "bg-[#1B3F7A] text-white",
  white: "bg-white text-[#0d1b35]",
};

type Props = { banners: HeroBanner[] };

export default function HeroSlider({ banners }: Props) {
  const [current, setCurrent]       = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [paused, setPaused]         = useState(false);
  const timerRef                    = useRef<ReturnType<typeof setTimeout> | null>(null);
  const total                       = banners.length;

  const goTo = useCallback(
    (index: number) => {
      if (transitioning || index === current) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((index + total) % total);
        setTransitioning(false);
      }, 320);
    },
    [current, total, transitioning]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (paused || total <= 1) return;
    timerRef.current = setTimeout(next, AUTOPLAY_DELAY);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, paused, next, total]);

  // Keyboard navigation
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft")  prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  if (!banners.length) return null;

  const banner = banners[current];
  const href   = banner.publicationId ? `/publicacoes/${banner.publicationId}` : "/publicacoes";

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "480px", height: "clamp(420px, 55vw, 600px)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Publicações em destaque"
    >
      {/* Slides */}
      {banners.map((b, i) => {
        const isActive = i === current;
        const isNext   = i === (current + 1) % total;
        return (
          <div
            key={b.documentId}
            aria-hidden={!isActive}
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 10 : 0 }}
          >
            {/* Background image or color */}
            {b.backgroundImageUrl ? (
              <Image
                src={b.backgroundImageUrl}
                alt={b.backgroundImageAlt ?? b.title}
                fill
                className="object-cover"
                priority={i === 0}
                sizes="100vw"
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{ background: buildGradient(b.backgroundColorFallback, i) }}
              />
            )}

            {/* Overlay gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
          </div>
        );
      })}

      {/* Content — always rendered, animates with slide */}
      <div
        className="relative z-20 h-full flex flex-col justify-end pb-12 sm:pb-16"
        style={{ opacity: transitioning ? 0 : 1, transition: "opacity 0.32s ease" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Label badge */}
            {banner.label && (
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-4 ${labelColorMap[banner.labelColor ?? "amber"]}`}>
                {banner.label}
              </span>
            )}

            {/* Area + Year metadata */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-white/60 mb-3">
              {banner.publicationArea && <span className="text-white/80 font-medium">{banner.publicationArea}</span>}
              {banner.publicationYear && <><span>·</span><span>{banner.publicationYear}</span></>}
              {banner.authors && banner.authors.length > 0 && (
                <><span>·</span><span>{banner.authors.slice(0, 2).join(", ")}{banner.authors.length > 2 ? " et al." : ""}</span></>
              )}
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-4 drop-shadow-md">
              {banner.title}
            </h2>

            {/* Description */}
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 line-clamp-3 max-w-xl">
              {banner.description}
            </p>

            {/* CTA */}
            <Link
              href={href}
              className="inline-flex items-center gap-2 bg-[#f59e0b] text-[#0d1b35] font-bold px-5 py-3 rounded-xl hover:bg-[#fbbf24] transition-colors shadow-lg shadow-amber-500/30 text-sm"
            >
              {banner.ctaText}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-1">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Slide anterior"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 hover:bg-black/55 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105 backdrop-blur-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="Próximo slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 hover:bg-black/55 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105 backdrop-blur-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}

      {/* Bottom bar: dots + progress */}
      {total > 1 && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Ir para slide ${i + 1}`}
              className="relative overflow-hidden rounded-full transition-all duration-300"
              style={{
                width:  i === current ? 28 : 8,
                height: 8,
                backgroundColor: i === current ? "#f59e0b" : "rgba(255,255,255,0.4)",
              }}
            >
              {/* progress bar inside active dot */}
              {i === current && !paused && (
                <span
                  className="absolute inset-y-0 left-0 bg-white/40 rounded-full"
                  style={{ animation: `widthProgress ${AUTOPLAY_DELAY}ms linear forwards` }}
                />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Slide counter top-right */}
      {total > 1 && (
        <div className="absolute top-4 right-4 sm:right-6 z-30 bg-black/30 backdrop-blur-sm text-white/80 text-xs font-mono px-3 py-1 rounded-full border border-white/10">
          {current + 1} / {total}
        </div>
      )}

      {/* Progress animation keyframe */}
      <style>{`
        @keyframes widthProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </section>
  );
}

function buildGradient(baseColor: string, index: number): string {
  const gradients = [
    `linear-gradient(135deg, ${baseColor} 0%, #0a7c73 100%)`,
    `linear-gradient(135deg, ${baseColor} 0%, #0d1b35 100%)`,
    `linear-gradient(135deg, ${baseColor} 0%, #14284f 100%)`,
    `linear-gradient(135deg, ${baseColor} 0%, #0c2461 100%)`,
  ];
  return gradients[index % gradients.length];
}
