import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import { areas, researchers, publications } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) return {};
  return {
    title: area.name,
    description: area.description,
  };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) notFound();

  const areaResearchers = researchers.filter((r) => r.area === area.name).slice(0, 4);
  const areaPubs = publications.filter((p) => p.area === area.name).slice(0, 4);
  const relatedAreas = areas.filter((a) => a.slug !== slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div
        className="pt-10 pb-20"
        style={{ background: `linear-gradient(135deg, ${area.color}dd, ${area.color}88)` }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/areas"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            ← Áreas Científicas
          </Link>
          <div className="flex items-center gap-5">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 shadow-lg"
              style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
            >
              {area.icon}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{area.name}</h1>
              <p className="text-white/70 text-sm">{area.description}</p>
            </div>
          </div>

          <div className="flex gap-8 mt-6">
            <div>
              <div className="text-2xl font-extrabold text-white">{area.researchers}</div>
              <div className="text-white/60 text-xs">investigadores</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">{area.publications}</div>
              <div className="text-white/60 text-xs">publicações</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Related Areas */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
              <h2 className="text-sm font-semibold text-[#0d1b35] mb-4 uppercase tracking-wide">Áreas Relacionadas</h2>
              <div className="flex flex-col gap-2">
                {relatedAreas.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/areas/${rel.slug}`}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#f0f6ff] transition-colors group"
                  >
                    <span className="text-lg">{rel.icon}</span>
                    <span className="text-sm text-[#475569] group-hover:text-[#1f4080] transition-colors">
                      {rel.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Featured Researchers */}
            {areaResearchers.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-[#0d1b35]">Investigadores</h2>
                  <Link href="/investigadores" className="text-sm text-[#2a5ba8] hover:underline">
                    Ver todos →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {areaResearchers.map((r) => (
                    <Link
                      key={r.id}
                      href={`/investigadores/${r.slug}`}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#f8fafc] hover:bg-[#f0f6ff] border border-[#e2e8f0] transition-colors group"
                    >
                      <Image
                        src={r.avatar}
                        alt={r.name}
                        width={40}
                        height={40}
                        className="rounded-full bg-[#ddeaf9] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#0d1b35] group-hover:text-[#1f4080] truncate transition-colors">
                          {r.name}
                        </div>
                        <div className="text-xs text-[#94a3b8] truncate">{r.title}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Publications */}
            {areaPubs.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-[#0d1b35]">Publicações Recentes</h2>
                  <Link href="/publicacoes" className="text-sm text-[#2a5ba8] hover:underline">
                    Ver todas →
                  </Link>
                </div>
                <div className="space-y-4">
                  {areaPubs.map((pub) => (
                    <Link
                      key={pub.id}
                      href={`/publicacoes/${pub.id}`}
                      className="block p-4 rounded-xl bg-[#f8fafc] hover:bg-[#f0f6ff] border border-[#e2e8f0] transition-colors group"
                    >
                      <h3 className="font-medium text-[#0d1b35] group-hover:text-[#1f4080] text-sm mb-1 line-clamp-2 transition-colors">
                        {pub.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-xs text-[#94a3b8]">
                        <span>{pub.authors.slice(0, 2).join(", ")}</span>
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
