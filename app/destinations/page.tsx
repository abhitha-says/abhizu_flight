"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight, Star, X, Calendar, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import AirportSelect from "@/components/AirportSelect";

interface Destination {
  id: number;
  city: string;
  country: string;
  image: string;
  price: string;
  rating: number;
  category: string;
  description: string;
}

const destinations: Destination[] = [
  // ── City ──────────────────────────────────────────────────────────
  {
    id: 1,
    city: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600&auto=format&fit=crop",
    price: "₹45,000",
    rating: 4.8,
    category: "City",
    description: "City of love, haute couture, and the iconic Eiffel Tower rising over the Seine."
  },
  {
    id: 2,
    city: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600&auto=format&fit=crop",
    price: "₹60,000",
    rating: 4.7,
    category: "City",
    description: "A dazzling blend of neon-lit skylines, ancient temples, and world-class ramen."
  },
  {
    id: 3,
    city: "Rome",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=1600&auto=format&fit=crop",
    price: "₹48,000",
    rating: 4.8,
    category: "City",
    description: "Walk through 2,500 years of history — from the Colosseum to the Vatican."
  },
  {
    id: 4,
    city: "London",
    country: "United Kingdom",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1600&auto=format&fit=crop",
    price: "₹52,000",
    rating: 4.6,
    category: "City",
    description: "Royal palaces, red double-deckers, and a world-class arts and food scene."
  },
  {
    id: 5,
    city: "Istanbul",
    country: "Turkey",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1600&auto=format&fit=crop",
    price: "₹38,000",
    rating: 4.7,
    category: "City",
    description: "Where East meets West — minarets, bazaars, and stunning Bosphorus sunsets."
  },
  {
    id: 6,
    city: "New York",
    country: "USA",
    image: "https://cdn.britannica.com/61/93061-050-99147DCE/Statue-of-Liberty-Island-New-York-Bay.jpg",
    price: "₹70,000",
    rating: 4.6,
    category: "City",
    description: "Times Square, Central Park, and the skyline that defined modern ambition."
  },
  // ── Beach ─────────────────────────────────────────────────────────
  {
    id: 7,
    city: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
    price: "₹35,000",
    rating: 4.9,
    category: "Beach",
    description: "Tropical paradise with terraced rice fields, surf breaks, and temple ceremonies."
  },
  {
    id: 8,
    city: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1600&auto=format&fit=crop",
    price: "₹55,000",
    rating: 4.9,
    category: "Beach",
    description: "Iconic white-domed villas perched over the caldera with the world's best sunsets."
  },
  {
    id: 9,
    city: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop",
    price: "₹95,000",
    rating: 5.0,
    category: "Beach",
    description: "Crystal-clear lagoons, overwater bungalows, and untouched coral reefs."
  },
  {
    id: 10,
    city: "Amalfi Coast",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=1600&auto=format&fit=crop",
    price: "₹62,000",
    rating: 4.8,
    category: "Beach",
    description: "Dramatic cliffs tumbling into turquoise waters dotted with pastel fishing villages."
  },
  {
    id: 11,
    city: "Maui",
    country: "Hawaii, USA",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
    price: "₹88,000",
    rating: 4.9,
    category: "Beach",
    description: "Road to Hana, Haleakalā sunrise, and some of the world's finest black-sand beaches."
  },
  {
    id: 12,
    city: "Mauritius",
    country: "Mauritius",
    image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=1600&auto=format&fit=crop",
    price: "₹72,000",
    rating: 4.8,
    category: "Beach",
    description: "Lagoons of impossible blue ringed by sugar-cane fields and Creole flavours."
  },
  // ── Nature ────────────────────────────────────────────────────────
  {
    id: 13,
    city: "Swiss Alps",
    country: "Switzerland",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1600&auto=format&fit=crop",
    price: "₹80,000",
    rating: 5.0,
    category: "Nature",
    description: "Jagged peaks, emerald meadows, and world-class skiing on pristine powder slopes."
  },
  {
    id: 14,
    city: "New Zealand (South Island)",
    country: "New Zealand",
    image: "https://images.unsplash.com/photo-1469521669194-babb45599def?q=80&w=1600&auto=format&fit=crop",
    price: "₹1,05,000",
    rating: 4.9,
    category: "Nature",
    description: "Fjords, glaciers, hobbit-hole landscapes, and the wildest stargazing on Earth."
  },
  {
    id: 15,
    city: "Banff",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
    price: "₹85,000",
    rating: 4.9,
    category: "Nature",
    description: "Turquoise glacial lakes, elk-roaming meadows, and the mighty Rockies overhead."
  },
  {
    id: 16,
    city: "Patagonia",
    country: "Argentina / Chile",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop",
    price: "₹1,10,000",
    rating: 4.8,
    category: "Nature",
    description: "End-of-the-world drama — granite towers, ice fields, and gaucho culture."
  },
  {
    id: 17,
    city: "Iceland",
    country: "Iceland",
    image: "https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=1600&auto=format&fit=crop",
    price: "₹90,000",
    rating: 4.9,
    category: "Nature",
    description: "Northern lights, volcanic hot springs, waterfalls, and midnight-sun road trips."
  },
  // ── Adventure ─────────────────────────────────────────────────────
  {
    id: 18,
    city: "Machu Picchu",
    country: "Peru",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=1600&auto=format&fit=crop",
    price: "₹98,000",
    rating: 4.9,
    category: "Adventure",
    description: "The lost Inca citadel cloaked in cloud forest — a wonder that defies belief."
  },
  {
    id: 19,
    city: "Cappadocia",
    country: "Turkey",
    image: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?q=80&w=1600&auto=format&fit=crop",
    price: "₹55,000",
    rating: 4.8,
    category: "Adventure",
    description: "Fairy-chimney valleys, underground cities, and hot-air balloon rides at dawn."
  },
  {
    id: 20,
    city: "Galápagos Islands",
    country: "Ecuador",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1600&auto=format&fit=crop",
    price: "₹1,20,000",
    rating: 5.0,
    category: "Adventure",
    description: "Swim with sea lions, walk among giant tortoises, and see evolution in action."
  },
  {
    id: 21,
    city: "Antarctica",
    country: "Antarctica",
    image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1600&auto=format&fit=crop",
    price: "₹3,50,000",
    rating: 5.0,
    category: "Adventure",
    description: "The last frontier — penguin colonies, colossal icebergs, and the silence of eternity."
  },
];

const categories = ["All", "City", "Beach", "Nature", "Adventure"];

const categoryColors: Record<string, string> = {
  City:      "bg-blue-100 text-blue-700",
  Beach:     "bg-cyan-100 text-cyan-700",
  Nature:    "bg-green-100 text-green-700",
  Adventure: "bg-orange-100 text-orange-700",
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
};

const descVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, delay: 0.1 } },
};

export default function DestinationsPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [bookingDetails, setBookingDetails] = useState({
    originAirport: "BLR",
    travelDate: "",
    flightClass: "Economy",
    ticketCount: 1
  });

  const filteredDestinations = activeCategory === "All"
    ? destinations
    : destinations.filter(d => d.category === activeCategory);

  const handleExploreClick = (dest: Destination) => {
    setSelectedDestination(dest);
    setIsModalOpen(true);
  };

  const handleSearchDemoFlights = () => {
    if (!selectedDestination) return;
    if (!bookingDetails.originAirport) return;
    const params = new URLSearchParams();
    params.set("destination", selectedDestination.city);
    params.set("from", bookingDetails.originAirport);
    if (bookingDetails.travelDate) params.set("date", bookingDetails.travelDate);
    params.set("class", bookingDetails.flightClass);
    params.set("tickets", bookingDetails.ticketCount.toString());
    router.push(`/flights?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Header */}
      <div className="relative bg-[#0A1F44] text-white py-20 px-6 mb-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F44]/80 to-[#0A1F44]"></div>
        <div className="container mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight"
          >
            Explore the World
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-blue-200 text-lg max-w-2xl mx-auto"
          >
            {destinations.length} handpicked destinations across cities, beaches, wilderness, and beyond.
          </motion.p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="container mx-auto px-6 mb-10 flex justify-center gap-3 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`relative px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
              activeCategory === cat
                ? "bg-[#0A1F44] text-white shadow-lg shadow-blue-900/30 scale-105"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {activeCategory === cat && (
              <motion.span
                layoutId="activePill"
                className="absolute inset-0 rounded-full bg-[#0A1F44] -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Count */}
      <div className="container mx-auto px-6 mb-6">
        <p className="text-sm text-gray-400 font-medium">
          Showing <span className="font-bold text-gray-700">{filteredDestinations.length}</span> destination{filteredDestinations.length !== 1 ? "s" : ""}
          {activeCategory !== "All" && <> in <span className="font-bold text-blue-600">{activeCategory}</span></>}
        </p>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredDestinations.map((dest) => (
              <motion.div
                key={dest.id}
                variants={cardVariants}
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 20px 40px rgba(10,31,68,0.18)",
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm group cursor-pointer border border-gray-100"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.city}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Rating badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                    <Star size={11} className="text-yellow-500 fill-yellow-500" />
                    {dest.rating}
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${categoryColors[dest.category] ?? "bg-gray-100 text-gray-600"}`}>
                      {dest.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"></div>
                  {/* City name overlay */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold leading-tight">{dest.city}</h3>
                    <p className="flex items-center gap-1 text-xs font-medium text-gray-200 mt-0.5">
                      <MapPin size={11} /> {dest.country}
                    </p>
                  </div>
                </div>

                {/* Description — slides up on viewport entry */}
                <div className="p-5 overflow-hidden">
                  <motion.p
                    variants={descVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-5"
                  >
                    {dest.description}
                  </motion.p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Starting from</p>
                      <p className="text-lg font-extrabold text-[#0A1F44]">{dest.price}</p>
                    </div>
                    <button
                      onClick={() => handleExploreClick(dest)}
                      className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-colors shadow-lg shadow-orange-200 group-hover:scale-110 transform duration-200"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Flight Details Modal */}
      <AnimatePresence>
        {isModalOpen && selectedDestination && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              {/* Modal Header */}
              <div className="relative h-48">
                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.city}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-4 left-6 text-white">
                  <h2 className="text-3xl font-bold">{selectedDestination.city}</h2>
                  <p className="flex items-center gap-1 text-sm text-gray-200">
                    <MapPin size={14} /> {selectedDestination.country}
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5">
                {/* ── Origin Airport ── */}
                <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4">
                  <AirportSelect
                    label="Leaving From"
                    value={bookingDetails.originAirport}
                    onChange={(code) => setBookingDetails({ ...bookingDetails, originAirport: code })}
                    accentColor="blue"
                  />
                  <div className="mt-3 flex items-center gap-2 text-sm text-blue-700">
                    <MapPin size={14} className="text-blue-500" />
                    <span>Flying to:</span>
                    <span className="font-bold text-blue-900">{selectedDestination.city}, {selectedDestination.country}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar size={16} className="text-blue-600" /> Journey Date
                  </label>
                  <input
                    type="date"
                    value={bookingDetails.travelDate}
                    onChange={(e) => setBookingDetails({...bookingDetails, travelDate: e.target.value})}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Class</label>
                    <select
                      value={bookingDetails.flightClass}
                      onChange={(e) => setBookingDetails({...bookingDetails, flightClass: e.target.value})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                    >
                      <option value="Economy">Economy</option>
                      <option value="Business">Business</option>
                      <option value="First">First Class</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                      <Users size={16} className="text-blue-600" /> Tickets
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="9"
                      value={bookingDetails.ticketCount}
                      onChange={(e) => setBookingDetails({...bookingDetails, ticketCount: parseInt(e.target.value) || 1})}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-white border border-gray-300 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSearchDemoFlights}
                  disabled={!bookingDetails.originAirport}
                  className="flex-1 bg-[#FF7A00] hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
                >
                  Search Flights
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
