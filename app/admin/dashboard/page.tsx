"use client";
import React from "react";
import Link from "next/link";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [12000, 19000, 3000, 5000, 2000, 3000],
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Monthly Revenue",
      },
    },
  };

  return (
    <div className="container mx-auto p-8">
       <div className="flex justify-between items-center mb-8">
           <h1 className="text-3xl font-bold">Admin Dashboard</h1>
           <Link 
             href="/admin/flights/create"
             className="bg-blue-600 text-white px-4 py-2 rounded"
           >
             Add Flight
           </Link>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
           <div className="bg-white p-6 rounded shadow">
               <h2 className="text-xl font-bold mb-4">Analytics</h2>
               <Bar options={options} data={data} />
           </div>
           
           <div className="bg-white p-6 rounded shadow">
               <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>
               <p className="text-gray-500">Implement booking list fetch here...</p>
           </div>
       </div>
    </div>
  );
}
