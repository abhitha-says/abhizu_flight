import SearchForm from "@/components/SearchForm";
import OffersSection from "@/components/OffersSection";
import CloudParallax from "@/components/CloudParallax";
import { Plane, Tag, Clock, ShieldCheck, Map, CreditCard } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#F3F5F9]">
      {/* Hero Section */}
      <div className="relative min-h-[800px] w-full bg-[#000510] pb-20 flex flex-col justify-center items-center text-center">
        {/* Background Overlay / Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-10 w-full h-full"></div>
          {/* Cockpit / Sky View Image */}
          <div className="h-full w-full bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        </div>
        
        <CloudParallax />

        <div className="container mx-auto px-6 relative z-20 flex flex-col items-center">
          <div className="max-w-4xl text-white mb-10">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 drop-shadow-lg">
              Book Flights Smarter <br/>
              <span className="text-orange-500">with AI Pricing</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md font-light">
              Experience the future of travel with real-time tracking, instant booking, and seamless payments.
            </p>
          </div>
          
          <div className="w-full max-w-5xl">
             <SearchForm />
          </div>
        </div>
      </div>


      <OffersSection />
      {/* Stats Section */}
      <section className="container mx-auto py-12 px-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Left: How it works cards */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 uppercase tracking-wider">How It Works</h2>
                <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-6">
                   <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">1</div>
                   <div>
                       <h3 className="font-bold text-lg">Search Flights</h3>
                       <p className="text-gray-500 text-sm">Choose your origin, destination & dates</p>
                   </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-6">
                   <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">2</div>
                   <div>
                       <h3 className="font-bold text-lg">Select Seats</h3>
                       <p className="text-gray-500 text-sm">Pick your preferred comfort level</p>
                   </div>
                </div>
                 <div className="bg-[#0A1F44] p-6 rounded-2xl shadow-lg flex items-center gap-6 text-white">
                   <div className="h-12 w-12 bg-white/20 rounded-full flex items-center justify-center font-bold">3</div>
                   <div>
                       <h3 className="font-bold text-lg">Book & Fly</h3>
                       <p className="text-gray-300 text-sm">Instant confirmation & tickets</p>
                   </div>
                   <button className="ml-auto bg-white text-[#0A1F44] px-4 py-2 rounded-lg font-bold text-sm">Go</button>
                </div>
            </div>

            {/* Right: Stats & Offers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm">
                    <h3 className="text-gray-500 text-sm font-medium mb-4">WHY ABHIZU</h3>
                    <div className="mb-6">
                        <p className="text-4xl font-bold text-[#0A1F44]">1M+</p>
                        <p className="text-gray-600">Travelers</p>
                    </div>
                     <div>
                        <p className="text-4xl font-bold text-[#0A1F44]">500+</p>
                        <p className="text-gray-600">Routes</p>
                    </div>
                </div>

                 <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col justify-between">
                    <div>
                         <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">OFFERS</span>
                         <h3 className="text-xl font-bold mt-4 text-gray-800">Special Promotion</h3>
                    </div>
                    <div className="mt-6 flex items-end justify-between">
                         <span className="text-4xl font-bold text-orange-500">20%</span>
                         <span className="text-sm text-gray-500">off on first booking</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Explore Banner */}
      <section className="container mx-auto px-6 mb-20">
        <div className="bg-gradient-to-r from-blue-900 to-[#0A1F44] rounded-3xl p-12 text-center text-white relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to explore the world?</h2>
              <p className="text-blue-200 mb-8 max-w-2xl mx-auto text-lg">
                Discover popular destinations and hidden gems with our curated travel guide.
              </p>
              <a href="/destinations" className="inline-block bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                View Destinations
              </a>
           </div>
           
           {/* Decorative Circles */}
           <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
      </section>
    </div>
  );
}
