import React from "react";
import { Github, ExternalLink } from "lucide-react";
import { useLang } from "@/lib/useLang";

export default function Footer() {
  const { t } = useLang();

  const links = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.screenshots, href: "#screenshots" },
    { label: t.nav.releases, href: "#releases" },
  ];

  return (
    <footer className="py-10 px-5 sm:px-8 bg-[#13141A] border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2.5">
          <img
            src="https://media.base44.com/images/public/user_6a1402b5b34a97583a89038c/ce62df4e6_app_icon.ico"
            alt="Papu Client"
            className="w-6 h-6 opacity-80"
          />
          <span className="text-[13px] font-semibold text-white font-heading">Papu Client</span>
          <span className="text-[11px] text-[#8B8C8F] ml-1">© {new Date().getFullYear()}</span>
        </div>

        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-3 py-1.5 text-[12px] text-[#8B8C8F] hover:text-white rounded-lg hover:bg-white/[0.05] transition-all duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://github.com/VixoPapu/papu-client-download"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[12px] text-[#8B8C8F] hover:text-white transition-colors"
        >
          <Github className="w-3.5 h-3.5" strokeWidth={1.75} />
          {t.footer.source}
          <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  );
}