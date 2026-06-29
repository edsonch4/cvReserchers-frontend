import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const t = await getTranslations("footer");
  const tc = await getTranslations("common");

  const footerLinks = {
    portal: {
      label: t("sections.portal"),
      links: [
        { href: "/sobre", label: t("links.about") },
        { href: "/sobre#missao", label: t("links.mission") },
        { href: "/sobre#equipa", label: t("links.team") },
        { href: "/sobre#contacto", label: t("links.contact") },
      ],
    },
    discover: {
      label: t("sections.discover"),
      links: [
        { href: "/investigadores", label: t("links.researchers") },
        { href: "/publicacoes", label: t("links.publications") },
        { href: "/revistas", label: t("links.journals") },
        { href: "/areas", label: t("links.areas") },
        { href: "/instituicoes", label: t("links.institutions") },
      ],
    },
    services: {
      label: t("sections.services"),
      links: [
        { href: "/pesquisa", label: t("links.advancedSearch") },
        { href: "/auth?tab=register", label: t("links.createProfile") },
        { href: "/auth?tab=register#submit", label: t("links.submitPublication") },
        { href: "/sobre#api", label: t("links.publicApi") },
      ],
    },
  };

  return (
    <footer className="bg-[#0d1b35] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/logo.svg"
                alt="Portal de Investigadores de Cabo Verde"
                width={200}
                height={38}
                className="h-9 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
              {t("tagline")}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#64748b]">{t("supportedBy")}</span>
              <span className="text-xs font-semibold text-[#6b9fdf]">NOSI · MCT-CV</span>
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.label}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {section.label}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#94a3b8] hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1a3a6b] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748b] text-sm">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-4 text-sm text-[#64748b]">
            <Link href="/sobre#privacidade" className="hover:text-white transition-colors">
              {t("privacy")}
            </Link>
            <Link href="/sobre#termos" className="hover:text-white transition-colors">
              {t("terms")}
            </Link>
            <Link href="/sobre#acessibilidade" className="hover:text-white transition-colors">
              {t("accessibility")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
