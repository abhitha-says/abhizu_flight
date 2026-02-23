"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Plane, Clock, AlertCircle, Sparkles, Navigation } from 'lucide-react';

// Mock data for demo
const MOCK_FLIGHT_STATUS = {
  flightNumber: "AI-202",
  source: "New Delhi (DEL)",
  destination: "London (LHR)",
  departureTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // Departed 2 hours ago
  arrivalTime: new Date(Date.now() + 1000 * 60 * 60 * 6).toISOString(), // Arrives in 6 hours
  status: "In Air",
  altitude: "38,000 ft",
  speed: "540 mph",
  distanceCovered: "25%",
  currentLocation: "Over Pakistan Airspace"
};

export default function FlightTrackingPage() {
  const [flightNumber, setFlightNumber] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const [flightData, setFlightData] = useState<typeof MOCK_FLIGHT_STATUS | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState("");

  const handleTrack = () => {
    if (!flightNumber) return;
    setLoading(true);
    setAiAnalysis("");
    
    // Simulate API call
    setTimeout(() => {
      setFlightData({
        ...MOCK_FLIGHT_STATUS,
        flightNumber: flightNumber.toUpperCase()
      });
      setIsTracking(true);
      setLoading(false);
      streamAiAnalysis();
    }, 1500);
  };

  const streamAiAnalysis = () => {
    const text = "Based on current wind patterns and air traffic data, this flight is running 15 minutes ahead of schedule. Weather conditions along the remaining route over Europe appear clear with minimal turbulence expected. Using predictive modeling, estimated arrival time has been updated.";
    let i = 0;
    const interval = setInterval(() => {
      setAiAnalysis(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 30);
  };

  return (
    <div className="min-h-screen bg-[#0A1F44] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
           <Plane className="text-blue-400" size={32} />
           <h1 className="text-3xl md:text-4xl font-bold">Real-Time Flight Tracker</h1>
        </div>

        {/* Search Section */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 mb-8">
          <label className="block text-sm text-blue-200 mb-2 font-medium">Enter Flight Number</label>
          <div className="flex gap-4">
             <input 
               type="text" 
               value={flightNumber}
               onChange={(e) => setFlightNumber(e.target.value)}
               placeholder="e.g. AI-202, BA-115"
               className="flex-1 bg-[#051024] border border-blue-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 transition"
             />
             <button 
               onClick={handleTrack}
               disabled={loading || !flightNumber}
               className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-bold transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
             >
               {loading ? <Search className="animate-spin" /> : <Search />}
               Track Flight
             </button>
          </div>
        </div>

        {/* Results Section */}
        {isTracking && flightData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 fade-in">
            
            {/* Main Visual Map Area */}
            <div className="lg:col-span-2 space-y-6">
               <div className="bg-[#051024] rounded-2xl border border-blue-900 overflow-hidden relative h-[400px] flex items-center justify-center group">
                  {/* Abstract Map Background Simulation */}
                  <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] bg-cover bg-center filter invert"></div>
                  
                  {/* Flight Path Animation */}
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="relative w-3/4 h-2 bg-blue-900/50 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full bg-blue-500 animate-pulse w-1/4"></div>
                     </div>
                     <Plane className="absolute text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-bounce-horizontal ml-[-20%]" size={32} style={{ transform: 'rotate(90deg)' }}/>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur px-4 py-2 rounded-lg border border-white/10">
                     <p className="text-xs text-blue-300 uppercase tracking-widest">Current Location</p>
                     <p className="font-bold flex items-center gap-2"><MapPin size={14} className="text-red-400"/> {flightData.currentLocation}</p>
                  </div>
               </div>

               {/* AI Analysis Box */}
               <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/30 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Sparkles size={100} />
                  </div>
                  <div className="flex items-start gap-4">
                      <div className="bg-blue-500/20 p-3 rounded-full">
                          <Sparkles className="text-blue-300" size={24} />
                      </div>
                      <div>
                          <h3 className="text-lg font-bold text-blue-100 mb-2">AI Flight Analysis</h3>
                          <p className="text-blue-200 leading-relaxed font-light min-h-[60px]">
                              {aiAnalysis}
                              <span className="animate-pulse inline-block w-2 h-4 bg-blue-400 ml-1 align-middle"></span>
                          </p>
                      </div>
                  </div>
               </div>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-4">
               {/* Flight Header */}
               <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex justify-between items-start mb-6">
                      <div>
                          <p className="text-sm text-gray-400">Flight Number</p>
                          <h2 className="text-3xl font-bold">{flightData.flightNumber}</h2>
                      </div>
                      <div className="text-right">
                          <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold border border-green-500/30">
                              {flightData.status}
                          </span>
                      </div>
                  </div>
                  
                  <div className="flex justify-between items-center relative">
                      <div className="text-left">
                          <p className="text-2xl font-bold">{flightData.source.split(' ')[0]}</p>
                          <p className="text-xs text-gray-400">{new Date(flightData.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                      </div>
                      <div className="flex-1 px-2 flex flex-col items-center">
                          <span className="text-xs text-gray-500 mb-1">Duration: 8h 45m</span>
                          <div className="h-[1px] w-full bg-gray-600 relative">
                              <Plane className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-gray-400 rotate-90" size={12}/>
                          </div>
                      </div>
                      <div className="text-right">
                          <p className="text-2xl font-bold">{flightData.destination.split(' ')[0]}</p>
                          <p className="text-xs text-gray-400">{new Date(flightData.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                      </div>
                  </div>
               </div>

               {/* Telemetry Grid */}
               <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                       <p className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Navigation size={12}/> Altitude</p>
                       <p className="text-xl font-bold text-white">{flightData.altitude}</p>
                   </div>
                   <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                       <p className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Clock size={12}/> Speed</p>
                       <p className="text-xl font-bold text-white">{flightData.speed}</p>
                   </div>
                   <div className="bg-white/5 border border-white/10 rounded-xl p-4 col-span-2">
                       <p className="text-xs text-gray-400 mb-2">Distance Covered</p>
                       <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                           <div className="bg-blue-500 h-full w-[25%]"></div>
                       </div>
                       <div className="flex justify-between mt-1 text-xs text-gray-400">
                           <span>0km</span>
                           <span>{flightData.distanceCovered}</span>
                           <span>6,700km</span>
                       </div>
                   </div>
               </div>
               
               <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex gap-3 text-yellow-200 text-sm">
                   <AlertCircle size={20} className="shrink-0" />
                   <p>Slight turbulence reported in 500 miles. Seatbelt sign likely to be on.</p>
               </div>

            </div>
          </div>
        )}
      </div>
      
      <style jsx global>{`
        @keyframes bounceHorizontal {
          0%, 100% { transform: translateX(0) rotate(90deg); }
          50% { transform: translateX(10px) rotate(90deg); }
        }
        .animate-bounce-horizontal {
          animation: bounceHorizontal 2s infinite ease-in-out;
        }
        .fade-in {
            animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
