import React from "react";
import { motion } from "framer-motion";

export default function HUD({ score }) {
  return (
    <motion.div
      className="absolute top-4 left-4 text-[#e8e3d5] text-2xl"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      ⚡ Score: {score}
    </motion.div>
  );
}
