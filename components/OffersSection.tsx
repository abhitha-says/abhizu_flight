// components/OffersSection.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, ArrowRight, Lock, Loader2, Upload, X, ShieldCheck } from "lucide-react";

interface Offer {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  image: string;
  code: string;
  gateType: "firstBooking" | "studentId" | "bizClass" | "upiOnly" | "free";
}

const offers: Offer[] = [
  {
    id: 1,
    title: "20% OFF",
    subtitle: "First Booking",
    description: "Get a huge discount on your very first flight with Abhizu.",
    accentColor: "from-orange-400 to-orange-600",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop",
    code: "FIRST20",
    gateType: "firstBooking",
  },
  {
    id: 2,
    title: "₹1000 OFF",
    subtitle: "Student Special",
    description: "Exclusive savings for students traveling for education.",
    accentColor: "from-indigo-500 to-indigo-700",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop",
    code: "STUDENT1000",
    gateType: "studentId",
  },
  {
    id: 3,
    title: "Free Meal",
    subtitle: "Business Class",
    description: "Enjoy a complimentary gourmet meal on your business trip.",
    accentColor: "from-sky-400 to-sky-600",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000&auto=format&fit=crop",
    code: "BIZMEAL",
    gateType: "bizClass",
  },
  {
    id: 4,
    title: "15% Cashback",
    subtitle: "UPI Payments",
    description: "Pay via UPI and get instant cashback to your wallet.",
    accentColor: "from-emerald-500 to-emerald-700",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop",
    code: "UPI15",
    gateType: "upiOnly",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};
const cardVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function OffersSection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [hasPreviousBooking, setHasPreviousBooking] = useState(false);

  // Student ID Modal state
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [studentFile, setStudentFile] = useState<File | null>(null);
  const [verifyState, setVerifyState] = useState<"idle" | "verifying" | "done">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setHasPreviousBooking(localStorage.getItem("hasPreviousBooking") === "true");
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    localStorage.setItem("activeCoupon", code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCardClick = (offer: Offer) => {
    if (offer.gateType === "firstBooking") {
      if (hasPreviousBooking) return; // blocked — button is disabled
      handleCopyCode(offer.code);
    } else if (offer.gateType === "studentId") {
      setShowStudentModal(true);
      setStudentFile(null);
      setVerifyState("idle");
    } else {
      handleCopyCode(offer.code);
    }
  };

  const handleStudentVerify = () => {
    if (!studentFile) return;
    setVerifyState("verifying");
    setTimeout(() => {
      setVerifyState("done");
      handleCopyCode("STUDENT1000");
    }, 2000);
  };

  const isDisabled = (offer: Offer) =>
    offer.gateType === "firstBooking" && hasPreviousBooking;

  const getButtonLabel = (offer: Offer) => {
    if (offer.gateType === "firstBooking" && hasPreviousBooking)
      return "Only for first-time travelers";
    if (copiedCode === offer.code) return null; // show "Copied" variant
    return `Copy Code: ${offer.code}`;
  };

  return (
    <section className="container mx-auto py-16 px-6 overflow-hidden">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Exclusive Offers</h2>
        <p className="text-gray-500 text-lg">Unlock special savings for your next journey.</p>
      </div>

      <motion.div
        className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide -mx-6 px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {offers.map((offer) => {
          const disabled = isDisabled(offer);
          return (
            <motion.div
              key={offer.id}
              variants={cardVariants}
              className="flex-shrink-0 w-[320px] snap-start relative group rounded-[24px] bg-white overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-300"
              whileHover={disabled ? {} : { scale: 1.05 }}
            >
              {/* Locked Overlay for disabled offers */}
              {disabled && (
                <div className="absolute inset-0 z-30 bg-black/50 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 rounded-[24px]">
                  <Lock size={32} className="text-white" />
                  <p className="text-white font-bold text-sm text-center px-6">Only for first-time travelers</p>
                </div>
              )}

              {/* Gate badges */}
              <div className="absolute top-4 right-4 z-20">
                {offer.gateType === "bizClass" && (
                  <span className="bg-sky-600/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck size={10} /> Biz Class Only
                  </span>
                )}
                {offer.gateType === "upiOnly" && (
                  <span className="bg-emerald-600/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck size={10} /> UPI Only
                  </span>
                )}
                {offer.gateType === "studentId" && (
                  <span className="bg-indigo-600/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck size={10} /> ID Required
                  </span>
                )}
              </div>

              {/* Image */}
              <div className="h-48 w-full relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${offer.image})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${offer.accentColor} shadow-lg`}>
                  {offer.subtitle}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <h3 className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${offer.accentColor} mb-2`}>
                  {offer.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{offer.description}</p>

                {/* Hover Reveal Button */}
                <div className="h-10 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-between text-gray-400 group-hover:-translate-y-full transition-transform duration-300">
                    <span className="text-xs font-medium tracking-wider uppercase">T&C Apply</span>
                    <ArrowRight size={16} />
                  </div>

                  <button
                    disabled={disabled}
                    className={`absolute inset-0 w-full rounded-lg text-white font-bold text-sm flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${
                      disabled
                        ? "bg-gray-400 cursor-not-allowed"
                        : `bg-gradient-to-r ${offer.accentColor}`
                    }`}
                    onClick={() => handleCardClick(offer)}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {disabled ? (
                        <motion.span key="locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                          <Lock size={14} /> Not Available
                        </motion.span>
                      ) : copiedCode === offer.code ? (
                        <motion.span key="copied" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="flex items-center gap-2">
                          <Check size={16} /> Copied! Applied at checkout
                        </motion.span>
                      ) : (
                        <motion.span key="copy" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="flex items-center gap-2">
                          {offer.gateType === "studentId" ? <Upload size={15} /> : <Copy size={15} />}
                          {offer.gateType === "studentId" ? "Verify & Get Code" : `Copy Code: ${offer.code}`}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Student ID Verification Modal */}
      <AnimatePresence>
        {showStudentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 relative"
            >
              <button onClick={() => setShowStudentModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload size={24} className="text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Student ID Verification</h3>
                <p className="text-sm text-gray-500 mt-1">Upload your Student ID Card to unlock ₹1000 off.</p>
              </div>

              {verifyState === "done" ? (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Check size={32} className="text-green-600" />
                  </div>
                  <p className="font-bold text-green-700">Verified! Code copied to clipboard.</p>
                  <p className="text-sm text-gray-500">STUDENT1000 has been saved and will be applied at checkout.</p>
                  <button onClick={() => setShowStudentModal(false)} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                    Done
                  </button>
                </motion.div>
              ) : (
                <>
                  <div
                    className="border-2 border-dashed border-indigo-200 rounded-2xl p-6 text-center cursor-pointer hover:border-indigo-400 transition mb-5"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {studentFile ? (
                      <p className="text-indigo-700 font-semibold text-sm truncate">{studentFile.name}</p>
                    ) : (
                      <>
                        <Upload className="mx-auto mb-2 text-indigo-300" size={28} />
                        <p className="text-sm text-gray-400">Click to upload your Student ID</p>
                        <p className="text-xs text-gray-300 mt-1">JPG, PNG, WEBP accepted</p>
                      </>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setStudentFile(e.target.files?.[0] || null)}
                    />
                  </div>

                  <button
                    onClick={handleStudentVerify}
                    disabled={!studentFile || verifyState === "verifying"}
                    className="w-full bg-gradient-to-r from-indigo-500 to-indigo-700 text-white py-3 rounded-xl font-bold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {verifyState === "verifying" ? (
                      <><Loader2 size={18} className="animate-spin" /> Verifying...</>
                    ) : (
                      "Verify & Unlock Code"
                    )}
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
