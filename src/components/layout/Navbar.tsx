"use client";

import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/investigadores", label: t("researchers") },
    { href: "/publicacoes", label: t("publications") },
    { href: "/revistas", label: t("journals") },
    { href: "/areas", label: t("areas") },
    { href: "/instituicoes", label: t("institutions") },
    { href: "/sobre", label: t("about") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e2e8f0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo.svg"
              alt="Portal de Investigadores de Cabo Verde"
              width={200}
              height={38}
              priority
              className="h-9 w-auto hidden sm:block"
            />
            <Image
              src="/logo-icon.svg"
              alt="Portal de Investigadores CV"
              width={36}
              height={36}
              priority
              className="h-9 w-9 sm:hidden"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  pathname.startsWith(link.href)
                    ? "bg-[#ddeaf9] text-[#1f4080]"
                    : "text-[#475569] hover:bg-[#f0f6ff] hover:text-[#1f4080]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: search + language + auth */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/pesquisa"
              className="hidden sm:flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#1f4080] px-2 py-1.5 rounded-md hover:bg-[#f0f6ff] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className="hidden md:inline">{t("advancedSearch")}</span>
            </Link>

            <LanguageSwitcher />

            <Link
              href="/auth"
              className="text-sm font-medium text-[#1f4080] border border-[#1f4080] px-3 py-1.5 rounded-lg hover:bg-[#1f4080] hover:text-white transition-colors"
            >
              {t("login")}
            </Link>
            <Link
              href="/auth?tab=register"
              className="text-sm font-medium text-white bg-[#1f4080] px-3 py-1.5 rounded-lg hover:bg-[#14284f] transition-colors hidden sm:block"
            >
              {t("register")}
            </Link>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-md text-[#475569] hover:bg-[#f0f6ff]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <>
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden py-3 border-t border-[#e2e8f0] animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname.startsWith(link.href)
                      ? "bg-[#ddeaf9] text-[#1f4080]"
                      : "text-[#475569] hover:bg-[#f0f6ff] hover:text-[#1f4080]"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile lang switcher */}
              <div className="flex items-center gap-2 px-1 mt-1 pt-2 border-t border-[#e2e8f0]">
                <span className="text-xs text-[#94a3b8] font-medium">Idioma:</span>
                <LanguageSwitcher />
              </div>

              <div className="flex gap-2 mt-1 pt-2 border-t border-[#e2e8f0]">
                <Link
                  href="/auth"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 text-center text-sm font-medium text-[#1f4080] border border-[#1f4080] px-3 py-2 rounded-lg"
                >
                  {t("login")}
                </Link>
                <Link
                  href="/auth?tab=register"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 text-center text-sm font-medium text-white bg-[#1f4080] px-3 py-2 rounded-lg"
                >
                  {t("register")}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
