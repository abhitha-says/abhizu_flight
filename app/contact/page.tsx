// app/contact/page.tsx
"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-5xl font-extrabold text-[#0A1F44] mb-4"
          >
            Get in Touch
          </motion.h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Have questions about your booking? We're here to help 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5 }}
             className="space-y-8"
          >
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition">
              <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Call Us</h3>
                <p className="text-gray-500 mb-1">+91 987 654 3210</p>
                <p className="text-xs text-gray-400">Available 24/7</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition">
              <div className="bg-orange-50 p-4 rounded-xl text-orange-600">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Email Us</h3>
                <p className="text-gray-500 mb-1">support@abhizu.com</p>
                <p className="text-xs text-gray-400">Responses within 2 hours</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition">
               <div className="bg-green-50 p-4 rounded-xl text-green-600">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Visit Us</h3>
                <p className="text-gray-500 mb-1">123, Tech Plaza, Silicon Valley</p>
                <p className="text-xs text-gray-400">Bangalore, India</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative overflow-hidden"
          >
             {success ? (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 p-8 text-center">
                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4 animate-bounce">
                   <Send size={32} />
                 </div>
                 <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                 <p className="text-gray-500">We'll get back to you shortly.</p>
                 <button 
                   onClick={() => setSuccess(false)}
                   className="mt-6 text-blue-600 font-bold hover:underline"
                 >
                   Send another message
                 </button>
               </div>
             ) : null}

             <h2 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h2>
             <form onSubmit={handleSubmit} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                   <input 
                     type="text" 
                     required
                     className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                     placeholder="John Doe"
                     value={formData.name}
                     onChange={(e) => setFormData({...formData, name: e.target.value})}
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                   <input 
                     type="email" 
                     required
                     className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                     placeholder="john@example.com"
                     value={formData.email}
                     onChange={(e) => setFormData({...formData, email: e.target.value})}
                   />
                 </div>
               </div>
               
               <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                   <input 
                     type="text" 
                     required
                     className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                     placeholder="Booking Inquiry"
                     value={formData.subject}
                     onChange={(e) => setFormData({...formData, subject: e.target.value})}
                   />
               </div>

               <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
               </div>

               <button 
                 type="submit" 
                 disabled={isSending}
                 className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white transition shadow-lg hover:shadow-xl ${isSending ? 'bg-blue-400 cursor-not-allowed' : 'bg-[#0A1F44] hover:bg-blue-900'}`}
               >
                 {isSending ? (
                   <>Sending...</>
                 ) : (
                   <>Send Message <Send size={18} /></>
                 )}
               </button>
             </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
