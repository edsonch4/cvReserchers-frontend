import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import SearchBar from "@/components/ui/SearchBar";
import { researchers, areas } from "@/lib/data";

export const metadata: Metadata = { title: "Investigadores" };

export default function InvestigadoresPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Investigadores</h1>
          <p className="text-[#a8c8f0] text-lg mb-6 max-w-xl">
            Conheça os investigadores científicos de Cabo Verde e aceda aos seus perfis, publicações e redes de colaboração.
          </p>
          <SearchBar placeholder="Pesquisar investigador, área ou instituição..." />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sticky top-20">
              <h3 className="font-semibold text-[#0d1b35] mb-4 text-sm uppercase tracking-wider">Filtrar por</h3>

              <div className="mb-5">
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Área Científica</h4>
                <div className="space-y-1.5">
                  {areas.map((area) => (
                    <label key={area.id} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="rounded text-[#1f4080]" />
                      <span className="text-sm text-[#475569] group-hover:text-[#0d1b35] transition-colors">
                        {area.name}
                      </span>
                      <span className="ml-auto text-xs text-[#94a3b8]">{area.researchers}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Ordenar por</h4>
                <select className="w-full text-sm border border-[#e2e8f0] rounded-lg px-3 py-2 text-[#475569] focus:outline-none focus:border-[#2a5ba8]">
                  <option>Mais Citados</option>
                  <option>Mais Publicações</option>
                  <option>Nome (A-Z)</option>
                  <option>h-index</option>
                </select>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Integração</h4>
                <div className="space-y-1.5">
                  {["Com ORCID", "Com Scopus", "Com Google Scholar"].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-[#1f4080]" />
                      <span className="text-sm text-[#475569]">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Researchers Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-[#475569]">
                <strong className="text-[#0d1b35]">{researchers.length}</strong> investigadores encontrados
              </p>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg bg-[#1f4080] text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                  </svg>
                </button>
                <button className="p-2 rounded-lg bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {researchers.map((r) => (
                <Link
                  key={r.id}
                  href={`/investigadores/${r.slug}`}
                  className="bg-white rounded-2xl border border-[#e2e8f0] p-5 card-hover group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={r.avatar}
                      alt={r.name}
                      width={56}
                      height={56}
                      className="rounded-full bg-[#ddeaf9]"
                    />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[#0d1b35] text-sm group-hover:text-[#1f4080] transition-colors line-clamp-1">
                        {r.name}
                      </h3>
                      <p className="text-xs text-[#94a3b8] mt-0.5 line-clamp-1">{r.title}</p>
                      <p className="text-xs text-[#475569] line-clamp-1">{r.institution}</p>
                    </div>
                  </div>

                  <Badge variant="default" className="mb-3">{r.area}</Badge>

                  <p className="text-xs text-[#475569] line-clamp-3 mb-4">{r.bio}</p>

                  <div className="grid grid-cols-3 gap-2 text-center border-t border-[#f1f5f9] pt-3">
                    {[
                      { label: "Publicações", value: r.publications },
                      { label: "Citações", value: r.citations },
                      { label: "h-index", value: r.hIndex },
                    ].map((m) => (
                      <div key={m.label}>
                        <div className="text-base font-bold text-[#1f4080]">{m.value.toLocaleString()}</div>
                        <div className="text-[10px] text-[#94a3b8]">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-[#f1f5f9]">
                    {r.orcid && (
                      <span className="inline-flex items-center gap-1 bg-[#a6ce39]/15 text-[#5e8c00] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        ORCID
                      </span>
                    )}
                    {r.scopus && (
                      <span className="inline-flex items-center gap-1 bg-[#e9711c]/10 text-[#e9711c] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Scopus
                      </span>
                    )}
                    {r.scholar && (
                      <span className="inline-flex items-center gap-1 bg-[#4285f4]/10 text-[#4285f4] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Scholar
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-10">
              <button className="px-3 py-2 rounded-lg border border-[#e2e8f0] text-sm text-[#475569] hover:bg-[#f1f5f9]">
                ← Anterior
              </button>
              {[1, 2, 3, "…", 12].map((p, i) => (
                <button
                  key={i}
                  className={`w-9 h-9 rounded-lg text-sm font-medium ${
                    p === 1
                      ? "bg-[#1f4080] text-white"
                      : "border border-[#e2e8f0] text-[#475569] hover:bg-[#f1f5f9]"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button className="px-3 py-2 rounded-lg border border-[#e2e8f0] text-sm text-[#475569] hover:bg-[#f1f5f9]">
                Próximo →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
