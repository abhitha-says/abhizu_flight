// components/PageTransition.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane } from "lucide-react";

const loadingTexts = [
  "Searching best prices...",
  "Checking seat availability...",
  "Finalizing your journey...",
  "Preparing for takeoff..."
];

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    // Start text cycling immediately
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 800);

    // Simulate loading duration
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500); // 3.5s total animation

    return () => {
      clearInterval(textInterval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/80 backdrop-blur-md overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ y: "-100%", opacity: 0, transition: { type: "spring", stiffness: 100, damping: 20, duration: 0.8 } }}
        >
          {/* Background Pulse */}
          <div className="absolute inset-0 bg-blue-50/50 animate-pulse pointer-events-none"></div>

          <div className="relative w-full max-w-lg mx-auto flex flex-col items-center justify-center h-64">
            
            {/* SVG Flight Path Container */}
            <div className="w-full h-40 relative">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 400 120">
                  {/* Flight Path Definition */}
                  <defs>
                      <path id="flightPath" d="M 20,100 C 100,100 120,40 200,40 C 280,40 300,100 380,100" />
                  </defs>

                  {/* Dashed background Line */}
                  <path 
                    d="M 20,100 C 100,100 120,40 200,40 C 280,40 300,100 380,100" 
                    fill="none" 
                    stroke="#E2E8F0" 
                    strokeWidth="2" 
                    strokeDasharray="8 8" 
                  />

                  {/* Animated Drawing Line (Orange) */}
                  <motion.path
                    d="M 20,100 C 100,100 120,40 200,40 C 280,40 300,100 380,100"
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                  />

                   {/* Plane Icon moving along path */}
                   {/* Framer motion doesn't support motion path directly ideally across browsers perfectly without SVG motion path specific props or newer CSS offset-path */}
                   {/* We simulate movement using a transform or custom hook, but specific SVG motion path support is tricky. Let's use CSS motion path if available, or just a simple X translation for reliability */}
                   <motion.g
                      initial={{ offsetDistance: "0%" }}
                      animate={{ offsetDistance: "100%" }}
                      transition={{ duration: 3, ease: "easeInOut" }}
                      style={{ 
                          offsetPath: "path('M 20,100 C 100,100 120,40 200,40 C 280,40 300,100 380,100')", 
                          offsetRotate: "auto" 
                      }}
                   >
                     {/* Rotate -45deg because default Lucide plane points NE somewhat */}
                      <g transform="translate(-16, -16) rotate(45)"> 
                        <Plane size={32} className="text-[#F97316] fill-orange-500 drop-shadow-lg" />
                      </g>
                   </motion.g>
                </svg>
            </div>
            
            {/* Cycling Text */}
            <div className="h-12 mt-8 flex justify-center items-center w-full">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={loadingTexts[textIndex]}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-[#0F172A] font-medium text-lg tracking-wide bg-clip-text"
                    >
                        {loadingTexts[textIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
      
      {!isLoading && (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
              {children}
          </motion.div>
      )}
    </AnimatePresence>
  );
}
