"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plane, CheckCircle, Clock } from "lucide-react";

interface MockFlight {
  id: string;
  airlineName: string;
  logo: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  duration: string;
}

const generateMockFlights = (destination: string): MockFlight[] => {
  const airlines = [
    { name: "AbhiAir", logo: "A" },
    { name: "IndiFly", logo: "I" },
    { name: "SkyIndia", logo: "S" },
    { name: "Dharma Express", logo: "D" }
  ];

  // Generate 3-5 random flights
  const numFlights = Math.floor(Math.random() * 3) + 3;
  const flights: MockFlight[] = [];

  for (let i = 0; i < numFlights; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const price = Math.floor(Math.random() * 10000) + 5000; // ₹5,000 to ₹15,000
    
    const depHour = Math.floor(Math.random() * 14) + 6; // 6 AM to 8 PM
    const depMin = Math.random() > 0.5 ? "00" : "30";
    const durationHours = Math.floor(Math.random() * 3) + 2; // 2 to 4 hours
    const durationMins = Math.random() > 0.5 ? "00" : "30";
    
    const arrHour = depHour + durationHours;
    
    flights.push({
      id: `flight-${i}`,
      airlineName: airline.name,
      logo: airline.logo,
      departureTime: `${depHour.toString().padStart(2, '0')}:${depMin}`,
      arrivalTime: `${arrHour.toString().padStart(2, '0')}:${durationMins}`,
      price,
      duration: `${durationHours}h ${durationMins === "00" ? "" : "30m"}`.trim()
    });
  }

  return flights.sort((a, b) => a.price - b.price);
};

export default function FlightResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const destination = searchParams.get("destination") || "Unknown Destination";
  
  const [flights, setFlights] = useState<MockFlight[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<MockFlight | null>(null);

  useEffect(() => {
    setFlights(generateMockFlights(destination));
  }, [destination]);

  const handleBookNow = (flight: MockFlight) => {
    setSelectedFlight(flight);
    setShowSuccessModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* Header */}
      <div className="bg-[#001529] text-white py-8 px-4 shadow-md relative overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <button 
            onClick={() => router.push('/destinations')}
            className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-6 font-medium"
          >
            <ArrowLeft size={18} /> Back to Explore
          </button>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Available Flights to <span className="text-orange-400">{destination}</span>
          </h1>
          <p className="text-blue-200">
            Showing {flights.length} options for your journey
          </p>
        </div>
      </div>

      {/* Flight List */}
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="space-y-4">
          {flights.map((flight, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={flight.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow flex flex-col md:flex-row items-center justify-between gap-6"
            >
              {/* Airline Info */}
              <div className="flex items-center gap-4 w-full md:w-1/4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl border border-blue-100">
                  {flight.logo}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{flight.airlineName}</p>
                  <p className="text-xs text-gray-500">Economy</p>
                </div>
              </div>

              {/* Time Info */}
              <div className="flex items-center justify-between w-full md:w-2/4 px-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-800">{flight.departureTime}</p>
                  <p className="text-sm text-gray-500">Origin</p>
                </div>
                
                <div className="flex flex-col items-center flex-1 px-4">
                  <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                    <Clock size={12}/> {flight.duration}
                  </p>
                  <div className="w-full h-[2px] bg-gray-200 relative">
                    <Plane size={14} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                  <p className="text-xs text-green-500 mt-1 font-medium">Direct</p>
                </div>

                <div className="text-center">
                  <p className="text-xl font-bold text-gray-800">{flight.arrivalTime}</p>
                  <p className="text-sm text-gray-500">{destination}</p>
                </div>
              </div>

              {/* Price & Action */}
              <div className="flex flex-row md:flex-col items-center justify-between md:justify-center w-full md:w-1/4 gap-4 md:gap-2 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                <div className="text-left md:text-center">
                  <p className="text-2xl font-bold text-[#001529]">₹{flight.price.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">per adult</p>
                </div>
                <button 
                  onClick={() => handleBookNow(flight)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-md shadow-orange-200 w-full md:w-auto"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && selectedFlight && (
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
                <p className="text-green-100">Your flight to {destination} is booked.</p>
                
                {/* Ticket cutouts */}
                <div className="absolute -bottom-4 left-8 w-8 h-8 bg-white rounded-full"></div>
                <div className="absolute -bottom-4 right-8 w-8 h-8 bg-white rounded-full"></div>
              </div>
              
              <div className="p-8 border-t-2 border-dashed border-gray-200 relative">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <span className="text-gray-500">Airline</span>
                    <span className="font-bold text-gray-800">{selectedFlight.airlineName}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <span className="text-gray-500">Destination</span>
                    <span className="font-bold text-gray-800">{destination}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Amount Paid</span>
                    <span className="font-bold text-green-600 text-xl">₹{selectedFlight.price.toLocaleString()}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => router.push('/')}
                  className="w-full bg-[#001529] hover:bg-blue-900 text-white font-bold py-4 rounded-xl transition-colors"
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
