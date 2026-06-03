import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Zap, Box, Layers, Gem, MessageSquare, User,
  Swords, Cpu, Blocks, ChevronRight
} from "lucide-react";
import { useLang } from "@/lib/useLang";

const icons = [Zap, Box, Layers, Gem, MessageSquare, User, Swords, Cpu, Blocks];

// First 3 are "spotlight" cards (large), rest are compact
const SPOTLIGHT = 3;

const ease = [0.22, 1, 0.36, 1];

export default function FeaturesSection() {
  const { t } = useLang();
  const items = t.features.items;
  const [hovered, setHovered] = useState(null);

  const spotlights = items.slice(0, SPOTLIGHT);
  const rest = items.slice(SPOTLIGHT);

  return (
    <section id="features" className="py-24 sm:py-32 px-5 sm:px-8 bg-[#13141A]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="mb-16"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D67CB] mb-3">
            {t.features.label}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight max-w-xl">
            {t.features.heading.split("\n").map((line, i) => (
              <span key={i}>{line}{i === 0 && <br className="hidden sm:block" />}</span>
            ))}
          </h2>
        </motion.div>

        {/* Spotlight row — 3 large cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {spotlights.map((f, i) => {
            const Icon = icons[i];
            const isHov = hovered === i;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease }}
                whileHover={{ y: -3, transition: { duration: 0.3, ease } }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative rounded-2xl border border-white/[0.07] bg-[#16171B] overflow-hidden p-7 cursor-default group"
                style={{
                  borderColor: isHov ? "rgba(125,103,203,0.28)" : "rgba(255,255,255,0.07)",
                  transition: "border-color 0.35s ease",
                }}
              >
                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{ opacity: isHov ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ background: "radial-gradient(ellipse at 20% 20%, rgba(125,103,203,0.10) 0%, transparent 65%)" }}
                />

                {/* Top row */}
                <div className="flex items-start justify-between mb-8">
                  <motion.div
                    className="w-11 h-11 rounded-xl bg-[#7D67CB]/[0.10] border border-[#7D67CB]/[0.18] flex items-center justify-center"
                    animate={{ scale: isHov ? 1.08 : 1, backgroundColor: isHov ? "rgba(125,103,203,0.18)" : "rgba(125,103,203,0.10)" }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <Icon className="w-5 h-5 text-[#7D67CB]" strokeWidth={1.5} />
                  </motion.div>
                  <motion.div
                    animate={{ x: isHov ? 3 : 0, opacity: isHov ? 1 : 0.4 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <ChevronRight className="w-4 h-4 text-[#7D67CB]" strokeWidth={1.75} />
                  </motion.div>
                </div>

                <h3 className="text-[15px] font-semibold text-white mb-2.5 font-heading tracking-tight">
                  {f.title}
                </h3>
                <p className="text-[13px] text-[#8B8C8F] leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Compact grid — remaining 6 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden border border-white/[0.06]">
          {rest.map((f, i) => {
            const Icon = icons[SPOTLIGHT + i] || Box;
            const idx = SPOTLIGHT + i;
            const isHov = hovered === idx;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06, ease }}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className="relative group bg-[#13141A] p-6 cursor-default overflow-hidden"
                style={{
                  backgroundColor: isHov ? "#17181F" : "#13141A",
                  transition: "background-color 0.3s ease",
                }}
              >
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{ opacity: isHov ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                  style={{ background: "radial-gradient(ellipse at 0% 0%, rgba(125,103,203,0.08) 0%, transparent 60%)" }}
                />
                <div className="relative z-10 flex items-start gap-4">
                  <motion.div
                    className="w-9 h-9 rounded-xl bg-[#7D67CB]/[0.10] border border-[#7D67CB]/[0.14] flex items-center justify-center shrink-0 mt-0.5"
                    animate={{ scale: isHov ? 1.1 : 1 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <Icon className="w-4 h-4 text-[#7D67CB]" strokeWidth={1.6} />
                  </motion.div>
                  <div>
                    <h3 className="text-[13px] font-semibold text-white mb-1.5 font-heading leading-snug tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-[12px] text-[#8B8C8F] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}