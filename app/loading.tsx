"use client";

import { motion } from "framer-motion";
import { Plane } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#001529] text-white">
      <div className="w-64 relative h-12 flex items-center">
        {/* Dotted line */}
        <div className="absolute w-full border-t-2 border-dashed border-blue-400/50 top-1/2 transform -translate-y-1/2"></div>
        
        {/* Flying Plane */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 256, opacity: 1 }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute text-orange-500 z-10"
        >
          <Plane size={32} className="transform rotate-45" />
        </motion.div>
      </div>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-xl font-bold tracking-widest text-blue-100"
      >
        PREPARING FOR TAKEOFF...
      </motion.h2>
    </div>
  );
}
