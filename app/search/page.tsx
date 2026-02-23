"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import { Loader2, Plane, AlertCircle, Filter } from "lucide-react";

interface Flight {
  _id: string;
  flightNumber: string;
  source: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: number;
  basePrice: number;
  airline?: string; 
  aircraft: {
    modelName: string;
  };
}

const DEMO_FLIGHTS: Flight[] = [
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

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Search Param State
  const source = searchParams.get("source");
  const destination = searchParams.get("destination");
  const date = searchParams.get("date");
  const passengers = Number(searchParams.get("passengers")) || 1;
  const classType = searchParams.get("classType") || "Economy";

  // Data State
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter State
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [maxDuration, setMaxDuration] = useState<number>(24); // Hours
  const [sortBy, setSortBy] = useState<"price" | "duration">("price");

  // Fetch Flights
  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      setError("");
      try {
        // Mock a 1s delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        let data = [];
        try {
             // Only attempt API call if we have params, but for demo we can loosen this
             if (source && destination && date) {
                const res = await axios.get("/api/flights/search", {
                    params: { source, destination, date }
                });
                data = res.data;
             }
        } catch {
            console.log("API not available, using demo data");
        }
        
        if (data.length === 0) {
            // Parse the search date
            const searchDate = date ? new Date(date) : new Date();

            // Modify demo flights to match the searched route
            // Create a deeply distinct copy of flights to avoid reference issues
            const flights = DEMO_FLIGHTS.map((f, i) => {
                // Adjust date based on search date but keep time
                const baseTime = new Date(f.departureTime);
                const flightDate = new Date(searchDate);
                flightDate.setHours(baseTime.getHours(), baseTime.getMinutes());
                
                const arrivalBase = new Date(f.arrivalTime);
                const arrivalDate = new Date(searchDate);
                // Handle overnight flights
                if (arrivalBase.getDate() > baseTime.getDate()) {
                    arrivalDate.setDate(arrivalDate.getDate() + 1);
                }
                arrivalDate.setHours(arrivalBase.getHours(), arrivalBase.getMinutes());

                return {
                    ...f,
                    _id: `demo-${i}`, // Removed random component to make ID stable
                    source: source || f.source,
                    destination: destination || f.destination,
                    departureTime: flightDate.toISOString(),
                    arrivalTime: arrivalDate.toISOString(),
                    basePrice: f.basePrice // Keep original pricing logic simpler
                };
            });
            setFlights(flights);
        } else {
            setFlights(data);
        }

      } catch (err) {
        console.error("Error fetching flights:", err);
        setError("Failed to fetch flights. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    // Always attempt to fetch, even if params are partial (for demo robustness)
    fetchFlights();
  }, [source, destination, date]);

  // Derived State (Filtered & Sorted)
  const filteredFlights = useMemo(() => {
    let result = flights.filter(f => {
        const price = f.basePrice; // Calculate based on class type multiplier later?
        return price >= priceRange[0] && price <= priceRange[1] && (f.duration / 60) <= maxDuration;
    });

    if (sortBy === "price") {
        result.sort((a, b) => a.basePrice - b.basePrice);
    } else {
        result.sort((a, b) => a.duration - b.duration);
    }

    return result;
  }, [flights, priceRange, maxDuration, sortBy]);


  const getPriceForClass = (basePrice: number) => {
      switch(classType) {
          case "Business": return basePrice * 2;
          case "First": return basePrice * 3;
          default: return basePrice;
      }
  };

  const handleBook = (flightId: string) => {
     const params = new URLSearchParams();
     params.set("passengers", passengers.toString());
     params.set("classType", classType);
     router.push(`/booking/${flightId}?${params.toString()}`);
  };

  if (!source && !loading) {
      return (
          <div className="container mx-auto p-10 text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to explore?</h2>
              <button onClick={() => router.push("/")} className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                  Back to Home
              </button>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8 flex flex-col md:flex-row justify-between items-center border border-gray-100">
           <div>
               <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                   {source} <span className="text-gray-400">→</span> {destination}
               </h1>
               <p className="text-gray-500 mt-1">
                   {new Date(date!).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • {passengers} Passenger(s) • {classType}
               </p>
           </div>
           <button onClick={() => router.push("/")} className="mt-4 md:mt-0 text-blue-600 font-medium hover:underline">
               Modify Search
           </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-1/4 h-fit sticky top-4">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-6 pb-4 border-b">
                        <Filter size={20} className="text-blue-600" />
                        <h2 className="font-bold text-lg text-gray-800">Filters</h2>
                    </div>

                    {/* Price Filter */}
                    <div className="mb-6">
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Max Price: ₹{priceRange[1]}
                        </label>
                        <input 
                            type="range" 
                            min="0" 
                            max="50000" 
                            step="1000"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                         <div className="flex justify-between text-xs text-gray-400 mt-2">
                            <span>₹0</span>
                            <span>₹50k+</span>
                        </div>
                    </div>

                    {/* Sort Order */}
                    <div className="mb-6">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Sort By</label>
                        <div className="flex gap-2">
                             <button 
                                onClick={() => setSortBy("price")}
                                className={`flex-1 py-2 text-sm rounded-lg border transition ${sortBy === "price" ? "bg-blue-50 border-blue-200 text-blue-700 font-bold" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                             >
                                 Cheapest
                             </button>
                             <button 
                                onClick={() => setSortBy("duration")}
                                className={`flex-1 py-2 text-sm rounded-lg border transition ${sortBy === "duration" ? "bg-blue-50 border-blue-200 text-blue-700 font-bold" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                             >
                                 Fastest
                             </button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Results Grid */}
            <main className="flex-1">
                {loading ? (
                    <div className="flex flex-col gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 animate-pulse">
                                {/* Left: Flight Icon */}
                                <div className="flex-1 flex gap-6">
                                    <div className="w-16 h-16 bg-gray-200 rounded-xl"></div>
                                    <div className="flex-1 space-y-3">
                                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                        <div className="flex justify-between items-center w-full">
                                             <div className="space-y-2">
                                                 <div className="h-5 bg-gray-200 rounded w-16"></div>
                                                 <div className="h-3 bg-gray-200 rounded w-12"></div>
                                             </div>
                                             <div className="flex flex-col items-center flex-1 px-8">
                                                 <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
                                                 <div className="h-0.5 bg-gray-200 w-full mb-2"></div>
                                                 <div className="h-3 bg-gray-200 rounded w-12"></div>
                                             </div>
                                             <div className="space-y-2 text-right">
                                                 <div className="h-5 bg-gray-200 rounded w-16 ml-auto"></div>
                                                 <div className="h-3 bg-gray-200 rounded w-12 ml-auto"></div>
                                             </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Right: Price & Button */}
                                <div className="w-full md:w-48 flex flex-col justify-between items-end border-l pl-6 border-gray-100 gap-4">
                                     <div className="space-y-2 text-right w-full">
                                         <div className="h-3 bg-gray-200 rounded w-16 ml-auto"></div>
                                         <div className="h-8 bg-gray-200 rounded w-24 ml-auto"></div>
                                     </div>
                                     <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="bg-red-50 text-red-600 p-6 rounded-xl flex items-center gap-3">
                        <AlertCircle size={24} />
                        <p>{error}</p>
                    </div>
                ) : filteredFlights.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl shadow-sm text-center border-2 border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <Plane size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">No flights found</h3>
                        <p className="text-gray-500 mt-2">Try changing your search criteria or dates.</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {filteredFlights.map((flight) => {
                            const finalPrice = getPriceForClass(flight.basePrice);
                            
                            return (
                                <div key={flight._id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 relative overflow-hidden group">
                                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                        
                                        {/* Flight Info */}
                                        <div className="flex items-center gap-6 flex-1 w-full relative z-10">
                                            <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shadow-inner">
                                                <Plane size={32} className="transform -rotate-45" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-1">
                                                    <h3 className="text-xl font-bold text-gray-900">{flight.flightNumber}</h3>
                                                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded font-medium">{flight.aircraft.modelName}</span>
                                                </div>
                                                <div className="flex items-center justify-between text-gray-500 text-sm w-full">
                                                    <div className="flex flex-col">
                                                        <span className="text-lg font-bold text-gray-800">{new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                                        <span>{source}</span>
                                                    </div>
                                                    <div className="flex flex-col items-center px-4 flex-1">
                                                        <span className="text-xs mb-1">{flight.duration} min</span>
                                                        <div className="w-full max-w-[100px] h-[2px] bg-gray-300 relative">
                                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full"></div>
                                                        </div>
                                                        <span className="text-xs mt-1 text-green-600 font-medium">Direct</span>
                                                    </div>
                                                    <div className="flex flex-col text-right">
                                                        <span className="text-lg font-bold text-gray-800">{new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                                        <span>{destination}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Price & Action */}
                                        <div className="flex flex-row md:flex-col items-center justify-between w-full md:w-auto gap-4 pl-6 md:border-l border-gray-100 relative z-10">
                                            <div className="text-right">
                                                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Per Adult</p>
                                                <p className="text-3xl font-bold text-blue-800">
                                                    ₹{finalPrice.toLocaleString()}
                                                </p>
                                            </div>
                                            <button 
                                                onClick={() => handleBook(flight._id)}
                                                className="bg-[#0A1F44] text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-900 transition shadow-lg w-full md:w-auto active:scale-95"
                                            >
                                                Select
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
      </div>
    </div>
  );
}
