"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";

export default function SeatSelectionPage() {
  const { flightId } = useParams();
  const router = useRouter();
  const [seats, setSeats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [locking, setLocking] = useState(false);

  useEffect(() => {
    const fetchSeats = async () => {
      try {
        const res = await axios.get(`/api/flights/${flightId}/seats`);
        setSeats(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (flightId) fetchSeats();
  }, [flightId]);

  const toggleSeat = (seatId: string, status: string) => {
    if (status !== "available") return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleProceed = async () => {
     if (selectedSeats.length === 0) return;
     setLocking(true);
     try {
       // Get user ID from local storage or context (mocked here for simplicity, ideally from Auth Context)
       const userStr = localStorage.getItem("user");
       const user = userStr ? JSON.parse(userStr) : null;
       
       if (!user) {
         // Redirect to login with return url
         const returnUrl = `/book/${flightId}/seats`;
         router.push(`/auth/login?returnUrl=${encodeURIComponent(returnUrl)}`);
         return;
       }

       await axios.post("/api/seats/lock", {
         seatIds: selectedSeats,
         userId: user.id
       });

       // Navigate to Passenger Details
       router.push(`/book/${flightId}/passengers?seats=${selectedSeats.join(",")}`);

     } catch (error: any) {
        alert(error.response?.data?.message || "Failed to lock seats");
     } finally {
        setLocking(false);
     }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin" /></div>;

  // Group seats by row
  const rows: Record<number, any[]> = {};
  seats.forEach(seat => {
    if (!rows[seat.row]) rows[seat.row] = [];
    rows[seat.row].push(seat);
  });

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Select Seats</h1>
      
      <div className="bg-white p-6 rounded-lg shadow border mb-6 flex justify-center overflow-x-auto">
         <div className="flex flex-col gap-2">
            {Object.keys(rows).map(rowNum => (
                <div key={rowNum} className="flex gap-4 items-center">
                    <span className="w-6 text-center text-gray-400 text-sm">{rowNum}</span>
                    <div className="flex gap-2">
                        {rows[parseInt(rowNum)].map(seat => (
                            <button
                                key={seat._id}
                                disabled={seat.status !== 'available'}
                                onClick={() => toggleSeat(seat._id, seat.status)}
                                className={twMerge(
                                    "w-10 h-10 rounded border text-xs font-semibold flex items-center justify-center transition",
                                    seat.status === 'available' ? "bg-white border-green-500 hover:bg-green-50 text-green-700" : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200",
                                    selectedSeats.includes(seat._id) && "bg-green-600 text-white border-green-600 hover:bg-green-700"
                                )}
                            >
                                {seat.col}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
         </div>
      </div>

      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
          <div>
              <p className="text-gray-600">Selected Seats: <span className="font-bold text-black">{selectedSeats.length}</span></p>
          </div>
          <button 
             onClick={handleProceed}
             disabled={selectedSeats.length === 0 || locking}
             className="bg-blue-600 text-white px-6 py-2 rounded disabled:opacity-50 hover:bg-blue-700 transition"
          >
             {locking ? "Locking..." : "Proceed to Passengers"}
          </button>
      </div>
    </div>
  );
}
