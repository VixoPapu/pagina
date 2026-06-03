import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Loader2, CheckCircle2, ArrowUpRight, MonitorDown } from "lucide-react";
import VersionBadge from "./VersionBadge";
import { useLang } from "@/lib/useLang";

const GITHUB_API = "https://api.github.com/repos/VixoPapu/papu-client-download/releases/latest";
const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease },
});

export default function HeroSection() {
  const { t } = useLang();
  const [releaseData, setReleaseData] = useState(null);
  const [downloadState, setDownloadState] = useState("idle");

  useEffect(() => {
    fetch(GITHUB_API).then(r => r.json()).then(d => setReleaseData(d)).catch(() => {});
  }, []);

  const getExeAsset = () =>
    releaseData?.assets?.find(a => a.name.endsWith(".exe") && !a.name.endsWith(".blockmap"));

  const handleDownload = async () => {
    setDownloadState("fetching");
    await new Promise(r => setTimeout(r, 650));
    const asset = getExeAsset();
    if (asset) {
      window.open(asset.browser_download_url, "_blank");
      setDownloadState("done");
    } else {
      window.open("https://github.com/VixoPapu/papu-client-download/releases/latest", "_blank");
      setDownloadState("idle");
      return;
    }
    setTimeout(() => setDownloadState("idle"), 3000);
  };

  const isDone = downloadState === "done";
  const isLoading = downloadState === "fetching";

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 pt-16 pb-0 overflow-hidden bg-[#16171B]">
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`, backgroundSize: "32px 32px" }}
      />
      <div
        className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(125,103,203,0.12) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center w-full">
        <motion.div {...fadeUp(0)} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1D23] border border-white/[0.08] text-xs font-mono text-[#8B8C8F]">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#7D67CB] inline-block"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {releaseData?.tag_name || "v0.3.9"} — {t.hero.available}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.05, ease }}
          className="flex justify-center mb-7"
        >
          <motion.img
            src="https://media.base44.com/images/public/user_6a1402b5b34a97583a89038c/ce62df4e6_app_icon.ico"
            alt="Papu Client"
            className="w-[72px] h-[72px] md:w-[88px] md:h-[88px]"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-[52px] sm:text-[72px] md:text-[88px] font-bold font-heading tracking-[-0.03em] leading-[1.02] text-white mb-5"
        >
          {t.hero.headline}
        </motion.h1>

        <motion.p
          {...fadeUp(0.17)}
          className="text-base sm:text-lg text-[#8B8C8F] max-w-xl mx-auto leading-relaxed mb-10"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div {...fadeUp(0.22)} className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <motion.button
            onClick={handleDownload}
            disabled={isLoading || isDone}
            whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(125,103,203,0.35)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease }}
            className="group flex items-center gap-2.5 h-11 px-7 rounded-lg bg-[#7D67CB] hover:bg-[#6d58bb] text-white text-sm font-semibold font-heading disabled:opacity-60 shadow-lg shadow-[#7D67CB]/20"
            style={{ transition: "background-color 0.2s ease" }}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : isDone ? <CheckCircle2 className="w-4 h-4" /> : <MonitorDown className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />}
            {isLoading ? t.hero.downloading : isDone ? t.hero.downloaded : t.hero.download}
          </motion.button>
          <motion.a
            href="https://github.com/VixoPapu/papu-client-download/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, borderColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease }}
            className="group flex items-center gap-2 h-11 px-5 rounded-lg border border-white/[0.08] bg-[#1C1D23] hover:bg-[#22232B] text-sm text-[#8B8C8F] hover:text-white"
            style={{ transition: "background-color 0.2s ease, color 0.2s ease" }}
          >
            {t.hero.viewReleases}
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>

        <motion.div {...fadeUp(0.28)} className="flex items-center justify-center gap-4 mt-5">
          <VersionBadge version={releaseData?.tag_name} />
          <span className="w-px h-3 bg-white/10" />
          <span className="text-xs text-[#8B8C8F]">{t.hero.windows}</span>
          <span className="w-px h-3 bg-white/10" />
          <span className="text-xs text-[#8B8C8F]">{t.hero.free}</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease }}
        className="relative z-10 w-full max-w-5xl mx-auto mt-16 px-4 sm:px-0"
      >
        <div className="relative rounded-t-xl overflow-hidden border border-white/[0.07] border-b-0 shadow-2xl shadow-black/60">
          <div className="flex items-center gap-1.5 px-4 h-8 bg-[#1C1D23] border-b border-white/[0.06]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            <span className="text-[10px] text-[#8B8C8F] ml-2 font-mono tracking-wide">Papu Client — Versiones</span>
          </div>
          <img
            src="https://media.base44.com/images/public/6a1f05c226865468a981fe0a/8b9521c77_image.png"
            alt="Papu Client Versions"
            className="w-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
            style={{ background: "linear-gradient(to top, #16171B 10%, transparent 100%)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}