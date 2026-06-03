import React from "react";
import { motion } from "framer-motion";

export default function VersionBadge({ version }) {
  return (
    <div className="flex items-center gap-1.5">
      <motion.div
        className="w-1.5 h-1.5 rounded-full bg-green-400"
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <span className="text-xs font-mono text-[#8B8C8F]">
        {version || "Latest Stable"}
      </span>
    </div>
  );
}