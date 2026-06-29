import Link from "next/link";
import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import SearchBar from "@/components/ui/SearchBar";
import { institutions } from "@/lib/data";

export const metadata: Metadata = { title: "Instituições" };

const typeLabels: Record<string, string> = {
  university: "Universidade",
  research_center: "Centro de Investigação",
  hospital: "Hospital",
  government: "Governo",
};

const typeVariants: Record<string, "navy" | "teal" | "amber" | "purple"> = {
  university: "navy",
  research_center: "teal",
  hospital: "amber",
  government: "purple",
};

export default function InstituicoesPage() {
  const universities = institutions.filter((i) => i.type === "university");
  const centers = institutions.filter((i) => i.type === "research_center");

  return (
    <div>
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Instituições</h1>
          <p className="text-[#a8c8f0] text-lg mb-6 max-w-xl">
            Universidades, centros de investigação e laboratórios que produzem conhecimento científico em Cabo Verde.
          </p>
          <SearchBar placeholder="Pesquisar instituição, cidade ou ilha..." />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Universidades", value: universities.length, icon: "🎓" },
            { label: "Centros de Investigação", value: centers.length, icon: "🔬" },
            { label: "Investigadores", value: institutions.reduce((s, i) => s + i.researchers, 0), icon: "👤" },
            { label: "Publicações", value: institutions.reduce((s, i) => s + i.publications, 0).toLocaleString(), icon: "📄" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl font-extrabold text-[#1f4080]">{s.value}</div>
              <div className="text-xs text-[#94a3b8] mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Universities */}
        <section>
          <h2 className="text-xl font-bold text-[#0d1b35] mb-5 flex items-center gap-2">
            🎓 Universidades
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {universities.map((inst) => (
              <div key={inst.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-6 card-hover">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-[#1f4080] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {inst.acronym}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d1b35] leading-snug mb-1">{inst.name}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant={typeVariants[inst.type] ?? "default"}>{typeLabels[inst.type]}</Badge>
                      <Badge variant="gray">{inst.island}</Badge>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#475569] line-clamp-3 mb-4">{inst.description}</p>

                <div className="grid grid-cols-3 gap-3 text-center bg-[#f8fafc] rounded-xl p-3 mb-4">
                  {[
                    { label: "Investigadores", value: inst.researchers },
                    { label: "Publicações", value: inst.publications },
                    { label: "Fundada", value: inst.founded },
                  ].map((m) => (
                    <div key={m.label}>
                      <div className="font-bold text-[#1f4080] text-base">{m.value}</div>
                      <div className="text-[10px] text-[#94a3b8]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#94a3b8]">📍 {inst.city}, {inst.island}</span>
                  {inst.website && (
                    <a href={inst.website} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-[#2a5ba8] hover:underline font-medium">
                      Site oficial →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Centers */}
        <section>
          <h2 className="text-xl font-bold text-[#0d1b35] mb-5 flex items-center gap-2">
            🔬 Centros de Investigação
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {centers.map((inst) => (
              <div key={inst.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 card-hover">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-[#0d9488] flex items-center justify-center text-white font-bold text-xs shrink-0 text-center leading-tight p-1">
                    {inst.acronym}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0d1b35] text-sm leading-snug">{inst.name}</h3>
                    <p className="text-xs text-[#94a3b8]">{inst.city}, {inst.island}</p>
                  </div>
                </div>

                <p className="text-xs text-[#475569] line-clamp-3 mb-4">{inst.description}</p>

                <div className="flex items-center justify-between text-xs border-t border-[#f1f5f9] pt-3">
                  <span><strong className="text-[#0d1b35]">{inst.researchers}</strong> <span className="text-[#94a3b8]">investigadores</span></span>
                  <span><strong className="text-[#0d1b35]">{inst.publications}</strong> <span className="text-[#94a3b8]">publicações</span></span>
                  <span className="text-[#94a3b8]">Fund. {inst.founded}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
