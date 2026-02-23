"use client";
import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function CreateFlightPage() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();

  const onSubmit = async (data: any) => {
    try {
      // Need to fetch/create aircraft first or select one.
      // For demo, I'll need an aircraft ID.
      // I'll add an Input for Aircraft ID or model.
      // Ideally Select from list.
      // I'll just ask for manually encoded ID or assume Backend handles it?
      // No, backend requires aircraft ID.
      
      // I'll create an Aircraft on the fly or fetch existing.
      // Checking prompt: "Admin Panel APIs - Add route".
      
      const token = localStorage.getItem("token");
      await axios.post("/api/admin/flights", data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Flight added!");
      router.push("/admin/dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to add flight");
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Add New Flight</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded shadow">
         <div>
            <label className="block mb-1">Flight Number</label>
            <input {...register("flightNumber", { required: true })} className="w-full border p-2 rounded" placeholder="AI-101" />
         </div>
         <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block mb-1">Source</label>
                <input {...register("source", { required: true })} className="w-full border p-2 rounded" placeholder="DEL" />
             </div>
             <div>
                <label className="block mb-1">Destination</label>
                <input {...register("destination", { required: true })} className="w-full border p-2 rounded" placeholder="BOM" />
             </div>
         </div>
         <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block mb-1">Departure Time</label>
                <input type="datetime-local" {...register("departureTime", { required: true })} className="w-full border p-2 rounded" />
             </div>
             <div>
                <label className="block mb-1">Arrival Time</label>
                <input type="datetime-local" {...register("arrivalTime", { required: true })} className="w-full border p-2 rounded" />
             </div>
         </div>
         <div>
            <label className="block mb-1">Duration (mins)</label>
            <input type="number" {...register("duration", { required: true })} className="w-full border p-2 rounded" />
         </div>
         <div>
            <label className="block mb-1">Base Price</label>
            <input type="number" {...register("basePrice", { required: true })} className="w-full border p-2 rounded" />
         </div>
         
         <div>
            <label className="block mb-1">Aircraft ID</label>
            <input {...register("aircraftId", { required: true })} className="w-full border p-2 rounded" placeholder="ObjId" />
            <p className="text-xs text-gray-400">Please provide a valid Aircraft Object ID</p>
         </div>

         <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Create Flight</button>
      </form>
    </div>
  );
}
