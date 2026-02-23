"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { airports } from "@/data/airports";

interface SearchData {
  source: string;
  destination: string;
  date: string;
  passengers: number;
  classType: string;
}

export default function SearchForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SearchData>({
      defaultValues: {
          passengers: 1,
          classType: "Economy"
      }
  });

  const onSubmit = async (data: SearchData) => {
    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const params = new URLSearchParams();
    params.set("source", data.source);
    params.set("destination", data.destination);
    params.set("date", data.date);
    params.set("passengers", data.passengers?.toString() || "1");
    params.set("classType", data.classType || "Economy");
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-2xl relative z-30">
        <h2 className="text-xl font-bold text-white mb-6">Flight Search</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="text-left grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Row 1 */}
        <div className="md:col-span-1">
          <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1">From</label>
          <div className="relative">
              <select
                {...register("source", { required: "Required" })}
                className="w-full h-12 px-4 bg-white/90 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 font-medium appearance-none"
              >
                <option value="">Select Origin</option>
                {airports.sort((a, b) => a.city.localeCompare(b.city)).map((airport) => (
                  <option key={airport.code} value={airport.city}>
                    {airport.city} ({airport.code}) - {airport.name}
                  </option>
                ))}
              </select>
          </div>
          {errors.source && <span className="text-red-500 text-xs mt-1">{errors.source.message}</span>}
        </div>
        
        <div className="md:col-span-1">
          <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1">To</label>
           <div className="relative">
              <select
                {...register("destination", { required: "Required" })}
                className="w-full h-12 px-4 bg-white/90 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 font-medium appearance-none"
              >
                <option value="">Select Destination</option>
                {airports.sort((a, b) => a.city.localeCompare(b.city)).map((airport) => (
                  <option key={airport.code} value={airport.city}>
                    {airport.city} ({airport.code}) - {airport.name}
                  </option>
                ))}
              </select>
           </div>
          {errors.destination && <span className="text-red-500 text-xs mt-1">{errors.destination.message}</span>}
        </div>

        {/* Row 2 */}
        <div className="md:col-span-1">
          <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1">Departure Date</label>
          <input
            type="date"
            {...register("date", { required: "Required" })}
            className="w-full h-12 px-4 bg-white/90 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 font-medium"
          />
          {errors.date && <span className="text-red-500 text-xs mt-1">{errors.date.message}</span>}
        </div>

        <div className="md:col-span-1 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1">Passengers</label>
            <select
                {...register("passengers")}
                className="w-full h-12 px-4 bg-white/90 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 font-medium"
            >
                {[1, 2, 3, 4, 5, 6].map(num => <option key={num} value={num}>{num}</option>)}
            </select>
          </div>
          <div>
             <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-1">Class</label>
            <select
                {...register("classType")}
                className="w-full h-12 px-4 bg-white/90 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 font-medium"
            >
                <option value="Economy">Economy</option>
                <option value="Business">Business</option>
                <option value="First">First</option>
            </select>
          </div>
        </div>

        {/* Row 3 - Button */}
        <div className="md:col-span-2 mt-4">
            <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full h-12 bg-orange-500 text-white rounded-full hover:bg-orange-600 flex justify-center items-center gap-2 font-bold transition-all shadow-lg hover:shadow-xl ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
            {isSubmitting ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : <Search size={20} />} 
            {isSubmitting ? 'Searching...' : 'Search Flights'}
            </button>
        </div>
      </form>
    </div>
  );
}
