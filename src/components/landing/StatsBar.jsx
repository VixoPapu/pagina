import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Layers, Package, Swords, MonitorSmartphone } from "lucide-react";
import { useLang } from "@/lib/useLang";

const RELEASES_API = "https://api.github.com/repos/VixoPapu/papu-client-download/releases?per_page=100";

export default function StatsBar() {
  const { t } = useLang();
  const [downloadCount, setDownloadCount] = useState("...");

  useEffect(() => {
    fetch(RELEASES_API)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) {
          setDownloadCount("N/A");
          return;
        }

        const total = data.reduce((releaseSum, release) => {
          const exeDownloads = (release.assets || [])
            .filter((asset) => asset.name.endsWith('.exe'))
            .reduce((assetSum, asset) => assetSum + (asset.download_count || 0), 0);
          return releaseSum + exeDownloads;
        }, 0);

        setDownloadCount(total.toLocaleString());
      })
      .catch(() => setDownloadCount("N/A"));
  }, []);

  const stats = [
    { icon: Layers, label: t.stats.versions, value: "6+" },
    { icon: Package, label: t.stats.mods, value: "100.000+" },
    { icon: Swords, label: t.stats.pvp, value: downloadCount },
    { icon: MonitorSmartphone, label: t.stats.platform, value: "Windows" },
  ];

  return (
    <section className="relative py-10 px-5 sm:px-8 bg-[#16171B]">
      {/* Thin separator line */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/[0.05]" />
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/[0.05] border border-white/[0.06] rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center bg-[#16171B] hover:bg-[#1A1B22] transition-colors duration-200 px-7 py-6 gap-3"
            >
              <s.icon className="w-4 h-4 text-[#7D67CB]" strokeWidth={1.75} />
              <div>
                <p className="text-2xl font-bold font-heading text-white tracking-tight leading-none mb-1">{s.value}</p>
                <p className="text-[11px] text-[#8B8C8F] leading-snug">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}