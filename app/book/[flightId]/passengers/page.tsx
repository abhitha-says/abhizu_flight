"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import axios from "axios";
import { Loader2 } from "lucide-react";

export default function PassengerPage() {
  const { flightId } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const seatIds = searchParams.get("seats")?.split(",") || [];
  
  const [loading, setLoading] = useState(false); // Init false
  const [totalPrice, setTotalPrice] = useState(0);

  const { register, control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      passengers: seatIds.map(() => ({
        firstName: "",
        lastName: "",
        age: "",
        gender: "Male"
      })),
      contactEmail: "",
      contactPhone: ""
    }
  });

  const { fields } = useFieldArray({
    control,
    name: "passengers"
  });

  // Calculate price (Mocked logic, ideally fetch from server validation)
  // Assuming base price * count for now.
  // In real app, fetch seat prices.
  
  useEffect(() => {
     // Fetch flight price or seat price
     // Skipping for brevity, assuming fixed 5000 per seat.
     setTotalPrice(seatIds.length * 5000); 
  }, [seatIds]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
        const userStr = localStorage.getItem("user");
        const user = userStr ? JSON.parse(userStr) : null;
        if (!user) { router.push("/auth/login"); return; }

        const payload = {
            userId: user.id,
            flightId,
            seatIds,
            totalAmount: totalPrice,
            contactEmail: data.contactEmail,
            contactPhone: data.contactPhone,
            passengers: data.passengers.map((p: any, index: number) => ({
                ...p,
                seatId: seatIds[index] // Map passenger to seat implicitly
            }))
        };

        const res = await axios.post("/api/bookings", payload);
        const { bookingId } = res.data;
        
        // Redirect to Payment
        router.push(`/payment/${bookingId}`);

    } catch (error) {
        console.error(error);
        alert("Booking failed");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Passenger Details</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow border">
            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm mb-1">Email</label>
                    <input {...register("contactEmail", { required: true })} className="w-full border p-2 rounded" />
                </div>
                <div>
                    <label className="block text-sm mb-1">Phone</label>
                    <input {...register("contactPhone", { required: true })} className="w-full border p-2 rounded" />
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
            <h2 className="text-lg font-semibold mb-4">Travelers</h2>
            {fields.map((field, index) => (
                <div key={field.id} className="mb-6 pb-6 border-b last:border-0 last:mb-0 last:pb-0">
                    <h3 className="text-sm font-medium bg-gray-100 p-2 rounded mb-3">Passenger {index + 1} (Seat {seatIds[index]})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="col-span-1 md:col-span-1">
                             <label className="block text-xs mb-1">First Name</label>
                             <input {...register(`passengers.${index}.firstName` as const, { required: true })} className="w-full border p-2 rounded" />
                        </div>
                        <div className="col-span-1 md:col-span-1">
                             <label className="block text-xs mb-1">Last Name</label>
                             <input {...register(`passengers.${index}.lastName` as const, { required: true })} className="w-full border p-2 rounded" />
                        </div>
                        <div className="col-span-1">
                             <label className="block text-xs mb-1">Age</label>
                             <input type="number" {...register(`passengers.${index}.age` as const, { required: true })} className="w-full border p-2 rounded" />
                        </div>
                        <div className="col-span-1">
                             <label className="block text-xs mb-1">Gender</label>
                             <select {...register(`passengers.${index}.gender` as const)} className="w-full border p-2 rounded">
                                 <option>Male</option>
                                 <option>Female</option>
                                 <option>Other</option>
                             </select>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="flex justify-between items-center bg-blue-50 p-4 rounded-lg border border-blue-100">
             <div>
                 <p className="text-sm">Total Amount</p>
                 <p className="text-2xl font-bold text-blue-800">₹{totalPrice}</p>
             </div>
             <button 
                type="submit" 
                disabled={loading}
                className="bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 font-bold"
             >
                {loading ? <Loader2 className="animate-spin" /> : "Proceed to Payment"}
             </button>
        </div>
      </form>
    </div>
  );
}
