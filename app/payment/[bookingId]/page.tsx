"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CreditCard, Smartphone, Wallet, CheckCircle2, Tag } from "lucide-react";
import Script from "next/script";

declare global {
  interface Window { Razorpay: any; }
}

const PAYMENT_METHODS = [
  { id: "upi",    label: "UPI",         icon: Smartphone,  note: "Google Pay, PhonePe, Paytm" },
  { id: "card",   label: "Credit/Debit Card", icon: CreditCard, note: "Visa, Mastercard, RuPay" },
  { id: "wallet", label: "Wallet",      icon: Wallet,      note: "Paytm, Amazon Pay" },
];

export default function PaymentPage() {
  const { bookingId } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string>("card");

  // Amount from booking page (already has coupon applied)
  const amountFromUrl = searchParams.get("amount");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`/api/bookings/${bookingId}`);
        setBooking(res.data);
      } catch (error) {
        console.error(error);
        // Demo fallback — show a skeleton booking
        setBooking({
          flight: { flightNumber: "DEMO-001" },
          passengers: [{}],
          totalAmount: amountFromUrl || "12000",
          contactEmail: "demo@abhizu.in",
          contactPhone: "9876543210",
          pnr: "DEMO-PNR",
        });
      } finally {
        setLoading(false);
      }
    };
    if (bookingId) fetchBooking();
  }, [bookingId, amountFromUrl]);

  const baseAmount = parseInt(amountFromUrl || booking?.totalAmount || "0", 10);
  const isUPI = selectedMethod === "upi";
  const cashback = isUPI ? Math.round(baseAmount * 0.15) : 0;
  const finalAmount = baseAmount - cashback;

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const orderRes = await axios.post("/api/payment/create", { bookingId });
      const order = orderRes.data;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_YourKeyHere",
        amount: finalAmount * 100,
        currency: order.currency,
        name: "Abhizu Flights",
        description: `Booking PNR: ${booking?.pnr}`,
        order_id: order.id,
        handler: async (response: any) => {
          try {
            const verifyRes = await axios.post("/api/payment/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingId,
            });
            if (verifyRes.data.success) {
              localStorage.setItem("hasPreviousBooking", "true");
              router.push(`/ticket/${bookingId}`);
            }
          } catch { alert("Payment verification failed"); }
        },
        prefill: { name: "Passenger", email: booking?.contactEmail, contact: booking?.contactPhone },
        theme: { color: "#1e3a8a" },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      // Demo: skip to ticket for demo flow
      localStorage.setItem("hasPreviousBooking", "true");
      router.push(`/ticket/${bookingId}`);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-blue-600" size={40} /></div>;
  if (!booking) return <div className="p-10 text-center text-gray-500">Booking not found (ID: {bookingId})</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="container mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-[#0A1F44] mb-8 text-center">Complete Your Payment</h1>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Flight Summary Bar */}
          <div className="bg-[#0A1F44] text-white px-6 py-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-blue-300 uppercase font-bold tracking-wider">Flight</p>
              <p className="font-bold text-lg">{booking.flight?.flightNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-300 uppercase font-bold tracking-wider">Passengers</p>
              <p className="font-bold">{booking.passengers?.length}</p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Payment Method Selector */}
            <div>
              <p className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Select Payment Method</p>
              <div className="grid grid-cols-3 gap-3">
                {PAYMENT_METHODS.map(({ id, label, icon: Icon, note }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedMethod(id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center ${
                      selectedMethod === id
                        ? "border-blue-600 bg-blue-50 shadow-sm"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <Icon size={22} className={selectedMethod === id ? "text-blue-600" : "text-gray-400"} />
                    <span className={`text-xs font-bold ${selectedMethod === id ? "text-blue-700" : "text-gray-600"}`}>{label}</span>
                    <span className="text-[10px] text-gray-400 leading-tight">{note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* UPI Cashback Banner */}
            <AnimatePresence>
              {isUPI && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Tag size={15} className="text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-emerald-700">15% UPI Cashback Applied!</p>
                        <p className="text-xs text-emerald-600">Instant cashback via UPI15 offer</p>
                      </div>
                    </div>
                    <span className="text-emerald-700 font-bold text-sm">-₹{cashback.toLocaleString()}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Price Summary */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Booking Amount</span>
                <span>₹{baseAmount.toLocaleString()}</span>
              </div>
              <AnimatePresence>
                {isUPI && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex justify-between text-sm text-emerald-600 font-semibold">
                      <span className="flex items-center gap-1"><CheckCircle2 size={13} /> UPI Cashback (15%)</span>
                      <span>-₹{cashback.toLocaleString()}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-800">
                <span>You Pay</span>
                <motion.span
                  key={finalAmount}
                  initial={{ scale: 1.1, color: "#16a34a" }}
                  animate={{ scale: 1, color: "#1e3a8a" }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  ₹{finalAmount.toLocaleString()}
                </motion.span>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={processing}
              className="w-full bg-[#0A1F44] hover:bg-blue-900 text-white py-4 rounded-xl font-bold text-lg transition flex justify-center items-center gap-2 shadow-lg shadow-blue-900/20"
            >
              {processing ? (
                <><Loader2 size={20} className="animate-spin" /> Processing...</>
              ) : (
                <><CreditCard size={20} /> Pay ₹{finalAmount.toLocaleString()}</>
              )}
            </button>
            <p className="text-xs text-center text-gray-400">🔒 256-bit SSL encrypted payment</p>
          </div>
        </div>
      </div>
    </div>
  );
}
