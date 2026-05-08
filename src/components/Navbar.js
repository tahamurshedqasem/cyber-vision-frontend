"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

export default function Navbar() {
  const { isLoggedIn, logout, login } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      login(token);
    }
  }, [login]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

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
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 border-b border-gray-800 shadow-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Cyber Vision AI Logo"
              width={42}
              height={42}
              className="object-contain"
            />

            <span className="text-lg sm:text-xl md:text-2xl font-extrabold text-blue-400 whitespace-nowrap">
              Cyber Vision AI
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-200 hover:text-blue-400 transition-all duration-300 font-medium text-sm xl:text-base"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {!isLoggedIn ? (
              <>
                <Link
                  href="/login"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  className="px-5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition-all duration-300"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <button
                  onClick={() => router.push("/dashboard")}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300"
                >
                  Dashboard
                </button>

                <button
                  onClick={() => {
                    logout();
                    router.push("/login");
                  }}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium transition-all duration-300"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-gray-800 transition"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-gray-900 border-t border-gray-800"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {/* Mobile Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-200 hover:text-blue-400 text-lg font-medium transition"
                >
                  {link.name}
                </Link>
              ))}

              {/* Divider */}
              <div className="border-t border-gray-700 pt-5 flex flex-col gap-4">
                {!isLoggedIn ? (
                  <>
                    <Link
                      href="/login"
                      className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition"
                    >
                      Login
                    </Link>

                    <Link
                      href="/signup"
                      className="w-full text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition"
                    >
                      Sign Up
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        router.push("/dashboard");
                        setIsOpen(false);
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition"
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        router.push("/login");
                        setIsOpen(false);
                      }}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-medium transition"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
