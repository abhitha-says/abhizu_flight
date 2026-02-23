"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Loader2 } from "lucide-react";

export default function FlightDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [flight, setFlight] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const res = await axios.get(`/api/flights/${id}`);
        setFlight(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchFlight();
  }, [id]);

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin" /></div>;
  if (!flight) return <div className="p-10 text-center">Flight not found</div>;

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-blue-900 text-white p-6">
          <h1 className="text-3xl font-bold">{flight.flightNumber}</h1>
          <p>{flight.source} to {flight.destination}</p>
        </div>
        
        <div className="p-8">
            <h2 className="text-xl font-semibold mb-4">Flight Details</h2>
            <div className="grid grid-cols-2 gap-6 text-gray-700">
                <div>
                   <p className="text-sm text-gray-500">Departure</p>
                   <p className="text-lg font-medium">{new Date(flight.departureTime).toLocaleString()}</p>
                </div>
                <div>
                   <p className="text-sm text-gray-500">Arrival</p>
                   <p className="text-lg font-medium">{new Date(flight.arrivalTime).toLocaleString()}</p>
                </div>
                <div>
                   <p className="text-sm text-gray-500">Duration</p>
                   <p className="text-lg font-medium">{flight.duration} mins</p>
                </div>
                <div>
                   <p className="text-sm text-gray-500">Aircraft</p>
                   <p className="text-lg font-medium">{flight.aircraft?.modelName}</p>
                </div>
            </div>

            <div className="mt-8 border-t pt-6 flex justify-between items-center">
                <div>
                    <p className="text-sm text-gray-500">Total Price</p>
                    <p className="text-3xl font-bold text-blue-800">₹{flight.basePrice}</p>
                </div>
                <button 
                  onClick={() => router.push(`/book/${id}/seats`)}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-green-700 transition"
                >
                    Select Seats
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}
