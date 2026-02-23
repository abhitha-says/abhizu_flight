"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, ArrowRight, CheckCircle, MapPin, Clock, CreditCard, Search } from "lucide-react";
import { distanceBasedPrice, INDIAN_AIRPORTS } from "@/lib/airports";

interface FlightOption {
  id: string;
  airlineName: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  duration: string;
  style: {
    bg: string;
    text: string;
    border: string;
  };
}

const generateDemoFlights = (from: string, to: string, isReturn: boolean = false): FlightOption[] => {
  const baseTime = isReturn ? 14 : 6;
  const basePrice = distanceBasedPrice(from, to);

  return [
    {
      id: `${from}-${to}-1`,
      airlineName: "AbhiAir (Premium)",
      flightNumber: `AB-${Math.floor(Math.random() * 900) + 100}`,
      departureTime: `${baseTime + 1}:00 ${isReturn ? "PM" : "AM"}`,
      arrivalTime: `${baseTime + 3}:30 ${isReturn ? "PM" : "AM"}`,
      price: Math.round(basePrice * 1.25),
      duration: "2h 30m",
      style: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" }
    },
    {
      id: `${from}-${to}-2`,
      airlineName: "Dharma Express",
      flightNumber: `DE-${Math.floor(Math.random() * 900) + 100}`,
      departureTime: `${baseTime + 3}:15 ${isReturn ? "PM" : "AM"}`,
      arrivalTime: `${baseTime + 6}:00 ${isReturn ? "PM" : "AM"}`,
      price: Math.round(basePrice * 0.85),
      duration: "2h 45m",
      style: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" }
    },
    {
      id: `${from}-${to}-3`,
      airlineName: "SkyShiva",
      flightNumber: `SS-${Math.floor(Math.random() * 900) + 100}`,
      departureTime: `${baseTime + 5}:45 ${isReturn ? "PM" : "AM"}`,
      arrivalTime: `${baseTime + 8}:00 ${isReturn ? "PM" : "AM"}`,
      price: Math.round(basePrice * 1.05),
      duration: "2h 15m",
      style: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" }
    }
  ];
};

export default function FlightResultsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const from = searchParams.get("from") || "BLR";
  const to = searchParams.get("to") || "VNS";
  const airport = searchParams.get("airport") || to; // destination IATA

  // Resolve city names for display
  const fromCity = INDIAN_AIRPORTS.find(a => a.code === from)?.city ?? from;
  const toCity   = INDIAN_AIRPORTS.find(a => a.code === airport)?.city
                ?? searchParams.get("to")
                ?? airport;

  const travelers = parseInt(searchParams.get("travelers") || "1");
  const flightClass = searchParams.get("class") || "Economy";
  const departDate = searchParams.get("depart");

  const [outboundFlights, setOutboundFlights] = useState<FlightOption[]>([]);
  const [returnFlights, setReturnFlights] = useState<FlightOption[]>([]);
  
  const [selectedOutbound, setSelectedOutbound] = useState<FlightOption | null>(null);
  const [selectedReturn, setSelectedReturn] = useState<FlightOption | null>(null);
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    // Simulate API call
    setOutboundFlights(generateDemoFlights(from, to, false));
    setReturnFlights(generateDemoFlights(to, from, true));
  }, [from, to]);

  const totalCost = React.useMemo(() => {
    let price = (selectedOutbound?.price || 0) + (selectedReturn?.price || 0);
    
    // Class Multiplier
    if (flightClass === "Business") price *= 1.5;
    else if (flightClass === "First") price *= 2.0;
    else if (flightClass === "Premium Economy") price *= 1.25;

    // Weekend Surcharge (10%)
    const isWeekend = (d: string | null) => {
        if (!d) return false;
        const day = new Date(d).getDay();
        return day === 0 || day === 6;
    };
    if (isWeekend(departDate) || isWeekend(searchParams.get("return"))) {
        price *= 1.1;
    }

    return Math.round(price * travelers);
  }, [selectedOutbound, selectedReturn, flightClass, departDate, travelers, searchParams]);
  const canConfirm = selectedOutbound && selectedReturn;

  const handleConfirm = () => {
    if (canConfirm) {
      setShowSuccessModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* Header */}
      <div className="bg-[#0A1F44] text-white py-8 px-4 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-20"></div>
        <div className="container mx-auto max-w-5xl relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-amber-400 mb-2">Your Spiritual Itinerary</h1>
            <div className="flex items-center gap-3 text-blue-100 text-lg flex-wrap">
              <div className="flex flex-col items-center">
                <span className="font-bold text-white">{from}</span>
                <span className="text-xs text-blue-300">{fromCity}</span>
              </div>
              <ArrowRight size={16} className="text-amber-500" />
              <div className="flex flex-col items-center">
                <span className="font-bold text-white">{airport}</span>
                <span className="text-xs text-blue-300">{toCity}</span>
              </div>
              <ArrowRight size={16} className="text-amber-500" />
              <div className="flex flex-col items-center">
                <span className="font-bold text-white">{from}</span>
                <span className="text-xs text-blue-300">{fromCity}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center gap-6">
            <div>
              <p className="text-sm text-blue-200 mb-1">Total Estimated Cost</p>
              <p className="text-2xl font-bold text-white">₹{totalCost.toLocaleString()}</p>
            </div>
            <button 
              onClick={handleConfirm}
              disabled={!canConfirm}
              className={`px-6 py-3 rounded-lg font-bold transition-all shadow-lg flex items-center gap-2 ${
                canConfirm 
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-orange-500/30 transform hover:-translate-y-1" 
                  : "bg-gray-600 text-gray-400 cursor-not-allowed shadow-none"
              }`}
            >
              Confirm Booking <CheckCircle size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-8">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Select Your Flights</h2>
            <button 
                onClick={() => router.push('/spiritual')}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold bg-blue-50 px-4 py-2 rounded-lg transition"
            >
                <Search size={16} /> Modify Search
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Outbound Leg */}
          <div>
            <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <Plane size={24} className="transform rotate-45" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Outbound Journey</h3>
                <p className="text-gray-500 text-sm">{from} ({fromCity}) → {airport} ({toCity})</p>
              </div>
            </div>

            <div className="space-y-4">
              {outboundFlights.map((flight, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={flight.id}
                  onClick={() => setSelectedOutbound(flight)}
                  className={`p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    selectedOutbound?.id === flight.id 
                      ? "border-orange-500 bg-orange-50 shadow-md transform scale-[1.02]" 
                      : "border-gray-200 bg-white hover:border-orange-300 hover:shadow-sm"
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${flight.style.bg} ${flight.style.text} ${flight.style.border}`}>
                      {flight.airlineName}
                    </span>
                    <span className="font-bold text-lg text-gray-800">₹{flight.price.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-800">{flight.departureTime}</p>
                      <p className="text-sm text-gray-500 font-semibold">{from}</p>
                      <p className="text-xs text-gray-400">{fromCity}</p>
                    </div>
                    
                    <div className="flex flex-col items-center flex-1 px-4">
                      <p className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Clock size={12}/> {flight.duration}</p>
                      <div className="w-full h-[2px] bg-gray-200 relative">
                        <Plane size={14} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400" />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Direct</p>
                    </div>

                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-800">{flight.arrivalTime}</p>
                      <p className="text-sm text-gray-500 font-semibold">{airport}</p>
                      <p className="text-xs text-gray-400">{toCity}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Return Leg */}
          <div>
            <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Plane size={24} className="transform -rotate-[135deg]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Return Journey</h3>
                <p className="text-gray-500 text-sm">{airport} ({toCity}) → {from} ({fromCity})</p>
              </div>
            </div>

            <div className="space-y-4">
              {returnFlights.map((flight, index) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={flight.id}
                  onClick={() => setSelectedReturn(flight)}
                  className={`p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    selectedReturn?.id === flight.id 
                      ? "border-blue-500 bg-blue-50 shadow-md transform scale-[1.02]" 
                      : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${flight.style.bg} ${flight.style.text} ${flight.style.border}`}>
                      {flight.airlineName}
                    </span>
                    <span className="font-bold text-lg text-gray-800">₹{flight.price.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-800">{flight.departureTime}</p>
                      <p className="text-sm text-gray-500 font-semibold">{airport}</p>
                      <p className="text-xs text-gray-400">{toCity}</p>
                    </div>
                    
                    <div className="flex flex-col items-center flex-1 px-4">
                      <p className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Clock size={12}/> {flight.duration}</p>
                      <div className="w-full h-[2px] bg-gray-200 relative">
                        <Plane size={14} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400 rotate-180" />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Direct</p>
                    </div>

                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-800">{flight.arrivalTime}</p>
                      <p className="text-sm text-gray-500 font-semibold">{from}</p>
                      <p className="text-xs text-gray-400">{fromCity}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center text-white relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                >
                  <CheckCircle size={40} className="text-green-500" />
                </motion.div>
                <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
                <p className="text-green-100">Your spiritual journey awaits.</p>
                
                {/* Ticket cutouts */}
                <div className="absolute -bottom-4 left-8 w-8 h-8 bg-white rounded-full"></div>
                <div className="absolute -bottom-4 right-8 w-8 h-8 bg-white rounded-full"></div>
              </div>
              
              <div className="p-8 border-t-2 border-dashed border-gray-200 relative">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-mono font-bold text-gray-800">ABZ-{Math.random().toString(36).substring(2, 8).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <span className="text-gray-500">Route</span>
                    <span className="font-bold text-gray-800">{from} ⇄ {to}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Amount Paid</span>
                    <span className="font-bold text-green-600 text-xl">₹{totalCost.toLocaleString()}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => router.push('/')}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
