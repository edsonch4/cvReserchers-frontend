import type { Metadata } from "next";
import Link from "next/link";
import { stats } from "@/lib/data";

export const metadata: Metadata = { title: "Sobre o Portal" };

export default function SobrePage() {
  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Sobre o Portal de Investigadores
          </h1>
          <p className="text-[#a8c8f0] text-lg max-w-2xl mx-auto leading-relaxed">
            O portal nacional que reúne a ciência de Cabo Verde num único ecossistema digital, promovendo a colaboração e a visibilidade da investigação nacional.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Mission */}
        <section id="missao">
          <h2 className="text-2xl font-bold text-[#0d1b35] mb-4">Missão e Objetivos</h2>
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 sm:p-8">
            <p className="text-[#475569] leading-relaxed mb-6">
              O Portal de Investigadores de Cabo Verde nasceu da necessidade de centralizar e dar visibilidade à produção científica nacional. Em Cabo Verde, a investigação tem crescido de forma sustentada, mas estava dispersa por várias plataformas internacionais e locais, dificultando a descoberta e a colaboração.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  icon: "🔍",
                  title: "Descoberta",
                  desc: "Facilitar o acesso à investigação científica de Cabo Verde por parte de investigadores, estudantes e decisores.",
                },
                {
                  icon: "🤝",
                  title: "Colaboração",
                  desc: "Promover redes de colaboração entre investigadores nacionais e internacionais.",
                },
                {
                  icon: "📊",
                  title: "Credibilidade",
                  desc: "Fornecer métricas e indicadores de impacto científico de referência.",
                },
              ].map((item) => (
                <div key={item.title} className="text-center p-4 bg-[#f8fafc] rounded-xl">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-[#0d1b35] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section>
          <h2 className="text-2xl font-bold text-[#0d1b35] mb-4">O Portal em Números</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: "Investigadores", value: stats.researchers, icon: "👤" },
              { label: "Publicações", value: stats.publications.toLocaleString(), icon: "📄" },
              { label: "Instituições", value: stats.institutions, icon: "🏛️" },
              { label: "Revistas Científicas", value: stats.journals, icon: "📚" },
              { label: "Áreas Científicas", value: stats.areas, icon: "🔬" },
              { label: "Países Parceiros", value: stats.countries, icon: "🌍" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 text-center">
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="text-2xl font-extrabold text-[#1f4080]">{s.value}</div>
                <div className="text-xs text-[#94a3b8] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section id="equipa">
          <h2 className="text-2xl font-bold text-[#0d1b35] mb-4">Equipa e Parceiros</h2>
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 sm:p-8">
            <p className="text-[#475569] leading-relaxed mb-6">
              O portal é desenvolvido e mantido pelo <strong>NOSI — Núcleo Operacional da Sociedade de Informação</strong>, em parceria com o <strong>Ministério do Ensino Superior, Ciência e Inovação</strong> de Cabo Verde.
            </p>
            <div className="flex flex-wrap gap-3">
              {["NOSI", "MESCI-CV", "UniCV", "Uni-Mindelo", "INIDA", "INDP"].map((partner) => (
                <span key={partner} className="bg-[#f1f5f9] text-[#475569] text-sm font-medium px-4 py-2 rounded-full border border-[#e2e8f0]">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* API */}
        <section id="api">
          <h2 className="text-2xl font-bold text-[#0d1b35] mb-4">API Pública</h2>
          <div className="bg-gradient-to-r from-[#0d1b35] to-[#1f4080] rounded-2xl p-6 sm:p-8 text-white">
            <h3 className="text-lg font-semibold mb-2">Aceda aos dados programaticamente</h3>
            <p className="text-[#a8c8f0] leading-relaxed mb-5">
              Oferecemos uma API REST pública para acesso a dados de investigadores, publicações e instituições. Ideal para aplicações de terceiros e estudos bibliométricos.
            </p>
            <div className="bg-white/10 rounded-xl p-4 font-mono text-sm text-[#a8c8f0] mb-5">
              GET /api/v1/researchers<br />
              GET /api/v1/publications?area=engenharia<br />
              GET /api/v1/institutions
            </div>
            <button className="bg-[#f59e0b] text-[#0d1b35] font-bold px-5 py-2.5 rounded-xl hover:bg-[#fbbf24] transition-colors text-sm">
              Ver Documentação da API
            </button>
          </div>
        </section>

        {/* Contact */}
        <section id="contacto">
          <h2 className="text-2xl font-bold text-[#0d1b35] mb-4">Contacto</h2>
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[#0d1b35] mb-3">Suporte Técnico</h3>
                <div className="space-y-2 text-sm text-[#475569]">
                  <p className="flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2a5ba8" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    suporte@investigadores.cv
                  </p>
                  <p className="flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2a5ba8" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.26 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l1.02-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    +238 261 00 00
                  </p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-[#0d1b35] mb-3">Formulário de Contacto</h3>
                <div className="space-y-3">
                  <input type="text" placeholder="O seu nome" className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-sm text-[#0d1b35] focus:outline-none focus:border-[#2a5ba8]" />
                  <input type="email" placeholder="O seu email" className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-sm text-[#0d1b35] focus:outline-none focus:border-[#2a5ba8]" />
                  <textarea rows={3} placeholder="A sua mensagem..." className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-sm text-[#0d1b35] focus:outline-none focus:border-[#2a5ba8] resize-none" />
                  <button className="w-full bg-[#1f4080] text-white text-sm font-medium py-2.5 rounded-lg hover:bg-[#14284f] transition-colors">
                    Enviar Mensagem
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
