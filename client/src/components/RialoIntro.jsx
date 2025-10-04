import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function RialoIntro() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <motion.div
      className="fixed inset-0 bg-[#010101] flex items-center justify-center z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <motion.img
        src="/logo.svg"
        className="w-64"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
      />
    </motion.div>
  );
}
