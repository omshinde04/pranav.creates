"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { AiOutlineInstagram, AiOutlineWhatsApp } from "react-icons/ai";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Smooth hide/show navbar on scroll
  useEffect(() => {
    let timeout;
    const handleScroll = () => {
      clearTimeout(timeout);
      const currentScroll = window.scrollY;
      if (currentScroll > lastScrollY && currentScroll > 50) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScroll);
      // debounce for performance
      timeout = setTimeout(() => setShowNavbar(true), 1500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <section
      className="relative flex flex-col-reverse md:flex-row items-center justify-center md:justify-between px-6 md:px-12 py-24 bg-black text-white overflow-hidden"
      style={{ fontFamily: "'Josefin Sans', sans-serif" }}
    >
      {/* === Navbar === */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: showNavbar ? 0 : -120 }}
        transition={{ duration: 0.4 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 flex items-center justify-between bg-black/60 backdrop-blur-xl border border-purple-600/30 rounded-full px-6 py-3 shadow-[0_0_40px_rgba(168,85,247,0.2)]"
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-lg md:text-xl font-extrabold tracking-wide bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text"
        >
          Pranav.Creates
        </motion.div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-sm">
          {["Home", "Videos"].map((label, i) => (
            <motion.li
              key={i}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                href={`#${label.toLowerCase()}`}
                className="text-white hover:text-purple-400 transition-all duration-300"
              >
                {label}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white p-2"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* === Fullscreen Mobile Menu === */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center z-40 space-y-10 text-3xl font-semibold"
          >
            {["Home", "Videos"].map((label, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <Link
                  href={`#${label.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-purple-400 transition-all"
                >
                  {label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Animated Gradient Lights === */}
      <div className="absolute inset-0">
        <div className="absolute w-[600px] h-[600px] bg-purple-700/20 blur-[120px] -top-40 left-[-180px] rounded-full animate-pulse"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-500/10 blur-[100px] bottom-[-120px] right-[-80px] rounded-full"></div>
      </div>

      {/* === Left: Text Section === */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 md:w-5/12 text-center md:text-left"
      >
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight"
        >
          Pranav.Creates
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-5 text-white text-sm sm:text-base md:text-lg max-w-md md:max-w-lg mx-auto md:mx-0 leading-relaxed"
        >
          Crafting cinematic{" "}
          <span className="text-white font-semibold">After Effects</span> edits
          that turn imagination into visual art. Let’s make your story
          unforgettable ✨
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex justify-center md:justify-start gap-3 flex-wrap"
        >
          <motion.a
            href="#videos"
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-800 hover:shadow-[0_0_15px_rgba(168,85,247,0.6)] transition-all duration-300 text-xs sm:text-sm md:text-base font-semibold text-white flex items-center gap-1"
          >
            Watch Reels <ArrowRight size={16} />
          </motion.a>

          <motion.a
            href="https://wa.me/919699435395?text=Hi%20I%20want%20to%20order%20a%20video%20edit"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 flex items-center gap-1 text-xs sm:text-sm md:text-base font-semibold text-white"
          >
            <AiOutlineWhatsApp size={16} /> WhatsApp
          </motion.a>

          <motion.a
            href="https://instagram.com/pranav.creates"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 flex items-center gap-1 text-xs sm:text-sm md:text-base font-semibold text-white"
          >
            <AiOutlineInstagram size={16} /> Instagram
          </motion.a>
        </motion.div>
      </motion.div>

      {/* === Right: Image === */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="relative z-10 md:w-6/12 flex justify-center md:justify-end"
      >
        <div className="relative w-[280px] sm:w-[350px] md:w-[420px] h-[280px] sm:h-[350px] md:h-[420px] rounded-[2rem] overflow-hidden border border-purple-700/40 shadow-[0_0_50px_rgba(168,85,247,0.4)] hover:shadow-[0_0_90px_rgba(168,85,247,0.7)] transition-all duration-700 group">
          <Image
            src="/images/hero.jpeg"
            alt="Pranav Edits"
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
      </motion.div>
    </section>
  );
}
