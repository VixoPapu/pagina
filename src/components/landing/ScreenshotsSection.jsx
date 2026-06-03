import React from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/useLang";

// Import screenshots from assets folder
import screenshot1 from "@/assets/screenshots/screenshot1.png";
import screenshot2 from "@/assets/screenshots/screenshot2.png";
import screenshot3 from "@/assets/screenshots/screenshot3.png";

const imgUrls = [screenshot1, screenshot2, screenshot3];

const ease = [0.22, 1, 0.36, 1];

export default function ScreenshotsSection() {
  const { t } = useLang();

  return (
    <section id="screenshots" className="py-24 sm:py-32 px-5 sm:px-8 bg-[#16171B]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="mb-16"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D67CB] mb-3">
            {t.screenshots.label}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            {t.screenshots.heading}
          </h2>
        </motion.div>

        {/* Screenshots Grid - Staggered Layout */}
        <div className="space-y-10">
          {/* Row 1 - Left aligned */}
          <motion.div
            initial={{ opacity: 0, y: 20, x: -20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="max-w-4xl"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#1C1D24] shadow-2xl shadow-black/50 hover:shadow-[#7D67CB]/20 transition-all duration-300">
              <div style={{ aspectRatio: "16/9" }} className="relative overflow-hidden bg-[#13141A]">
                <img 
                  src={imgUrls[0]} 
                  alt="Screenshot 1" 
                  className="w-full h-full object-contain block hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Row 2 - Right aligned */}
          <motion.div
            initial={{ opacity: 0, y: 20, x: 20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="max-w-4xl ml-auto"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#1C1D24] shadow-2xl shadow-black/50 hover:shadow-[#7D67CB]/20 transition-all duration-300">
              <div style={{ aspectRatio: "16/9" }} className="relative overflow-hidden bg-[#13141A]">
                <img 
                  src={imgUrls[1]} 
                  alt="Screenshot 2" 
                  className="w-full h-full object-contain block hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Row 3 - Left aligned */}
          <motion.div
            initial={{ opacity: 0, y: 20, x: -20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
            className="max-w-4xl"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#1C1D24] shadow-2xl shadow-black/50 hover:shadow-[#7D67CB]/20 transition-all duration-300">
              <div style={{ aspectRatio: "16/9" }} className="relative overflow-hidden bg-[#13141A]">
                <img 
                  src={imgUrls[2]} 
                  alt="Screenshot 3" 
                  className="w-full h-full object-contain block hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}