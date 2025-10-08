"use client";

import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { AiOutlineWhatsApp } from "react-icons/ai";

export default function VideoShowcase() {
  const [showAll, setShowAll] = useState(false);

  const videos = [
    {
      title: "Cinematic Instagram Reel",
      url: "/videos/card1.mp4",
      poster: "/videos/posters/card1.jpg",
    },
    {
      title: "Luxury Car Edit",
      url: "/videos/card2.mp4",
      poster: "/videos/posters/card2.jpg",
    },
    {
      title: "Love Story Reel",
      url: "/videos/card3.mp4",
      poster: "/videos/posters/card3.jpg",
    },
  ];

  return (
    <section
      id="videos"
      className="relative bg-black text-white px-6 py-24 overflow-hidden"
      style={{ fontFamily: "'Josefin Sans', sans-serif" }}
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Featured Reels 🎬
          </h2>
          <div className="mx-auto mt-4 w-28 h-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full animate-pulse"></div>
          <p className="text-gray-300 mt-5 text-lg">
            Watch Pranav’s most cinematic short edits — pure storytelling in motion.
          </p>
        </motion.div>

        {/* Promotional CTA Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12 bg-gradient-to-r from-purple-700 to-pink-600 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg"
        >
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Want a video edit like this? 🚀
            </h3>
            <p className="text-gray-200 mt-2 text-sm md:text-base">
              DM now on WhatsApp to get your custom cinematic reel, Instagram story, or special project. Let’s bring your vision to life!
            </p>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/919699435395?text=Hi%20I%20want%20to%20order%20a%20video%20edit"
            target="_blank"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
          >
            <AiOutlineWhatsApp size={20} /> DM on WhatsApp
          </motion.a>
        </motion.div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {(showAll ? videos : videos).map((vid, idx) => (
            <VideoCard key={vid.title} vid={vid} idx={idx} />
          ))}
        </div>

        {/* Optional View More Button */}
        {videos.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 text-base font-medium rounded-full bg-gradient-to-r 
                         from-purple-600 to-pink-600 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-500"
            >
              {showAll ? "Show Less" : "View More Reels"}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// 🎬 Subcomponent for each video card
function VideoCard({ vid, idx }) {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true; // mute for autoplay
      videoRef.current.playsInline = true; // mobile iOS support
      videoRef.current.loop = true;
      videoRef.current
        .play()
        .catch(() => {}); // handle autoplay block
    }
  }, []);

  const handleAudioToggle = () => {
    if (!videoRef.current) return;

    videoRef.current.muted = !videoRef.current.muted;
    setAudioPlaying(!videoRef.current.muted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: idx * 0.15 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl overflow-hidden border border-purple-800/40 
                 hover:border-purple-500 transition-all duration-500 
                 shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:shadow-[0_0_60px_rgba(168,85,247,0.45)]"
    >
      {/* Video */}
      <div className="relative w-full h-[360px] md:h-[450px] overflow-hidden rounded-2xl cursor-pointer">
        <video
          ref={videoRef}
          src={vid.url}
          poster={vid.poster}
          className="w-full h-full object-cover rounded-2xl transition-all duration-700 group-hover:scale-105"
          preload="metadata"
          muted
          playsInline
          autoPlay
          loop
        ></video>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

        {/* Audio Toggle Icon */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
        >
          <div
            onClick={handleAudioToggle}
            className="bg-purple-600/80 p-4 rounded-full shadow-lg backdrop-blur-md hover:bg-purple-700 cursor-pointer transition-all"
          >
            {audioPlaying ? <Pause size={28} /> : <Play size={28} />}
          </div>
        </motion.div>
      </div>

      {/* Title Section */}
      <div className="p-4 bg-[#0e0e0f]/70 backdrop-blur-md">
        <h3 className="text-lg md:text-xl font-semibold text-purple-300 group-hover:text-white transition-all">
          {vid.title}
        </h3>
        <p className="text-gray-400 text-sm mt-1">Tap to toggle audio</p>
      </div>
    </motion.div>
  );
}
