import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#010101] text-[#e8e3d5]">
      <motion.img
        src="/logo.svg"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-64 mb-8"
      />
      <motion.h1
        className="text-5xl font-bold mb-4"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        Welcome to Rialo Rush
      </motion.h1>
      <motion.button
        onClick={() => navigate("/lobby")}
        className="px-6 py-3 mt-8 bg-[#e8e3d5] text-[#010101] rounded-2xl text-lg font-semibold"
        whileHover={{ scale: 1.1 }}
      >
        Play Now
      </motion.button>
    </div>
  );
}
