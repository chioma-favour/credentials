"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gray-900/90 backdrop-blur-md text-white py-4 px-6 fixed w-full z-50 shadow-lg"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <span className="text-2xl md:text-3xl font-extrabold tracking-wider hover:text-green-400 transition">
            Chioma's Portfolio
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-lg font-semibold">
          <Link
            href="/dashboard/credentials"
            className="hover:text-green-400 transition-colors"
          >
            CREDENTIALS
          </Link>
          <Link
            href="/dashboard/job"
            className="hover:text-green-400 transition-colors"
          >
            PROJECT
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
          >
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-gray-800/90 backdrop-blur-md mt-2 rounded-md px-4 py-3 space-y-2"
        >
          <Link
            href="/dashboard/credentials"
            className="block text-white font-medium hover:text-green-400 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            CREDENTIALS
          </Link>
          <Link
            href="/dashboard/job"
            className="block text-white font-medium hover:text-green-400 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            PROJECT
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
