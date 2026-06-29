import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/ui/SearchBar";
import Badge from "@/components/ui/Badge";
import HeroSlider from "@/components/home/HeroSlider";
import { getHeroBanners } from "@/lib/api/banners";
import { researchers, publications, areas, stats } from "@/lib/data";

export default async function HomePage() {
  const [featuredResearchers, recentPublications, topAreas, banners] = await Promise.all([
    Promise.resolve(researchers.filter((r) => r.featured).slice(0, 4)),
    Promise.resolve(publications.slice(0, 4)),
    Promise.resolve(areas.slice(0, 6)),
    getHeroBanners(),
  ]);

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d1b35] via-[#1f4080] to-[#14284f] py-20 md:py-28">
        {/* decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2a5ba8]/30 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-[#0d9488]/20 blur-3xl" />
          <div className="absolute top-1/2 right-1/3 w-40 h-40 rounded-full bg-[#f59e0b]/10 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 animate-fade-in-up">
            <Badge variant="amber" className="mb-4 text-sm px-3 py-1">
              🇨🇻 Portal Nacional de Investigação Científica
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5">
              Descobrir, Conectar e{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f59e0b] to-[#2dd4bf]">
                Partilhar Ciência
              </span>
            </h1>
            <p className="text-[#a8c8f0] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              O ecossistema científico de Cabo Verde reunido num único portal. Aceda a investigadores, publicações e revistas de referência.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar size="hero" placeholder="Pesquisar investigadores, publicações, áreas..." />
            <div className="flex flex-wrap justify-center gap-2 mt-3 text-sm">
              <span className="text-[#6b9fdf]">Sugestões:</span>
              {["Malária", "Energias Renováveis", "Biodiversidade Marinha", "IA"].map((term) => (
                <Link
                  key={term}
                  href={`/pesquisa?q=${encodeURIComponent(term)}`}
                  className="text-[#a8c8f0] hover:text-white underline decoration-dotted transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/auth?tab=register"
              className="inline-flex items-center gap-2 bg-[#f59e0b] text-[#0d1b35] font-bold px-6 py-3 rounded-xl hover:bg-[#fbbf24] transition-colors shadow-lg shadow-amber-500/30"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" x2="19" y1="8" y2="14" />
                <line x1="22" x2="16" y1="11" y2="11" />
              </svg>
              Criar Perfil
            </Link>
            <Link
              href="/publicacoes"
              className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" />
                <line x1="16" x2="8" y1="17" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              Explorar Publicações
            </Link>
          </div>
        </div>
      </section>

      {/* ── Hero Slideshow ───────────────────────────────────── */}
      <HeroSlider banners={banners} />

      {/* ── Stats Bar ────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 divide-x divide-[#e2e8f0]">
            {[
              { label: "Investigadores", value: stats.researchers.toLocaleString() },
              { label: "Publicações", value: stats.publications.toLocaleString() },
              { label: "Instituições", value: stats.institutions },
              { label: "Revistas", value: stats.journals },
              { label: "Áreas Científicas", value: stats.areas },
              { label: "Países Parceiros", value: stats.countries },
            ].map((s, i) => (
              <div key={i} className="text-center px-3">
                <div className="text-2xl font-extrabold text-[#1f4080]">{s.value}</div>
                <div className="text-xs text-[#94a3b8] font-medium mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Researchers ─────────────────────────────── */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm font-semibold text-[#0d9488] uppercase tracking-wider mb-1">Destaques da Semana</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0d1b35]">Investigadores em Destaque</h2>
            </div>
            <Link href="/investigadores" className="text-sm text-[#2a5ba8] font-medium hover:underline hidden sm:block">
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredResearchers.map((researcher) => (
              <Link
                key={researcher.id}
                href={`/investigadores/${researcher.slug}`}
                className="bg-white rounded-2xl border border-[#e2e8f0] p-5 card-hover group"
              >
                <div className="flex items-start gap-3 mb-4">
                  <Image
                    src={researcher.avatar}
                    alt={researcher.name}
                    width={52}
                    height={52}
                    className="rounded-full bg-[#ddeaf9] shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#0d1b35] text-sm leading-tight group-hover:text-[#1f4080] transition-colors line-clamp-2">
                      {researcher.name}
                    </h3>
                    <p className="text-xs text-[#94a3b8] mt-0.5 line-clamp-1">{researcher.title}</p>
                  </div>
                </div>

                <Badge variant="default" className="mb-3 text-xs">{researcher.area}</Badge>

                <p className="text-xs text-[#475569] line-clamp-2 mb-4">{researcher.bio}</p>

                <div className="flex items-center justify-between text-xs text-[#475569] border-t border-[#f1f5f9] pt-3">
                  <span><strong className="text-[#0d1b35]">{researcher.publications}</strong> pub.</span>
                  <span><strong className="text-[#0d1b35]">{researcher.citations}</strong> cit.</span>
                  <span>h-index <strong className="text-[#0d1b35]">{researcher.hIndex}</strong></span>
                </div>

                <p className="text-xs text-[#94a3b8] mt-2 truncate">{researcher.institution}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6 sm:hidden">
            <Link href="/investigadores" className="text-sm text-[#2a5ba8] font-medium hover:underline">
              Ver todos os investigadores →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Recent Publications ──────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm font-semibold text-[#2a5ba8] uppercase tracking-wider mb-1">Publicações Recentes</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0d1b35]">Últimas Publicações</h2>
            </div>
            <Link href="/publicacoes" className="text-sm text-[#2a5ba8] font-medium hover:underline hidden sm:block">
              Ver todas →
            </Link>
          </div>

          <div className="space-y-4">
            {recentPublications.map((pub) => (
              <Link
                key={pub.id}
                href={`/publicacoes/${pub.id}`}
                className="block bg-[#f8fafc] rounded-xl border border-[#e2e8f0] p-5 card-hover group"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-[#ddeaf9] flex items-center justify-center text-[#1f4080] mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#0d1b35] group-hover:text-[#1f4080] transition-colors line-clamp-2 mb-1">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-[#475569] line-clamp-2 mb-3">{pub.abstract}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#94a3b8]">
                      <span className="text-[#475569] font-medium">{pub.authors.join(", ")}</span>
                      <span>·</span>
                      <span className="text-[#2a5ba8]">{pub.journal}</span>
                      <span>·</span>
                      <span>{pub.year}</span>
                      <span>·</span>
                      <span>{pub.citations} citações</span>
                    </div>
                  </div>
                  <div className="shrink-0 hidden sm:block">
                    <Badge variant="default">{pub.area}</Badge>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore Areas ────────────────────────────────────── */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-[#d97706] uppercase tracking-wider mb-1">Explorar</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d1b35] mb-3">Áreas Científicas</h2>
            <p className="text-[#475569] max-w-xl mx-auto text-sm">
              Navegue pela investigação cabo-verdiana por domínio científico e encontre especialistas e publicações em cada área.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {topAreas.map((area) => (
              <Link
                key={area.id}
                href={`/areas/${area.slug}`}
                className="bg-white rounded-2xl border border-[#e2e8f0] p-5 card-hover group text-center"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mx-auto mb-3"
                  style={{ backgroundColor: `${area.color}15` }}
                >
                  {area.icon}
                </div>
                <h3 className="font-semibold text-[#0d1b35] text-sm group-hover:text-[#1f4080] transition-colors mb-2">
                  {area.name}
                </h3>
                <div className="flex justify-center gap-3 text-xs text-[#94a3b8]">
                  <span>{area.researchers} inv.</span>
                  <span>·</span>
                  <span>{area.publications} pub.</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/areas"
              className="inline-flex items-center gap-2 text-sm text-[#2a5ba8] font-medium hover:underline"
            >
              Ver todas as áreas científicas →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-r from-[#0d9488] to-[#0a7c73]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            É investigador em Cabo Verde?
          </h2>
          <p className="text-[#ccfbf1] text-lg mb-8 max-w-xl mx-auto">
            Crie o seu perfil de investigador, associe as suas publicações e aumente a visibilidade do seu trabalho científico.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/auth?tab=register"
              className="inline-flex items-center gap-2 bg-white text-[#0d9488] font-bold px-6 py-3 rounded-xl hover:bg-[#f0fdfa] transition-colors shadow-lg"
            >
              Criar Perfil Gratuito
            </Link>
            <Link
              href="/sobre"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Saber Mais
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
