"use client";

import { motion } from "framer-motion";
import { AiOutlineWhatsApp, AiOutlineInstagram, AiOutlineMail } from "react-icons/ai";
import { FaVideo, FaFilm } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-extrabold text-purple-400 mb-4">
            Pranav.Creates
          </h3>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Cinematic storytelling through videography, Instagram reels, and After Effects magic. 
            Bringing your moments to life with professional video edits and creative visual effects.
          </p>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-purple-400 mb-4">Contact</h3>
          <ul className="text-gray-300 space-y-3 text-sm md:text-base">
            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <AiOutlineWhatsApp size={20} className="text-green-500" /> +91 96994 35395
            </li>
            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <AiOutlineInstagram size={20} className="text-pink-500" /> 
              <a 
                href="https://www.instagram.com/_pranav.creates_/?igsh=NGxleDBmODExNjcx" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                @_pranav.creates_
              </a>
            </li>
            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <AiOutlineMail size={20} /> pranav.creates@example.com
            </li>
          </ul>
        </motion.div>

        {/* Services / Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-purple-400 mb-4">Services</h3>
          <ul className="text-gray-300 space-y-3 text-sm md:text-base">
            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <FaVideo size={18} /> Videography
            </li>
            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <FaFilm size={18} /> Instagram Reels Editing
            </li>
            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <FaFilm size={18} /> After Effects & Motion Graphics
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Bottom Line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-400 text-sm md:text-base"
      >
        <p>© {new Date().getFullYear()} Pranav.Creates. All Rights Reserved.</p>
        <p className="mt-1 text-gray-500 text-xs md:text-sm">
          Developed by <span className="text-purple-400 font-semibold">OmRadix Solutions</span> | <a href="mailto:omradixsolutions@gmail.com" className="hover:text-white">omradixsolutions@gmail.com</a>
        </p>
      </motion.div>
    </footer>
  );
}
