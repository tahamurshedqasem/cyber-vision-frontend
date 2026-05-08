"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

export default function Navbar() {
  const { isLoggedIn, logout, login } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      login(token);
    }
  }, [login]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Overview", href: "/#overview" },
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo Section */}
        <Link href="/" className="flex items-center space-x-3">
          <Image
            src="/logo.png"
            alt="Cyber Vision AI Logo"
            width={45}
            height={45}
            className="object-contain"
          />
          <span className="text-2xl font-extrabold text-blue-400 hover:text-blue-300 transition-colors">
            Cyber Vision AI
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 justify-center items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white hover:text-blue-300 transition-colors font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="bg-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all text-white"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-all text-white"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <button
                onClick={() => router.push("/dashboard")}
                className="bg-blue-500 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-all text-white"
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  logout();
                  router.push("/login");
                }}
                className="bg-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-all text-white"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className="text-white w-7 h-7" />
            ) : (
              <Menu className="text-white w-7 h-7" />
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
