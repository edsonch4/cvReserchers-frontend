import Link from "next/link";
import type { Metadata } from "next";
import { areas } from "@/lib/data";

export const metadata: Metadata = { title: "Áreas Científicas" };

export default function AreasPage() {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#0d1b35] to-[#1f4080] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Áreas Científicas</h1>
          <p className="text-[#a8c8f0] text-lg max-w-xl">
            Explore a investigação cabo-verdiana por domínio científico.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {areas.map((area) => (
            <Link
              key={area.id}
              href={`/areas/${area.slug}`}
              className="bg-white rounded-2xl border border-[#e2e8f0] p-6 card-hover group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                style={{ backgroundColor: `${area.color}18` }}
              >
                {area.icon}
              </div>
              <h2
                className="font-bold text-[#0d1b35] text-base group-hover:transition-colors mb-2 leading-snug"
                style={{ "--hover-color": area.color } as React.CSSProperties}
              >
                {area.name}
              </h2>
              <p className="text-sm text-[#475569] line-clamp-3 mb-4 leading-relaxed">
                {area.description}
              </p>
              <div className="flex items-center gap-4 text-sm pt-4 border-t border-[#f1f5f9]">
                <div>
                  <span className="font-bold text-[#0d1b35]">{area.researchers}</span>
                  <span className="text-[#94a3b8] ml-1">investigadores</span>
                </div>
                <div>
                  <span className="font-bold text-[#0d1b35]">{area.publications}</span>
                  <span className="text-[#94a3b8] ml-1">publicações</span>
                </div>
              </div>
              <div
                className="mt-4 flex items-center gap-1 text-sm font-semibold"
                style={{ color: area.color }}
              >
                Explorar
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
