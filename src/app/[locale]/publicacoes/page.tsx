import Link from "next/link";
import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import SearchBar from "@/components/ui/SearchBar";
import { publications, areas } from "@/lib/data";

export const metadata: Metadata = { title: "Publicações" };

const typeLabels: Record<string, string> = {
  article: "Artigo",
  thesis: "Tese",
  conference: "Conferência",
  book: "Livro",
};

const typeVariants: Record<string, "navy" | "teal" | "amber" | "purple"> = {
  article: "navy",
  thesis: "teal",
  conference: "amber",
  book: "purple",
};

export default function PublicacoesPage() {
  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Publicações Científicas</h1>
          <p className="text-[#a8c8f0] text-lg mb-6 max-w-xl">
            Base de dados de artigos, teses e publicações de investigadores cabo-verdianos.
          </p>
          <SearchBar placeholder="Pesquisar por título, autor, DOI ou palavras-chave..." />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 sticky top-20">
              <h3 className="font-semibold text-[#0d1b35] mb-4 text-sm uppercase tracking-wider">Filtrar</h3>

              <div className="mb-5">
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Tipo</h4>
                <div className="space-y-1.5">
                  {Object.entries(typeLabels).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-[#1f4080]" />
                      <span className="text-sm text-[#475569]">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Área</h4>
                <div className="space-y-1.5">
                  {areas.slice(0, 6).map((area) => (
                    <label key={area.id} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-[#1f4080]" />
                      <span className="text-sm text-[#475569]">{area.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Ano</h4>
                <div className="flex gap-2">
                  <input type="number" placeholder="2010" className="w-full border border-[#e2e8f0] rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-[#2a5ba8]" />
                  <span className="text-[#94a3b8] self-center">–</span>
                  <input type="number" placeholder="2025" className="w-full border border-[#e2e8f0] rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-[#2a5ba8]" />
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#475569] mb-2 uppercase tracking-wider">Acesso</h4>
                <div className="space-y-1.5">
                  {["Acesso Aberto", "Com DOI", "Com PDF"].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-[#1f4080]" />
                      <span className="text-sm text-[#475569]">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Publications List */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <p className="text-sm text-[#475569]">
                <strong className="text-[#0d1b35]">{publications.length}</strong> publicações encontradas
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#94a3b8]">Ordenar:</span>
                <select className="text-sm border border-[#e2e8f0] rounded-lg px-2 py-1.5 text-[#475569] focus:outline-none focus:border-[#2a5ba8]">
                  <option>Mais Recentes</option>
                  <option>Mais Citados</option>
                  <option>Relevância</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {publications.map((pub) => (
                <Link
                  key={pub.id}
                  href={`/publicacoes/${pub.id}`}
                  className="block bg-white rounded-2xl border border-[#e2e8f0] p-5 card-hover group"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-[#ddeaf9] flex items-center justify-center text-[#1f4080] mt-0.5 hidden sm:flex">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <Badge variant={typeVariants[pub.type] ?? "default"}>
                          {typeLabels[pub.type]}
                        </Badge>
                        {pub.pdfUrl && (
                          <Badge variant="teal">PDF</Badge>
                        )}
                      </div>

                      <h3 className="font-semibold text-[#0d1b35] group-hover:text-[#1f4080] transition-colors mb-2 leading-snug">
                        {pub.title}
                      </h3>

                      <p className="text-sm text-[#475569] line-clamp-2 mb-3">{pub.abstract}</p>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
                        <span className="text-[#475569] font-medium">{pub.authors.join("; ")}</span>
                        <span>·</span>
                        <span className="text-[#2a5ba8] font-medium">{pub.journal}</span>
                        <span>·</span>
                        <span>{pub.year}</span>
                        <span>·</span>
                        <span className="font-medium text-[#475569]">{pub.citations} citações</span>
                        {pub.doi && (
                          <>
                            <span>·</span>
                            <span className="font-mono text-[#94a3b8]">DOI: {pub.doi}</span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {pub.keywords.map((kw) => (
                          <span key={kw} className="text-[10px] bg-[#f1f5f9] text-[#64748b] px-2 py-0.5 rounded-full">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-end gap-2 hidden sm:flex">
                      <Badge variant="gray">{pub.area}</Badge>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-10">
              <button className="px-3 py-2 rounded-lg border border-[#e2e8f0] text-sm text-[#475569] hover:bg-[#f1f5f9]">← Anterior</button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={`w-9 h-9 rounded-lg text-sm font-medium ${p === 1 ? "bg-[#1f4080] text-white" : "border border-[#e2e8f0] text-[#475569] hover:bg-[#f1f5f9]"}`}>
                  {p}
                </button>
              ))}
              <button className="px-3 py-2 rounded-lg border border-[#e2e8f0] text-sm text-[#475569] hover:bg-[#f1f5f9]">Próximo →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
