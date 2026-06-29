"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useState, useRef, useEffect } from "react";
import { routing } from "@/i18n/routing";

const localeConfig: Record<string, { label: string; flag: string; name: string }> = {
  pt: { label: "PT", flag: "🇨🇻", name: "Português" },
  en: { label: "EN", flag: "🇬🇧", name: "English" },
  fr: { label: "FR", flag: "🇫🇷", name: "Français" },
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale });
    setOpen(false);
  }

  const current = localeConfig[locale] ?? localeConfig["pt"];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Mudar idioma"
        className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm text-[#475569] hover:bg-[#f0f6ff] hover:text-[#1f4080] transition-colors"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="font-medium tracking-wide">{current.label}</span>
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 bg-white rounded-xl border border-[#e2e8f0] shadow-lg py-1.5 min-w-[140px] z-50 animate-fade-in">
          {routing.locales.map((loc) => {
            const cfg = localeConfig[loc] ?? { label: loc, flag: "🌐", name: loc };
            const isActive = loc === locale;
            return (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-[#f0f6ff] text-[#1f4080] font-semibold"
                    : "text-[#475569] hover:bg-[#f8fafc] hover:text-[#1f4080]"
                }`}
              >
                <span className="text-base leading-none">{cfg.flag}</span>
                <span>{cfg.name}</span>
                {isActive && (
                  <svg
                    className="ml-auto"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
