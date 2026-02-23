"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Plane, ArrowRight, Star, X, Calendar, Users, HeartHandshake } from "lucide-react";
import AirportSelect from "@/components/AirportSelect";

interface SpiritualDestination {
  id: number;
  name: string;
  city: string;
  nearestAirport: string;
  category: string;
  subCategory?: string;
  description: string;
  imageUrl: string;
  avgFlightCost?: number;
  bestTime?: string;
  crowdLevel?: "Low" | "Moderate" | "High" | "Very High";
}

const spiritualDestinations: SpiritualDestination[] = [
  // 12 Jyotirlingas
  {
    id: 1,
    name: "Somnath Jyotirlinga",
    city: "Veraval, Gujarat",
    nearestAirport: "RAJ",
    category: "Jyotirlinga",
    description: "The first among the twelve Aadi Jyotirlingas of India.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1691030925115-a053aaacc7a1?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: "Mallikarjuna Jyotirlinga",
    city: "Srisailam, Andhra Pradesh",
    nearestAirport: "HYD",
    category: "Jyotirlinga",
    description: "Located on the Shri Sailam Mountain by the banks of Krishna River.",
    imageUrl: "https://www.travelshrine.com/wp-content/uploads/2025/03/Mallikarjuna-Temple.jpeg"
  },
  {
    id: 3,
    name: "Mahakaleshwar Jyotirlinga",
    city: "Ujjain, Madhya Pradesh",
    nearestAirport: "IDR",
    category: "Jyotirlinga",
    description: "Famous for the Bhasma Aarti and being the only south-facing Jyotirlinga.",
    imageUrl: "https://images.unsplash.com/photo-1658730487395-dcc99f5d997c?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    name: "Omkareshwar Jyotirlinga",
    city: "Khandwa, Madhya Pradesh",
    nearestAirport: "IDR",
    category: "Jyotirlinga",
    description: "Located on an island shaped like the Hindu symbol 'Om'.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1661963629241-52c812d5c7f8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    name: "Kedarnath Jyotirlinga",
    city: "Rudraprayag, Uttarakhand",
    nearestAirport: "DED",
    category: "Jyotirlinga",
    description: "Highest of the 12 Jyotirlingas, located in the Himalayas.",
    imageUrl: "https://images.unsplash.com/photo-1712733900711-d0b929d0d7cc?q=80&w=677&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 6,
    name: "Bhimashankar Jyotirlinga",
    city: "Pune, Maharashtra",
    nearestAirport: "PNQ",
    category: "Jyotirlinga",
    description: "Situated in the Sahyadri hills, source of the Bhima river.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1678853634436-f3ec577b618d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 7,
    name: "Kashi Vishwanath",
    city: "Varanasi, Uttar Pradesh",
    nearestAirport: "VNS",
    category: "Jyotirlinga",
    description: "The holiest of Shiva temples, located on the banks of the Ganges.",
    imageUrl: "https://images.unsplash.com/photo-1728272355917-f41c61fe9842?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 8,
    name: "Trimbakeshwar Jyotirlinga",
    city: "Nashik, Maharashtra",
    nearestAirport: "ISK",
    category: "Jyotirlinga",
    description: "Unique for its three faces embodying Lord Brahma, Vishnu, and Rudra.",
    imageUrl: "https://www.templewalks.com/wp-content/uploads/2025/08/trimbakeshwar-shiva-temple-.png"
  },
  {
    id: 9,
    name: "Vaidyanath Jyotirlinga",
    city: "Deoghar, Jharkhand",
    nearestAirport: "DGH",
    category: "Jyotirlinga",
    description: "Also known as Baba Baidyanath Dham, a revered Shakti Peeth.",
    imageUrl: "https://images.unsplash.com/photo-1660463835177-bc6329055a6d?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 10,
    name: "Nageshwar Jyotirlinga",
    city: "Dwarka, Gujarat",
    nearestAirport: "JGA",
    category: "Jyotirlinga",
    description: "Believed to protect from all types of poison.",
    imageUrl: "https://www.gujarattourism.com/content/dam/gujrattourism/images/religious-sites/nageshwar-jyotirlinga/Nageshwar-Jyotirlinga-Banner.jpg"
  },
  {
    id: 11,
    name: "Rameshwaram Jyotirlinga",
    city: "Rameshwaram, Tamil Nadu",
    nearestAirport: "IXM",
    category: "Jyotirlinga",
    description: "Established by Lord Rama before crossing the bridge to Lanka.",
    imageUrl: "https://images.unsplash.com/photo-1706932642959-97cdde19ef0b?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 12,
    name: "Grishneshwar Jyotirlinga",
    city: "Aurangabad, Maharashtra",
    nearestAirport: "IXU",
    category: "Jyotirlinga",
    description: "Located near the Ellora caves, the last of the 12 Jyotirlingas.",
    imageUrl: "https://astitvaagro.in/wp-content/uploads/2025/06/GHRUNESHWAR-TEMPLE.jpg"
  },
  // Other Spiritual Destinations
  {
    id: 13,
    name: "Vrindavan & Mathura",
    city: "Mathura, Uttar Pradesh",
    nearestAirport: "DEL",
    category: "Krishna Circuit",
    description: "The playground of Lord Krishna's childhood and youth.",
    imageUrl: "https://images.unsplash.com/photo-1662376107358-21296a9234f1?q=80&w=1526&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 14,
    name: "Ayodhya Ram Mandir",
    city: "Ayodhya, Uttar Pradesh",
    nearestAirport: "AYJ",
    category: "Other",
    description: "The birthplace of Lord Rama and the grand Ram Janmabhoomi temple.",
    imageUrl: "https://images.unsplash.com/photo-1726501604891-19fb7f7cd37b?q=80&w=1475&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 15,
    name: "Jagannath Puri",
    city: "Puri, Odisha",
    nearestAirport: "BBI",
    category: "Char Dham",
    description: "Famous for the annual Rath Yatra and the Jagannath Temple.",
    imageUrl: "https://images.unsplash.com/photo-1706790574525-d218c4c52b5c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 16,
    name: "Dwarkadhish Temple",
    city: "Dwarka, Gujarat",
    nearestAirport: "JGA",
    category: "Char Dham",
    description: "The ancient kingdom of Lord Krishna submerged in the sea.",
    imageUrl: "https://www.daiwikhotels.com/wp-content/uploads/2024/07/Dwarkadish-temple-2.jpg"
  },
  {
    id: 17,
    name: "Tirupati Balaji",
    city: "Tirumala, Andhra Pradesh",
    nearestAirport: "TIR",
    category: "Other",
    description: "The richest temple in the world, dedicated to Lord Venkateswara.",
    imageUrl: "https://images.unsplash.com/photo-1741003411268-2462dd845d26?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    avgFlightCost: 5200,
    bestTime: "Oct – Mar",
    crowdLevel: "Very High"
  },
  {
    id: 18,
    name: "Haridwar",
    city: "Haridwar, Uttarakhand",
    nearestAirport: "DED",
    category: "Holy Cities",
    subCategory: "Holy Cities",
    description: "The Gateway to the Gods — where the Ganges descends from the Himalayas to the plains.",
    imageUrl: "https://images.unsplash.com/photo-1511754863001-18d44abd0a93?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    avgFlightCost: 5500,
    bestTime: "Feb – Apr, Sep – Nov",
    crowdLevel: "High"
  },
  {
    id: 19,
    name: "Mathura",
    city: "Mathura, Uttar Pradesh",
    nearestAirport: "AGR",
    category: "Krishna Circuit",
    subCategory: "Krishna Circuit",
    description: "The sacred birthplace of Lord Krishna on the banks of the Yamuna — a city of eternal devotion.",
    imageUrl: "https://images.unsplash.com/photo-1661096143891-82d6d72700fc?q=80&w=1373&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    avgFlightCost: 4200,
    bestTime: "Oct – Mar (Janmashtami: Aug)",
    crowdLevel: "Very High"
  },
  {
    id: 20,
    name: "Shirdi",
    city: "Shirdi, Maharashtra",
    nearestAirport: "SAG",
    category: "Saints",
    subCategory: "Saints",
    description: "The home of the beloved saint Sai Baba — a place where faith transcends all boundaries.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1676196138129-0f51095eb6f5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    avgFlightCost: 6800,
    bestTime: "Nov – Mar",
    crowdLevel: "High"
  },
  {
    id: 21,
    name: "Pushkar",
    city: "Pushkar, Rajasthan",
    nearestAirport: "KQH",
    category: "Holy Cities",
    subCategory: "Holy Cities",
    description: "Home to one of the world's only Brahma temples and a pristine sacred lake.",
    imageUrl: "https://images.unsplash.com/photo-1715168931029-2949161ee406?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    avgFlightCost: 5000,
    bestTime: "Oct – Mar (Pushkar Fair: Nov)",
    crowdLevel: "Very High"
  },
];

const categories = ["All", "Jyotirlinga", "Char Dham", "Krishna Circuit", "Holy Cities", "Saints", "Other"];

export default function SpiritualJourneysPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeDestination, setActiveDestination] = useState<SpiritualDestination | null>(null);
  const [bookingConfig, setBookingConfig] = useState({
    originAirport: "BLR",
    departure: "",
    returnDate: "",
    flightClass: "Economy",
    travelers: 2,
    specialRequest: ""
  });

  const openBookingModal = (dest: SpiritualDestination) => {
    setActiveDestination(dest);
    setIsModalOpen(true);
  };

  const handleSearchFlights = () => {
    if (!activeDestination) return;
    
    if (!bookingConfig.departure || !bookingConfig.returnDate) {
      alert("Please select your travel dates to proceed.");
      return;
    }
    if (!bookingConfig.originAirport) {
      alert("Please select your departure city.");
      return;
    }

    const params = new URLSearchParams();
    params.set("to", activeDestination.name);
    params.set("airport", activeDestination.nearestAirport);
    params.set("from", bookingConfig.originAirport);
    params.set("depart", bookingConfig.departure);
    params.set("return", bookingConfig.returnDate);
    params.set("class", bookingConfig.flightClass);
    params.set("travelers", bookingConfig.travelers.toString());
    
    router.push(`/flights/results?${params.toString()}`);
  };

  const filteredDestinations = activeCategory === "All"
    ? spiritualDestinations
    : spiritualDestinations.filter(d => d.category === activeCategory);

  // Parallax scroll effect for hero
  const heroRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Parallax: video moves at 40% the scroll speed of the page
  const videoParallax = scrollY * 0.4;

  return (
    <div className="min-h-screen bg-orange-50 font-sans pb-20">

      {/* ── Flicker keyframe injected once ── */}
      <style>{`
        @keyframes flicker {
          0%, 100% { text-shadow: 0 0 12px #ff7a00, 0 0 24px #ff7a00; }
          25%       { text-shadow: 0 0 6px  #ffa500, 0 0 14px #ffa500; }
          50%       { text-shadow: 0 0 20px #ff7a00, 0 0 40px #ffd700; }
          75%       { text-shadow: 0 0 8px  #ffa500, 0 0 18px #ffa500; }
        }
        .flicker-text { animation: flicker 3s ease-in-out infinite; }
      `}</style>

      {/* ── Hero Section ── */}
      <section
        ref={heroRef}
        className="relative h-[600px] flex items-center justify-center text-center text-white overflow-hidden"
      >
        {/* Background temple image with parallax & Ken Burns effect */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.0 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          style={{ y: videoParallax }} // Parallax effect
        >
          <img
            src="https://cdn.magicdecor.in/com/2024/06/20144651/Kashi-Nagri-Banaras-Bliss-Wallpaper-Mural-for-Wall-710x488.jpg"
            alt="Spiritual Journeys - Kashi Nagri Banaras Bliss"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 backdrop-blur-[2px]" />
          
          {/* Bottom mask for smooth transition */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-orange-50 to-transparent" />
        </motion.div>

        {/* Foreground text */}
        <div className="relative z-20 container mx-auto px-4 mt-16">
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap');
            .spiritual-title {
              font-family: 'Playfair Display', serif;
              color: #FFD700;
              text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
            }
          `}</style>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4 spiritual-title drop-shadow-lg">
              Spiritual Journeys
            </h1>
            <p className="text-lg md:text-2xl text-orange-100 max-w-2xl mx-auto mb-8 font-light italic drop-shadow">
              "Discover the divine. Reconnect with your soul. Embark on a pilgrimage to India's most sacred destinations."
            </p>

            {/* Destination count pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, type: "spring" }}
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold px-5 py-2 rounded-full"
            >
              <Star size={14} fill="currentColor" className="text-amber-400" />
              {spiritualDestinations.length} Sacred Destinations across India
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade into page background */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-orange-50 to-transparent z-20" />
      </section>

      {/* Filter Bar */}
      <section className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm border-b border-orange-100 py-4">
        <div className="container mx-auto px-4 overflow-x-auto">
          <div className="flex gap-3 md:justify-center min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md transform scale-105"
                    : "bg-orange-50 text-orange-800 hover:bg-orange-100 border border-orange-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg border-2 border-orange-100 overflow-hidden group hover:border-orange-300 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={dest.imageUrl} 
                  alt={dest.name} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute bottom-4 left-4 right-4 z-20 text-white">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="bg-orange-500 text-xs font-bold px-2 py-0.5 rounded text-white flex items-center gap-1">
                        <Star size={10} fill="white" /> {dest.category}
                    </span>
                    {dest.crowdLevel && (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                        dest.crowdLevel === "Very High"
                          ? "bg-red-500 text-white"
                          : dest.crowdLevel === "High"
                          ? "bg-amber-500 text-white"
                          : dest.crowdLevel === "Moderate"
                          ? "bg-yellow-400 text-gray-900"
                          : "bg-green-500 text-white"
                      }`}>
                        👥 {dest.crowdLevel} Crowd
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold leading-tight">{dest.name}</h3>
                  <div className="flex items-center gap-1 text-orange-200 text-sm mt-1">
                    <MapPin size={14} />
                    {dest.city}
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-gray-600 mb-6 italic border-l-4 border-orange-300 pl-4 py-1 bg-orange-50/50">
                  "{dest.description}"
                </p>
                
                <div className="mt-auto">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Nearest Airport</span>
                      <span className="font-bold text-gray-800 flex items-center gap-2">
                          <Plane size={16} className="text-orange-500" />
                          {dest.nearestAirport}
                      </span>
                    </div>
                    {dest.avgFlightCost && (
                      <div className="flex flex-col ml-auto text-right">
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Avg. Flight</span>
                        <span className="font-bold text-orange-600">₹{dest.avgFlightCost.toLocaleString("en-IN")}</span>
                      </div>
                    )}
                  </div>

                  {dest.bestTime && (
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 bg-orange-50 rounded-lg px-3 py-1.5 border border-orange-100">
                      <span>🗓️</span>
                      <span><span className="font-semibold text-orange-700">Best Time:</span> {dest.bestTime}</span>
                    </div>
                  )}

                  <button 
                    onClick={() => openBookingModal(dest)}
                    className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    Book Round Trip <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Flight Booking Configuration Modal */}
      <AnimatePresence>
        {isModalOpen && activeDestination && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative"
            >
              {/* Header with Image */}
              <div className="relative h-40">
                <img 
                  src={activeDestination.imageUrl} 
                  alt={activeDestination.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-6 left-8 text-white">
                  <p className="text-orange-300 font-medium text-sm mb-1 uppercase tracking-wide">Plan your pilgrimage to</p>
                  <h2 className="text-3xl font-bold font-serif">{activeDestination.name}</h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">

                {/* ── Origin Airport ── */}
                <div className="bg-orange-50/60 border border-orange-100 rounded-2xl p-4">
                  <AirportSelect
                    label="Leaving From"
                    value={bookingConfig.originAirport}
                    onChange={(code) => setBookingConfig({ ...bookingConfig, originAirport: code })}
                    excludeCode={activeDestination?.nearestAirport}
                    accentColor="orange"
                  />
                  {/* Destination chip — read-only reminder */}
                  <div className="mt-3 flex items-center gap-2 text-sm text-orange-700">
                    <Plane size={14} className="text-orange-500" />
                    <span>Flying to:</span>
                    <span className="font-bold bg-orange-500 text-white px-2 py-0.5 rounded-md text-xs">
                      {activeDestination?.nearestAirport}
                    </span>
                    <span className="text-gray-500 truncate">{activeDestination?.city}</span>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                      <Calendar size={16} className="text-orange-500" /> Departure Date
                    </label>
                    <input 
                      type="date" 
                      value={bookingConfig.departure}
                      onChange={(e) => setBookingConfig({...bookingConfig, departure: e.target.value})}
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                       <Calendar size={16} className="text-orange-500" /> Return Date
                    </label>
                    <input 
                      type="date" 
                      value={bookingConfig.returnDate}
                      onChange={(e) => setBookingConfig({...bookingConfig, returnDate: e.target.value})}
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Class & Travelers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Travel Class</label>
                    <div className="relative">
                      <select 
                        value={bookingConfig.flightClass}
                        onChange={(e) => setBookingConfig({...bookingConfig, flightClass: e.target.value})}
                        className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none appearance-none transition-all"
                      >
                        <option value="Economy">Economy</option>
                        <option value="Premium Economy">Premium Economy</option>
                        <option value="Business">Business Class</option>
                        <option value="First">First Class</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <ArrowRight size={14} className="rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                      <Users size={16} className="text-orange-500" /> Travelers
                    </label>
                    <div className="flex items-center border border-gray-200 bg-gray-50 rounded-xl p-1">
                      <button 
                        onClick={() => setBookingConfig(prev => ({...prev, travelers: Math.max(1, prev.travelers - 1)}))}
                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-white hover:shadow-sm rounded-lg transition-all font-bold text-lg"
                      >
                        -
                      </button>
                      <input 
                        type="number" 
                        min="1"
                        max="9"
                        readOnly
                        value={bookingConfig.travelers}
                        className="flex-1 text-center bg-transparent font-bold text-gray-800 outline-none"
                      />
                      <button 
                        onClick={() => setBookingConfig(prev => ({...prev, travelers: Math.min(9, prev.travelers + 1)}))}
                        className="w-10 h-10 flex items-center justify-center text-orange-600 hover:bg-white hover:shadow-sm rounded-lg transition-all font-bold text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Special Request */}
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                      <HeartHandshake size={16} className="text-orange-500" /> Special Assistance
                   </label>
                   <textarea 
                      placeholder="E.g., Wheelchair assistance, Senior citizen support, Temple transfer..."
                      value={bookingConfig.specialRequest}
                      onChange={(e) => setBookingConfig({...bookingConfig, specialRequest: e.target.value})}
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 h-24 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none text-sm"
                   />
                </div>

              </div>

              {/* Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSearchFlights}
                  disabled={!bookingConfig.originAirport || !bookingConfig.departure || !bookingConfig.returnDate}
                  className="flex-[2] px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl font-bold shadow-lg shadow-orange-200 transition-all transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
                >
                  Search Flights <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
