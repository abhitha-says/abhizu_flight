"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ArrowLeft, Armchair, Users, Luggage, Plane, Tag, CheckCircle2, XCircle, X } from "lucide-react";
import SeatMap from "@/components/SeatMap";
import AirportCrowdPredictor from "@/components/AirportCrowdPredictor";

const DEMO_FLIGHTS = [
  {
    _id: "demo-1",
    flightNumber: "AI-202",
    source: "New York",
    destination: "London",
    departureTime: new Date(new Date().setHours(10, 30)).toISOString(),
    arrivalTime: new Date(new Date().setHours(22, 15)).toISOString(),
    duration: 420,
    basePrice: 45000,
    aircraft: { modelName: "Boeing 787" },
  },
  {
    _id: "demo-2",
    flightNumber: "BA-115",
    source: "New York",
    destination: "London",
    departureTime: new Date(new Date().setHours(14, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(23, 45)).toISOString(),
    duration: 405,
    basePrice: 52000,
    aircraft: { modelName: "Airbus A350" },
  },
  {
    _id: "demo-3",
    flightNumber: "VS-045",
    source: "New York",
    destination: "London",
    departureTime: new Date(new Date().setHours(18, 20)).toISOString(),
    arrivalTime: new Date(new Date().setHours(6, 0)).toISOString(),
    duration: 400,
    basePrice: 48000,
    aircraft: { modelName: "Airbus A330" },
  },
  {
    _id: "demo-4",
    flightNumber: "EK-505",
    source: "Dubai",
    destination: "Mumbai",
    departureTime: new Date(new Date().setHours(8, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(12, 30)).toISOString(),
    duration: 210,
    basePrice: 18000,
    aircraft: { modelName: "Boeing 777" },
  },
   {
    _id: "demo-5",
    flightNumber: "QF-001",
    source: "Sydney",
    destination: "London",
    departureTime: new Date(new Date().setHours(6, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(20, 0)).toISOString(),
    duration: 1380,
    basePrice: 120000,
    aircraft: { modelName: "Airbus A380" },
  }
];

export default function BookingPage() {
  const { flightId } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [flight, setFlight] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Coupon State
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponStatus, setCouponStatus] = useState<"idle" | "success" | "error" | "bizgate">("idle");
  const [appliedCouponLabel, setAppliedCouponLabel] = useState("");
  const [pulseTrigger, setPulseTrigger] = useState(0);

  // Get params
  const passengers = Number(searchParams.get("passengers")) || 1;
  const classType = searchParams.get("classType") || "Economy";

  useEffect(() => {
    const fetchFlight = async () => {
      // Check if it's a demo flight
      if (typeof flightId === 'string' && flightId.startsWith('demo-')) {
           // Extract the base demo ID (e.g., "demo-1") from potential complex IDs
           // The search page uses "demo-X", so we match that.
           let found = DEMO_FLIGHTS.find(f => f._id === flightId);
           const parts = flightId.split("-");

           if (!found) {
               // Fallback: If not found exactly, try to match by index if the format is demo-X
               if (parts.length >= 2) {
                   const index = parseInt(parts[1]); 
                   // Adjust for 0-based index if needed. Our DEMO_FLIGHTS usage in search might map index 0 to demo-0
                   // In search page: _id: `demo-${i}` where i is 0,1,2...
                   // In this file: _id: "demo-1", "demo-2"... inconsistent!
                   
                   // Let's trying to find by index derived from ID
                   // If search page generates `demo-0`, `demo-1`, etc. based on array index.
                   // But this file has hardcoded `demo-1`, `demo-2`.
                   
                   // Let's trust the logic that if we can't find exact ID, we might need a fallback.
                   // However, the best fix is to align the IDs.
               }
           }
           
           // CRITICAL FIX: The Search Page generates IDs like `demo-0`, `demo-1` based on the array index.
           // BUT this file has hardcoded IDs `demo-1`, `demo-2` in `DEMO_FLIGHTS`.
           // `demo-0` from search will NOT match `demo-1` here.
           // We need to fetch from the array by INDEX if the ID looks like a generated one.
           
           if (!found && parts.length >= 2) {
               const index = parseInt(parts[1]);
               if (!isNaN(index) && index < DEMO_FLIGHTS.length) {
                   // Search page does: DEMO_FLIGHTS.map((f, i) => _id: demo-i)
                   // So flightId="demo-0" should map to DEMO_FLIGHTS[0]
                   found = DEMO_FLIGHTS[index];
               }
           }

           if (found) {
               // Add simulated delay
               await new Promise(r => setTimeout(r, 500));
               setFlight(found);
               setLoading(false);
               return;
           }
      }

      // Otherwise fetch from API
      try {
        const res = await axios.get(`/api/flights/${flightId}`);
        setFlight(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    if (flightId) fetchFlight();
  }, [flightId]);

  // Auto-populate coupon from localStorage (set by OffersSection)
  useEffect(() => {
    const saved = localStorage.getItem("activeCoupon");
    if (saved) {
      setCouponCode(saved.toUpperCase());
    }
  }, []);

  if (loading) return <div className="min-h-screen flex justify-center items-center bg-gray-50"><Loader2 className="animate-spin text-blue-600" size={48} /></div>;
  if (!flight) return <div className="min-h-screen flex justify-center items-center text-gray-500">Flight not found</div>;

  const totalPrice = flight.basePrice * passengers * (classType === 'Business' ? 2 : classType === 'First' ? 3 : 1);
  const baseFare = Math.round(totalPrice * 0.8);
  const taxes = Math.round(totalPrice * 0.15);
  const serviceCharge = Math.round(totalPrice * 0.05);
  const finalTotal = totalPrice - discountAmount;

  const COUPONS: Record<string, { label: string; apply: (total: number) => number }> = {
    "FIRSTFLY":    { label: "FIRSTFLY (Flat ₹500 off)",      apply: () => 500 },
    "SPIRITUAL":   { label: "SPIRITUAL (10% off)",            apply: (t) => Math.round(t * 0.10) },
    "ABHIIZU":     { label: "ABHIIZU (15% off)",              apply: (t) => Math.round(t * 0.15) },
    "STUDENT1000": { label: "STUDENT1000 (Flat ₹1000 off)",  apply: () => 1000 },
    "FIRST20":     { label: "FIRST20 (20% off base fare)",   apply: () => Math.round(baseFare * 0.20) },
    "UPI15":       { label: "UPI15 (15% cashback)",          apply: (t) => Math.round(t * 0.15) },
    "BIZMEAL":     { label: "BIZMEAL (Free Gourmet Meal)",   apply: () => 800 },
  };

  // Business class perk auto-hint
  const isBusiness = classType === "Business" || classType === "First";

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();

    // Gate: BIZMEAL only for Business/First class
    if ((code === "BIZMEAL") && !isBusiness) {
      setDiscountAmount(0);
      setAppliedCouponLabel("");
      setCouponStatus("bizgate");
      return;
    }

    if (COUPONS[code]) {
      const discount = COUPONS[code].apply(totalPrice);
      setDiscountAmount(discount);
      setAppliedCouponLabel(COUPONS[code].label);
      setCouponStatus("success");
      setPulseTrigger(prev => prev + 1);
      localStorage.removeItem("activeCoupon");
    } else {
      setDiscountAmount(0);
      setAppliedCouponLabel("");
      setCouponStatus("error");
    }
  };

  const handleClearCoupon = () => {
    setCouponCode("");
    setDiscountAmount(0);
    setAppliedCouponLabel("");
    setCouponStatus("idle");
    localStorage.removeItem("activeCoupon");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <button onClick={() => router.back()} className="flex items-center text-gray-500 hover:text-blue-600 mb-6 transition">
            <ArrowLeft size={20} className="mr-2" /> Back to Search
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Confirm Your Booking</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Left: Flight Details */}
            <div className="md:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-[#0A1F44] text-white p-6 flex justify-between items-center">
                         <div>
                             <h2 className="text-xl font-bold">{flight.source} to {flight.destination}</h2>
                             <p className="text-blue-200 text-sm">{new Date(flight.departureTime).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                         </div>
                         <div className="text-right">
                             <p className="font-bold text-2xl">{flight.flightNumber}</p>
                             <p className="text-xs opacity-75">{flight.aircraft.modelName}</p>
                         </div>
                    </div>
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6 relative">
                              <div className="text-center">
                                  <p className="text-2xl font-bold text-gray-800">{new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">{flight.source.slice(0, 3).toUpperCase()}</p>
                              </div>
                              
                              <div className="flex-1 flex flex-col items-center px-4">
                                  <span className="text-xs text-gray-400 mb-1">{flight.duration} min</span>
                                  <div className="w-full h-[2px] bg-gray-200 relative">
                                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
                                      <Plane className="absolute top-1/2 left-3/4 -translate-y-1/2 text-blue-300 transform rotate-90" size={16} />
                                  </div>
                              </div>
                              
                              <div className="text-center">
                                  <p className="text-2xl font-bold text-gray-800">{new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">{flight.destination.slice(0, 3).toUpperCase()}</p>
                              </div>
                        </div>

                        <div className="flex gap-4 border-t pt-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                                <Armchair size={16} />
                                {classType} Class
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                                <Users size={16} />
                                {passengers} Traveler(s)
                            </div>
                             <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                                <Luggage size={16} />
                                20kg Check-in
                            </div>
                        </div>
                    </div>
                </div>

                {/* Passenger Form Placeholder */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Passenger Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                            <input type="text" placeholder="John Doe" className="w-full h-10 px-3 bg-gray-50 rounded border border-gray-200 focus:outline-none focus:border-blue-500" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Passport / ID</label>
                             <input type="text" placeholder="A12345678" className="w-full h-10 px-3 bg-gray-50 rounded border border-gray-200 focus:outline-none focus:border-blue-500" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                             <input type="email" placeholder="john@example.com" className="w-full h-10 px-3 bg-gray-50 rounded border border-gray-200 focus:outline-none focus:border-blue-500" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label>
                             <input type="tel" placeholder="+1 234 567 890" className="w-full h-10 px-3 bg-gray-50 rounded border border-gray-200 focus:outline-none focus:border-blue-500" />
                        </div>
                    </div>
                </div>

                {/* Crowd Predictor */}
                <AirportCrowdPredictor departureTime={flight.departureTime} />

                {/* Seat Selection */}
                <SeatMap 
                    aircraftModel={flight.aircraft.modelName} 
                    classType={classType as string} 
                    passengers={passengers} 
                    onSeatSelect={setSelectedSeats} 
                />
            </div>

            {/* Right: Price Summary */}
            <div className="md:col-span-1">
                 <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                     <h3 className="text-lg font-bold text-gray-800 mb-4">Price Summary</h3>
                     
                     <div className="space-y-3 mb-6">
                         <div className="flex justify-between text-sm text-gray-600">
                             <span>Base Fare x {passengers}</span>
                             <span>₹{baseFare.toLocaleString()}</span>
                         </div>
                         <div className="flex justify-between text-sm text-gray-600">
                             <span>Taxes & Fees</span>
                             <span>₹{taxes.toLocaleString()}</span>
                         </div>
                         <div className="flex justify-between text-sm text-gray-600">
                             <span>Service Charge</span>
                             <span>₹{serviceCharge.toLocaleString()}</span>
                         </div>

                         {/* Discount Line — animated */}
                         <AnimatePresence>
                           {discountAmount > 0 && (
                             <motion.div
                               initial={{ opacity: 0, height: 0 }}
                               animate={{ opacity: 1, height: "auto" }}
                               exit={{ opacity: 0, height: 0 }}
                               transition={{ duration: 0.35, ease: "easeOut" }}
                               className="overflow-hidden"
                             >
                               <div className="flex justify-between text-sm text-green-600 font-semibold bg-green-50 px-3 py-2 rounded-lg">
                                 <span className="flex items-center gap-1.5">
                                   <Tag size={14} /> {appliedCouponLabel}
                                 </span>
                                 <span>-₹{discountAmount.toLocaleString()}</span>
                               </div>
                             </motion.div>
                           )}
                         </AnimatePresence>

                         <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-800">
                             <span>Total</span>
                             <motion.span
                               key={pulseTrigger}
                               initial={{ scale: 1.15, color: "#16a34a" }}
                               animate={{ scale: 1, color: "#1f2937" }}
                               transition={{ type: "spring", stiffness: 300, damping: 15 }}
                             >
                               ₹{finalTotal.toLocaleString()}
                             </motion.span>
                         </div>
                     </div>

                     {/* Apply Coupon */}
                     <div className="mb-6">
                       <label className="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-1.5">
                         <Tag size={12} /> Apply Coupon
                       </label>

                       {/* Active coupon removable tag */}
                       <AnimatePresence>
                         {couponStatus === "success" && (
                           <motion.div
                             initial={{ opacity: 0, scale: 0.9 }}
                             animate={{ opacity: 1, scale: 1 }}
                             exit={{ opacity: 0, scale: 0.9 }}
                             transition={{ duration: 0.2 }}
                             className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2 mb-3"
                           >
                             <span className="text-green-700 text-xs font-bold flex items-center gap-1.5">
                               <CheckCircle2 size={14} /> {appliedCouponLabel}
                             </span>
                             <button
                               onClick={handleClearCoupon}
                               className="ml-2 text-green-500 hover:text-red-500 transition-colors"
                               title="Remove coupon"
                             >
                               <X size={14} />
                             </button>
                           </motion.div>
                         )}
                       </AnimatePresence>

                       <div className="flex gap-2">
                         <input
                           type="text"
                           placeholder="e.g. ABHIIZU"
                           value={couponCode}
                           onChange={(e) => {
                             setCouponCode(e.target.value.toUpperCase());
                             setCouponStatus("idle");
                           }}
                           onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                           className="flex-1 h-10 px-3 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-orange-400 uppercase tracking-wider"
                           disabled={couponStatus === "success"}
                         />
                         <button
                           onClick={handleApplyCoupon}
                           disabled={couponStatus === "success"}
                           className="px-4 h-10 bg-[#0A1F44] hover:bg-blue-900 text-white text-sm font-bold rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                         >
                           Apply
                         </button>
                       </div>

                       {/* Status Messages */}
                       <AnimatePresence>
                         {couponStatus === "success" && (
                           <motion.p
                             initial={{ opacity: 0, y: -4 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0 }}
                             className="text-green-600 text-xs font-semibold mt-2 flex items-center gap-1"
                           >
                             <CheckCircle2 size={13} /> You saved ₹{discountAmount.toLocaleString()} on this booking!
                           </motion.p>
                         )}
                         {couponStatus === "error" && (
                           <motion.p
                             initial={{ opacity: 0, y: -4 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0 }}
                             className="text-red-500 text-xs font-semibold mt-2 flex items-center gap-1"
                           >
                             <XCircle size={13} /> Invalid code. Try: STUDENT1000, FIRST20, UPI15, ABHIIZU.
                           </motion.p>
                         )}
                         {couponStatus === "bizgate" && (
                           <motion.p
                             initial={{ opacity: 0, y: -4 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0 }}
                             className="text-sky-600 text-xs font-semibold mt-2 flex items-center gap-1"
                           >
                             <XCircle size={13} /> This offer is exclusive to Business Class bookings.
                           </motion.p>
                         )}
                       </AnimatePresence>

                       {/* Business class perk hint */}
                       {isBusiness && couponStatus !== "success" && (
                         <motion.div
                           initial={{ opacity: 0, height: 0 }}
                           animate={{ opacity: 1, height: "auto" }}
                           className="mt-3 text-xs bg-sky-50 border border-sky-200 rounded-lg px-3 py-2 text-sky-700 font-medium"
                         >
                           ✈️ Business perk available! Try code <span className="font-bold">BIZMEAL</span> for a free gourmet meal.
                         </motion.div>
                       )}
                     </div>

                     <button 
                        onClick={() => {
                            if (selectedSeats.length !== passengers) {
                                alert(`Please select ${passengers} seat(s) to continue.`);
                                return;
                            }
                            const params = new URLSearchParams(searchParams);
                            params.set('amount', finalTotal.toString());
                            params.set('seats', selectedSeats.join(','));
                            router.push(`/payment/${flightId}?${params.toString()}`);
                        }}
                        className="w-full bg-[#0A1F44] text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={selectedSeats.length !== passengers}
                     >
                         Proceed to Payment
                     </button>
                     <p className="text-xs text-center text-gray-400 mt-4">Safe & Secure Payment</p>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
