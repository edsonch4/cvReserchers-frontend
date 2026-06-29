"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  placeholder?: string;
  size?: "default" | "hero";
  className?: string;
  defaultValue?: string;
};

export default function SearchBar({
  placeholder = "Pesquisar investigadores, publicações, revistas...",
  size = "default",
  className,
  defaultValue = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/pesquisa?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className={cn("relative flex w-full", className)}>
      <div className="relative flex-1">
        <svg
          className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8] pointer-events-none",
            size === "hero" ? "w-5 h-5" : "w-4 h-4"
          )}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full bg-white border border-[#e2e8f0] rounded-l-xl text-[#0f172a] placeholder-[#94a3b8]",
            "focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition",
            size === "hero"
              ? "pl-12 pr-4 py-3.5 text-base"
              : "pl-10 pr-4 py-2.5 text-sm"
          )}
        />
      </div>
      <button
        type="submit"
        className={cn(
          "bg-[#1f4080] text-white font-semibold hover:bg-[#14284f] transition-colors rounded-r-xl shrink-0",
          size === "hero" ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm"
        )}
      >
        Pesquisar
      </button>
    </form>
  );
}
