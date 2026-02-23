"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { User, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, hydrate } = useAuthStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <nav className="bg-[#0A1F44] text-white py-5 px-6 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold tracking-tight flex items-center gap-2">
          ABHIIZU
        </Link>
        <div className="hidden md:flex gap-8 items-center font-medium">
          <Link href="/" className="hover:text-blue-300 transition">
            Home
          </Link>
          <Link href="/destinations" className="hover:text-amber-300 transition">
            Explore
          </Link>
          <Link href="/spiritual" className="hover:text-amber-300 transition flex items-center gap-1 text-amber-500 font-bold border border-amber-500 px-3 py-1 rounded-full bg-amber-500/10">
             Spiritual
          </Link>
          <Link href="/tracking" className="hover:text-amber-300 transition flex items-center gap-1">
             Status
          </Link>
          <Link href="/contact" className="hover:text-blue-300 transition">
            Contact
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              <Link href={user.role === 'admin' ? "/admin/dashboard" : "/dashboard"} className="flex items-center gap-2 hover:text-blue-300">
                <User size={18} />
                {user.name} ({user.role})
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 hover:text-red-300"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="px-4 py-2 bg-blue-700 rounded hover:bg-blue-600 transition"
            >
              Login / Signup
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
