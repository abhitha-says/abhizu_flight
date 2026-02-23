"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchBookings = async () => {
       const userStr = localStorage.getItem("user");
       const user = userStr ? JSON.parse(userStr) : null;
       if (!user) { router.push("/auth/login"); return; }
       
       try {
         // Need endpoint to get user bookings. 
         // Assuming GET /api/bookings?userId=...
         const res = await axios.get(`/api/bookings/user/${user.id}`);
         setBookings(res.data);
       } catch (error) {
         console.error(error);
       } finally {
         setLoading(false);
       }
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="container mx-auto p-8 max-w-5xl">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
      
      {bookings.length === 0 ? (
          <p>No bookings found.</p>
      ) : (
          <div className="space-y-4">
              {bookings.map(booking => (
                  <div key={booking._id} className="bg-white p-6 rounded shadow border flex justify-between items-center">
                      <div>
                          <p className="font-bold text-lg">{booking.flight.flightNumber}</p>
                          <p className="text-gray-500">{new Date(booking.flight.departureTime).toDateString()}</p>
                          <p className="text-sm">{booking.flight.source} → {booking.flight.destination}</p>
                      </div>
                      <div className="text-right">
                          <p className="font-mono text-xl">{booking.pnr}</p>
                          <span className={`px-2 py-1 rounded text-xs ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {booking.status}
                          </span>
                          {booking.status === 'Confirmed' && (
                              <button 
                                onClick={() => router.push(`/ticket/${booking._id}`)}
                                className="block mt-2 text-blue-600 text-sm hover:underline"
                              >
                                View Ticket
                              </button>
                          )}
                      </div>
                  </div>
              ))}
          </div>
      )}
    </div>
  );
}
