// components/Footer.tsx
"use client";

import Link from "next/link";
import { Twitter, Instagram, Linkedin, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-gray-300 py-16 font-sans">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">ABHIZU</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Revolutionizing travel with AI-powered pricing. Experience seamless booking and real-time tracking.
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="#" className="hover:text-white transition-colors duration-300">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="hover:text-white transition-colors duration-300">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="hover:text-white transition-colors duration-300">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {['About Us', 'Contact', 'FAQ', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link 
                    href="#" 
                    className="hover:text-white transition-all duration-300 relative group inline-block"
                  >
                    {item}
                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Get the latest deals and travel updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-gray-800/50 border border-gray-700 text-white px-4 py-2 rounded-lg w-full focus:outline-none focus:border-blue-500 transition-colors text-sm"
              />
              <button className="bg-white text-[#0F172A] px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 ABHIZU. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-red-500">❤️</span> for Engineering Project
          </p>
        </div>
      </div>
    </footer>
  );
}
