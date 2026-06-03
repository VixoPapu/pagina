import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Menu, X } from "lucide-react";
import { useLang } from "@/lib/useLang";

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.screenshots, href: "#screenshots" },
    { label: t.nav.releases, href: "#releases" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#16171B]/90 backdrop-blur-xl border-b border-white/[0.06]" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src="https://media.base44.com/images/public/user_6a1402b5b34a97583a89038c/ce62df4e6_app_icon.ico"
            alt="Papu Client"
            className="w-7 h-7"
          />
          <span className="text-[15px] font-bold tracking-tight text-white font-heading">Papu Client</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNav(l.href)}
              className="px-4 py-2 text-[13px] text-[#8B8C8F] hover:text-white rounded-lg hover:bg-white/[0.05] transition-all duration-200"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/VixoPapu/papu-client-download"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-[13px] text-[#8B8C8F] hover:text-white rounded-lg hover:bg-white/[0.05] transition-all duration-200"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-[#8B8C8F] hover:text-white transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="md:hidden overflow-hidden bg-[#16171B]/95 backdrop-blur-xl border-b border-white/[0.06]"
      >
        <div className="px-5 py-3 flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNav(l.href)}
              className="px-3 py-2.5 text-sm text-left text-[#8B8C8F] hover:text-white rounded-lg hover:bg-white/[0.05] transition-all duration-200"
            >
              {l.label}
            </button>
          ))}
          <a
            href="https://github.com/VixoPapu/papu-client-download"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2.5 text-sm text-[#8B8C8F] hover:text-white rounded-lg hover:bg-white/[0.05] transition-all duration-200"
          >
            <Github className="w-3.5 h-3.5" /> GitHub
          </a>
        </div>
      </motion.div>
    </motion.header>
  );
}