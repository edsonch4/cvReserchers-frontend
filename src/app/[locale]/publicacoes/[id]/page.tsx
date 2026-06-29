import { notFound } from "next/navigation";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { publications } from "@/lib/data";

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const pub = publications.find((p) => p.id === id);
  if (!pub) return {};
  return {
    title: pub.title,
    description: pub.abstract.slice(0, 160),
  };
}

const typeLabels: Record<string, string> = {
  article: "Artigo",
  thesis: "Tese",
  conference: "Conferência",
  book: "Livro",
};

export default async function PublicationPage({ params }: Props) {
  const { id } = await params;
  const pub = publications.find((p) => p.id === id);
  if (!pub) notFound();

  const apa = `${pub.authors.join(", ")}. (${pub.year}). ${pub.title}. ${pub.journal}${pub.doi ? `. https://doi.org/${pub.doi}` : "."}`;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0d1b35] via-[#1f4080] to-[#14284f] pt-10 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/publicacoes"
            className="inline-flex items-center gap-1.5 text-[#a8c8f0] hover:text-white text-sm mb-6 transition-colors"
          >
            ← Publicações
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="amber">{typeLabels[pub.type] ?? pub.type}</Badge>
            <Badge variant="teal">{pub.area}</Badge>
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug mb-4">
            {pub.title}
          </h1>
          <p className="text-[#6b9fdf] text-sm">
            {pub.authors.join(", ")} · {pub.year}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Metrics */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-[#475569]">Citações</span>
                <span className="text-2xl font-extrabold text-[#1f4080]">{pub.citations}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#475569]">Ano</span>
                <span className="text-lg font-bold text-[#0d1b35]">{pub.year}</span>
              </div>
            </div>

            {/* Journal */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <h2 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wide mb-2">Publicado em</h2>
              <Link
                href={`/revistas/${pub.journalSlug}`}
                className="text-sm font-medium text-[#1f4080] hover:underline"
              >
                {pub.journal}
              </Link>
            </div>

            {/* DOI / Access */}
            {pub.doi && (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
                <h2 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wide mb-2">DOI</h2>
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#2a5ba8] hover:underline break-all"
                >
                  {pub.doi}
                </a>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-2">
              {pub.doi && (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#1f4080] text-white text-sm font-medium py-2.5 px-4 rounded-xl hover:bg-[#14284f] transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" x2="21" y1="14" y2="3" />
                  </svg>
                  Aceder ao Artigo
                </a>
              )}
              {pub.pdfUrl && (
                <a
                  href={pub.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#f0f6ff] text-[#1f4080] text-sm font-medium py-2.5 px-4 rounded-xl hover:bg-[#ddeaf9] transition-colors"
                >
                  PDF
                </a>
              )}
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Abstract */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <h2 className="text-lg font-bold text-[#0d1b35] mb-3">Resumo</h2>
              <p className="text-[#475569] leading-relaxed text-sm">{pub.abstract}</p>
            </div>

            {/* Keywords */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <h2 className="text-sm font-bold text-[#0d1b35] mb-3 uppercase tracking-wide">Palavras-chave</h2>
              <div className="flex flex-wrap gap-2">
                {pub.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-3 py-1 text-xs rounded-full bg-[#f0f6ff] text-[#1f4080] border border-[#ddeaf9]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Authors */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <h2 className="text-sm font-bold text-[#0d1b35] mb-3 uppercase tracking-wide">Autores</h2>
              <div className="flex flex-wrap gap-2">
                {pub.authors.map((author) => (
                  <Link
                    key={author}
                    href={`/pesquisa?q=${encodeURIComponent(author)}`}
                    className="px-3 py-1.5 text-sm rounded-lg bg-[#f8fafc] text-[#475569] border border-[#e2e8f0] hover:bg-[#f0f6ff] hover:text-[#1f4080] transition-colors"
                  >
                    {author}
                  </Link>
                ))}
              </div>
            </div>

            {/* Citation */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <h2 className="text-sm font-bold text-[#0d1b35] mb-3 uppercase tracking-wide">Como Citar (APA)</h2>
              <div className="bg-[#f8fafc] rounded-xl p-4 border border-[#e2e8f0]">
                <p className="text-sm text-[#475569] leading-relaxed font-mono">{apa}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
