import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { researchers, publications } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const researcher = researchers.find((r) => r.slug === slug);
  if (!researcher) return {};
  return {
    title: researcher.name,
    description: researcher.bio.slice(0, 160),
  };
}

export default async function ResearcherPage({ params }: Props) {
  const { slug } = await params;
  const researcher = researchers.find((r) => r.slug === slug);
  if (!researcher) notFound();

  const researcherPubs = publications
    .filter((p) => p.authors.some((a) => a.toLowerCase().includes(researcher.name.split(" ").pop()!.toLowerCase())))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0d1b35] via-[#1f4080] to-[#14284f] pt-10 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/investigadores"
            className="inline-flex items-center gap-1.5 text-[#a8c8f0] hover:text-white text-sm mb-6 transition-colors"
          >
            ← Investigadores
          </Link>
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Image
              src={researcher.avatar}
              alt={researcher.name}
              width={96}
              height={96}
              className="rounded-2xl bg-[#ddeaf9] shrink-0 ring-4 ring-white/20"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{researcher.name}</h1>
              <p className="text-[#a8c8f0] mb-2">{researcher.title}</p>
              <p className="text-[#6b9fdf] text-sm mb-3">{researcher.institution}</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="amber">{researcher.area}</Badge>
                {researcher.areas.map((a) => (
                  <Badge key={a} variant="default" className="text-xs">{a}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Metrics */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <h2 className="text-sm font-semibold text-[#0d1b35] mb-4 uppercase tracking-wide">Métricas</h2>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "Publicações", value: researcher.publications },
                  { label: "Citações", value: researcher.citations.toLocaleString() },
                  { label: "h-index", value: researcher.hIndex },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-extrabold text-[#1f4080]">{m.value}</div>
                    <div className="text-xs text-[#94a3b8] mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* External Profiles */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <h2 className="text-sm font-semibold text-[#0d1b35] mb-4 uppercase tracking-wide">Perfis Externos</h2>
              <div className="flex flex-col gap-2">
                {researcher.orcid && (
                  <a
                    href={`https://orcid.org/${researcher.orcid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-[#475569] hover:text-[#1f4080] transition-colors"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#a6ce39] flex items-center justify-center text-white text-xs font-bold shrink-0">iD</span>
                    <span className="truncate">ORCID: {researcher.orcid}</span>
                  </a>
                )}
                {researcher.scopus && (
                  <a
                    href={`https://www.scopus.com/authid/detail.uri?authorId=${researcher.scopus}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-[#475569] hover:text-[#1f4080] transition-colors"
                  >
                    <span className="w-7 h-7 rounded bg-[#e87722] flex items-center justify-center text-white text-xs font-bold shrink-0">S</span>
                    <span className="truncate">Scopus: {researcher.scopus}</span>
                  </a>
                )}
                {researcher.scholar && (
                  <a
                    href={`https://scholar.google.com/citations?user=${researcher.scholar}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-[#475569] hover:text-[#1f4080] transition-colors"
                  >
                    <span className="w-7 h-7 rounded bg-[#4285f4] flex items-center justify-center text-white text-xs font-bold shrink-0">G</span>
                    <span className="truncate">Google Scholar</span>
                  </a>
                )}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <h2 className="text-sm font-semibold text-[#0d1b35] mb-4 uppercase tracking-wide">Contacto</h2>
              <a
                href={`mailto:${researcher.email}`}
                className="flex items-center gap-2 text-sm text-[#2a5ba8] hover:underline break-all"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                {researcher.email}
              </a>
            </div>

            {/* CV Download */}
            <div className="bg-gradient-to-br from-[#1f4080] to-[#14284f] rounded-2xl p-5 text-white">
              <h2 className="text-sm font-semibold mb-1">Curriculum Vitae Académico</h2>
              <p className="text-[#a8c8f0] text-xs mb-4">Descarregue o CV completo em formato PDF.</p>
              <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Descarregar CV
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Bio */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <h2 className="text-lg font-bold text-[#0d1b35] mb-3">Biografia</h2>
              <p className="text-[#475569] leading-relaxed">{researcher.bio}</p>
            </div>

            {/* Publications */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-[#0d1b35]">
                  Publicações <span className="text-sm text-[#94a3b8] font-normal">({researcher.publications} total)</span>
                </h2>
                <Link href="/publicacoes" className="text-sm text-[#2a5ba8] hover:underline">
                  Ver todas →
                </Link>
              </div>

              {researcherPubs.length > 0 ? (
                <div className="space-y-4">
                  {researcherPubs.map((pub) => (
                    <Link
                      key={pub.id}
                      href={`/publicacoes/${pub.id}`}
                      className="block p-4 rounded-xl bg-[#f8fafc] hover:bg-[#f0f6ff] border border-[#e2e8f0] transition-colors group"
                    >
                      <h3 className="font-medium text-[#0d1b35] group-hover:text-[#1f4080] text-sm mb-1 line-clamp-2 transition-colors">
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
              ) : (
                <p className="text-sm text-[#94a3b8]">Publicações a serem carregadas.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
