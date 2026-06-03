import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Tag, Clock, Download, ArrowUpRight, MonitorDown } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { enUS } from "date-fns/locale";
import { useLang } from "@/lib/useLang";

const API = "https://api.github.com/repos/VixoPapu/papu-client-download/releases?per_page=6";

export default function ReleasesSection() {
  const { t, lang } = useLang();
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const dateLocale = lang === "es" ? es : enUS;

  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(d => { if (Array.isArray(d)) setReleases(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const exeAsset = (r) =>
    r.assets?.find(a => a.name.endsWith(".exe") && !a.name.endsWith(".blockmap"));

  const totalDownloads = (r) =>
    r.assets?.reduce((s, a) => s + (a.download_count || 0), 0) || 0;

  return (
    <section id="releases" className="py-24 sm:py-32 px-5 sm:px-8 bg-[#13141A]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D67CB] mb-3">
            {t.releases.label}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              {t.releases.heading}
            </h2>
            <a
              href="https://github.com/VixoPapu/papu-client-download/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[13px] text-[#8B8C8F] hover:text-white transition-colors"
            >
              {t.releases.viewAll} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Table */}
        <div className="rounded-2xl border border-white/[0.06] overflow-hidden">
          {/* Head */}
          <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_150px_130px_80px] gap-x-4 px-6 py-3 bg-[#1A1B22] border-b border-white/[0.05]">
            <span className="text-[11px] text-[#8B8C8F] font-mono uppercase tracking-[0.15em]">{t.releases.version}</span>
            <span className="text-[11px] text-[#8B8C8F] font-mono uppercase tracking-[0.15em] hidden md:block">{t.releases.date}</span>
            <span className="text-[11px] text-[#8B8C8F] font-mono uppercase tracking-[0.15em] hidden md:block">{t.releases.downloads}</span>
            <span className="text-[11px] text-[#8B8C8F] font-mono uppercase tracking-[0.15em] text-right">{t.releases.link}</span>
          </div>

          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-[58px] bg-[#13141A] border-b border-white/[0.04] last:border-0 animate-pulse" />
              ))
            : releases.map((r, i) => {
                const exe = exeAsset(r);
                return (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className="group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_150px_130px_80px] gap-x-4 items-center px-6 py-4 bg-[#13141A] hover:bg-[#17181F] transition-colors duration-200 border-b border-white/[0.04] last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#7D67CB]/[0.10] border border-[#7D67CB]/[0.12] flex items-center justify-center shrink-0">
                        <Tag className="w-3.5 h-3.5 text-[#7D67CB]" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[13px] font-semibold text-white font-mono">{r.tag_name}</span>
                          {i === 0 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#7D67CB]/15 text-[#7D67CB] font-medium font-mono">
                              Latest
                            </span>
                          )}
                        </div>
                        {r.name && r.name !== r.tag_name && (
                          <span className="text-[11px] text-[#8B8C8F] truncate block">{r.name}</span>
                        )}
                      </div>
                    </div>

                    <div className="hidden md:flex items-center gap-1.5 text-[12px] text-[#8B8C8F]">
                      <Clock className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                      {formatDistanceToNow(new Date(r.published_at), { addSuffix: true, locale: dateLocale })}
                    </div>

                    <div className="hidden md:flex items-center gap-1.5 text-[12px] text-[#8B8C8F]">
                      <Download className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                      {totalDownloads(r).toLocaleString()}
                    </div>

                    <div className="flex justify-end">
                      {exe ? (
                        <a
                          href={exe.browser_download_url}
                          className="flex items-center gap-1.5 text-[12px] text-[#7D67CB] hover:text-white transition-colors font-medium"
                        >
                          <MonitorDown className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span className="hidden sm:inline">.exe</span>
                        </a>
                      ) : (
                        <a
                          href={r.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[12px] text-[#8B8C8F] hover:text-white transition-colors"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
        </div>
      </div>
    </section>
  );
}