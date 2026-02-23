"use client";

import { motion } from "framer-motion";
import { Cloud } from "lucide-react";

export default function CloudParallax() {
  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[10%] text-white/20"
      >
        <Cloud size={120} />
      </motion.div>
      <motion.div
        animate={{ x: [0, -70, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-[15%] text-white/10"
      >
        <Cloud size={180} />
      </motion.div>
      <motion.div
        animate={{ x: [0, 100, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[30%] text-white/15"
      >
        <Cloud size={150} />
      </motion.div>
    </div>
  );
}
