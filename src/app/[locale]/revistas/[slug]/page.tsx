import { notFound } from "next/navigation";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { journals, publications } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const journal = journals.find((j) => j.slug === slug);
  if (!journal) return {};
  return {
    title: journal.name,
    description: journal.description.slice(0, 160),
  };
}

export default async function JournalPage({ params }: Props) {
  const { slug } = await params;
  const journal = journals.find((j) => j.slug === slug);
  if (!journal) notFound();

  const journalPubs = publications.filter((p) => p.journalSlug === slug);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="pt-10 pb-20" style={{ background: `linear-gradient(135deg, ${journal.coverColor}dd, ${journal.coverColor}99)` }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/revistas"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            ← Revistas
          </Link>
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Cover */}
            <div
              className="w-20 h-28 rounded-xl flex items-center justify-center text-white text-3xl font-black shadow-lg shrink-0"
              style={{ backgroundColor: `${journal.coverColor}cc` }}
            >
              {journal.name.charAt(0)}
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                <Badge variant="amber">{journal.area}</Badge>
                {journal.openAccess && <Badge variant="teal">Acesso Aberto</Badge>}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">{journal.name}</h1>
              <p className="text-white/70 text-sm mb-1">{journal.publisher}</p>
              <p className="text-white/60 text-xs font-mono">ISSN {journal.issn}{journal.eissn ? ` · eISSN ${journal.eissn}` : ""}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Stats */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <div className="flex flex-col gap-3">
                {[
                  { label: "Factor de Impacto", value: journal.impact.toFixed(2) },
                  { label: "Artigos Indexados", value: journal.articles.toLocaleString() },
                  { label: "Periodicidade", value: journal.frequency },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-sm">
                    <span className="text-[#94a3b8]">{s.label}</span>
                    <span className="font-semibold text-[#0d1b35]">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Article */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <h2 className="text-sm font-semibold text-[#0d1b35] mb-1">Submeter Artigo</h2>
              <p className="text-xs text-[#94a3b8] mb-4">Submeta o seu trabalho para publicação nesta revista.</p>
              <button
                className="w-full text-sm font-semibold text-white py-2.5 px-4 rounded-xl transition-colors"
                style={{ backgroundColor: journal.coverColor }}
              >
                Submeter
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Description */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <h2 className="text-lg font-bold text-[#0d1b35] mb-3">Sobre a Revista</h2>
              <p className="text-[#475569] leading-relaxed text-sm">{journal.description}</p>
            </div>

            {/* Articles */}
            {journalPubs.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
                <h2 className="text-lg font-bold text-[#0d1b35] mb-4">Artigos Recentes</h2>
                <div className="space-y-4">
                  {journalPubs.map((pub) => (
                    <Link
                      key={pub.id}
                      href={`/publicacoes/${pub.id}`}
                      className="block p-4 rounded-xl bg-[#f8fafc] hover:bg-[#f0f6ff] border border-[#e2e8f0] transition-colors group"
                    >
                      <h3 className="font-medium text-[#0d1b35] group-hover:text-[#1f4080] text-sm mb-1 line-clamp-2 transition-colors">
                        {pub.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-xs text-[#94a3b8]">
                        <span>{pub.authors.join(", ")}</span>
                        <span>·</span>
                        <span>{pub.year}</span>
                        <span>·</span>
                        <span>{pub.citations} cit.</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
