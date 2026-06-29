"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import SearchBar from "@/components/ui/SearchBar";
import { researchers, publications, journals, areas } from "@/lib/data";

type Tab = "tudo" | "investigadores" | "publicacoes" | "revistas";

function PesquisaContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [tab, setTab] = useState<Tab>("tudo");

  const filteredResearchers = researchers.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.area.toLowerCase().includes(query.toLowerCase()) ||
      r.institution.toLowerCase().includes(query.toLowerCase()) ||
      r.areas.some((a) => a.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredPubs = publications.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.abstract.toLowerCase().includes(query.toLowerCase()) ||
      p.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase())) ||
      p.authors.some((a) => a.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredJournals = journals.filter(
    (j) =>
      j.name.toLowerCase().includes(query.toLowerCase()) ||
      j.area.toLowerCase().includes(query.toLowerCase())
  );

  const total = filteredResearchers.length + filteredPubs.length + filteredJournals.length;

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "tudo", label: "Tudo", count: total },
    { key: "investigadores", label: "Investigadores", count: filteredResearchers.length },
    { key: "publicacoes", label: "Publicações", count: filteredPubs.length },
    { key: "revistas", label: "Revistas", count: filteredJournals.length },
  ];

  return (
    <div>
      {/* Search header */}
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-white mb-4">Pesquisa Avançada</h1>
          <SearchBar size="hero" defaultValue={query} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {query ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-[#475569] text-sm">
                {total > 0
                  ? <><strong className="text-[#0d1b35]">{total}</strong> resultados para <strong className="text-[#0d1b35]">&ldquo;{query}&rdquo;</strong></>
                  : <>Sem resultados para <strong className="text-[#0d1b35]">&ldquo;{query}&rdquo;</strong></>
                }
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 border-b border-[#e2e8f0] overflow-x-auto">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
                    tab === t.key
                      ? "border-[#1f4080] text-[#1f4080]"
                      : "border-transparent text-[#475569] hover:text-[#0d1b35]"
                  }`}
                >
                  {t.label}
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                    tab === t.key ? "bg-[#ddeaf9] text-[#1f4080]" : "bg-[#f1f5f9] text-[#94a3b8]"
                  }`}>
                    {t.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="space-y-8">
              {/* Researchers */}
              {(tab === "tudo" || tab === "investigadores") && filteredResearchers.length > 0 && (
                <section>
                  {tab === "tudo" && (
                    <h2 className="text-base font-semibold text-[#0d1b35] mb-4 flex items-center gap-2">
                      Investigadores
                      <span className="text-xs text-[#94a3b8] font-normal">({filteredResearchers.length})</span>
                    </h2>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredResearchers.slice(0, tab === "tudo" ? 3 : 20).map((r) => (
                      <Link key={r.id} href={`/investigadores/${r.slug}`}
                        className="bg-white rounded-2xl border border-[#e2e8f0] p-4 card-hover group flex items-start gap-3">
                        <Image src={r.avatar} alt={r.name} width={44} height={44}
                          className="rounded-full bg-[#ddeaf9] shrink-0" />
                        <div className="min-w-0">
                          <h3 className="font-semibold text-sm text-[#0d1b35] group-hover:text-[#1f4080] transition-colors line-clamp-1">
                            {r.name}
                          </h3>
                          <p className="text-xs text-[#94a3b8] line-clamp-1">{r.title}</p>
                          <Badge variant="default" className="mt-1.5">{r.area}</Badge>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Publications */}
              {(tab === "tudo" || tab === "publicacoes") && filteredPubs.length > 0 && (
                <section>
                  {tab === "tudo" && (
                    <h2 className="text-base font-semibold text-[#0d1b35] mb-4 flex items-center gap-2">
                      Publicações
                      <span className="text-xs text-[#94a3b8] font-normal">({filteredPubs.length})</span>
                    </h2>
                  )}
                  <div className="space-y-3">
                    {filteredPubs.slice(0, tab === "tudo" ? 3 : 20).map((pub) => (
                      <Link key={pub.id} href={`/publicacoes/${pub.id}`}
                        className="block bg-white rounded-2xl border border-[#e2e8f0] p-4 card-hover group">
                        <h3 className="font-semibold text-sm text-[#0d1b35] group-hover:text-[#1f4080] transition-colors mb-1">
                          {pub.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 text-xs text-[#94a3b8]">
                          <span className="text-[#2a5ba8]">{pub.journal}</span>
                          <span>·</span>
                          <span>{pub.year}</span>
                          <span>·</span>
                          <span>{pub.citations} citações</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Journals */}
              {(tab === "tudo" || tab === "revistas") && filteredJournals.length > 0 && (
                <section>
                  {tab === "tudo" && (
                    <h2 className="text-base font-semibold text-[#0d1b35] mb-4 flex items-center gap-2">
                      Revistas
                      <span className="text-xs text-[#94a3b8] font-normal">({filteredJournals.length})</span>
                    </h2>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredJournals.slice(0, tab === "tudo" ? 2 : 20).map((j) => (
                      <Link key={j.id} href={`/revistas/${j.slug}`}
                        className="bg-white rounded-2xl border border-[#e2e8f0] p-4 card-hover group flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                          style={{ backgroundColor: j.coverColor }}>
                          {j.name.split(" ").slice(0, 2).map(w => w[0]).join("")}
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm text-[#0d1b35] group-hover:text-[#1f4080] transition-colors line-clamp-1">
                            {j.name}
                          </h3>
                          <p className="text-xs text-[#94a3b8]">IF: {j.impact} · {j.articles} artigos</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {total === 0 && (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-lg font-semibold text-[#0d1b35] mb-2">Sem resultados</h3>
                  <p className="text-[#475569] mb-6">Tente pesquisar com outros termos ou explore por área científica.</p>
                  <Link href="/areas" className="inline-flex items-center gap-2 bg-[#1f4080] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-[#14284f] transition-colors">
                    Explorar Áreas Científicas
                  </Link>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Empty state — show filters */
          <div className="max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold text-[#0d1b35] mb-6">Explore por Área</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {areas.map((area) => (
                <Link key={area.id} href={`/pesquisa?q=${encodeURIComponent(area.name)}`}
                  className="bg-white rounded-xl border border-[#e2e8f0] p-4 card-hover text-center group">
                  <div className="text-2xl mb-1">{area.icon}</div>
                  <p className="text-xs font-semibold text-[#475569] group-hover:text-[#1f4080] transition-colors">
                    {area.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PesquisaPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[#94a3b8]">A carregar...</div>}>
      <PesquisaContent />
    </Suspense>
  );
}
