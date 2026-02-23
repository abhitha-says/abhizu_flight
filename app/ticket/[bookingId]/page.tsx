"use client";
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { Loader2, Download, Printer } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function TicketPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const ticketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        // Assume GET /api/bookings/[id] implemented
        // I need to implement GET /api/bookings/[id] !!!
        const res = await axios.get(`/api/bookings/${bookingId}`);
        setBooking(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (bookingId) fetchBooking();
  }, [bookingId]);

  const downloadPDF = async () => {
    if (!ticketRef.current) return;
    
    try {
        const canvas = await html2canvas(ticketRef.current, {
            scale: 2, // Higher resolution
            useCORS: true,
            logging: false,
            backgroundColor: "#ffffff"
        });

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4"
        });

        const imgWidth = 210; // A4 width in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save(`Abhizu-Ticket-${booking.pnr}.pdf`);
    } catch (err) {
        console.error("PDF Generation failed", err);
        alert("Could not generate PDF. Please try again or use Print.");
    }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin" /></div>;
  if (!booking) return <div className="p-10 text-center">Booking not found containing ID</div>;

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Your Ticket</h1>
          <div className="flex gap-2">
            <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200 transition"
            >
                <Printer size={18} /> Print
            </button>
            <button 
                onClick={downloadPDF}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition shadow-md"
            >
                <Download size={18} /> Download Ticket
            </button>
          </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-2xl border border-gray-100 max-w-[210mm] mx-auto relative overflow-hidden">
          <div ref={ticketRef} className="p-8 bg-white">
            {/* Ticket Header */}
            <div className="border-b-2 border-dashed border-gray-200 pb-6 mb-6 flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-extrabold text-[#0A1F44] tracking-tight">ABHIZU FLIGHTS</h2>
                    <p className="text-green-600 font-bold uppercase tracking-widest text-sm mt-1">Boarding Pass & Itinerary</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Booking Reference (PNR)</p>
                    <p className="text-3xl font-mono font-bold text-gray-800">{booking.pnr}</p>
                </div>
            </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                  <p className="text-sm text-gray-500">Flight</p>
                  <p className="text-xl font-bold">{booking.flight.flightNumber}</p>
              </div>
              <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="text-xl font-bold">{new Date(booking.flight.departureTime).toDateString()}</p>
              </div>
              <div>
                  <p className="text-sm text-gray-500">Origin</p>
                  <p className="text-xl font-bold">{booking.flight.source}</p>
              </div>
              <div>
                  <p className="text-sm text-gray-500">Destination</p>
                  <p className="text-xl font-bold">{booking.flight.destination}</p>
              </div>
          </div>

          <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Passenger Details</h3>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <div className="grid grid-cols-1 gap-4">
                      {booking.passengers.map((p: any, i: number) => (
                          <div key={i} className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                              <div className="flex items-center gap-4">
                                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
                                      {i + 1}
                                  </div>
                                  <div>
                                      <p className="font-bold text-gray-800">{p.firstName} {p.lastName}</p>
                                      <p className="text-xs text-gray-500 uppercase">Adult</p>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <p className="text-xs text-gray-500 uppercase mb-1">Seat</p>
                                  <span className="font-mono bg-blue-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
                                      {p.seatNumber || "check-in"}
                                  </span>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
          
          <div className="mt-8 pt-4 border-t text-center text-sm text-gray-400">
              <p>Show this ticket at the counter. Gate closes 45 mins before departure.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
