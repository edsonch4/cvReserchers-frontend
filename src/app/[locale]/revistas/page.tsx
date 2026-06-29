import Link from "next/link";
import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import SearchBar from "@/components/ui/SearchBar";
import { journals, areas } from "@/lib/data";

export const metadata: Metadata = { title: "Revistas Científicas" };

export default function RevistasPage() {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Revistas Científicas</h1>
          <p className="text-[#a8c8f0] text-lg mb-6 max-w-xl">
            Catálogo de revistas científicas nacionais e internacionais onde investigadores cabo-verdianos publicam.
          </p>
          <SearchBar placeholder="Pesquisar por nome, ISSN ou área..." />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Area filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button className="px-4 py-2 rounded-full text-sm font-medium bg-[#1f4080] text-white">Todas</button>
          {areas.slice(0, 5).map((area) => (
            <button key={area.id} className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-[#e2e8f0] text-[#475569] hover:border-[#2a5ba8] hover:text-[#1f4080] transition-colors">
              {area.name}
            </button>
          ))}
        </div>

        {/* Journals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {journals.map((journal) => (
            <Link
              key={journal.id}
              href={`/revistas/${journal.slug}`}
              className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden card-hover group"
            >
              {/* Color header */}
              <div
                className="h-2 w-full"
                style={{ backgroundColor: journal.coverColor }}
              />

              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className="w-12 h-14 rounded-lg flex items-center justify-center shrink-0 text-white text-xs font-bold text-center leading-tight p-1"
                    style={{ backgroundColor: journal.coverColor }}
                  >
                    {journal.name.split(" ").slice(0, 2).map(w => w[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#0d1b35] text-sm group-hover:text-[#1f4080] transition-colors line-clamp-2 leading-snug">
                      {journal.name}
                    </h3>
                    <p className="text-xs text-[#94a3b8] mt-0.5">{journal.publisher}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  <Badge variant="default">{journal.area}</Badge>
                  {journal.openAccess && <Badge variant="teal">Acesso Aberto</Badge>}
                </div>

                <p className="text-xs text-[#475569] line-clamp-2 mb-4">{journal.description}</p>

                <div className="grid grid-cols-3 gap-2 text-center bg-[#f8fafc] rounded-xl p-3">
                  <div>
                    <div className="text-base font-bold text-[#1f4080]">{journal.impact}</div>
                    <div className="text-[10px] text-[#94a3b8]">Impact Factor</div>
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#1f4080]">{journal.articles.toLocaleString()}</div>
                    <div className="text-[10px] text-[#94a3b8]">Artigos</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-[#1f4080]">{journal.frequency}</div>
                    <div className="text-[10px] text-[#94a3b8]">Freq.</div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#f1f5f9] flex items-center justify-between text-xs">
                  <span className="text-[#94a3b8]">ISSN: <span className="font-mono text-[#475569]">{journal.issn}</span></span>
                  {journal.eissn && (
                    <span className="text-[#94a3b8]">e-ISSN: <span className="font-mono text-[#475569]">{journal.eissn}</span></span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
