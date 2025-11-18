import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const Error = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      {/* Floating lights background */}
      <div className="absolute w-72 h-72 bg-purple-600/20 rounded-full blur-3xl -top-10 -left-10 animate-pulse" />
      <div className="absolute w-72 h-72 bg-blue-600/20 rounded-full blur-3xl bottom-0 right-0 animate-pulse" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-10 shadow-2xl text-center max-w-lg"
      >
        {/* Animated 404 text */}
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
          className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 drop-shadow-lg"
        >
          404
        </motion.h1>

        <p className="text-xl mt-4 text-gray-300">
          Oops! The page you're looking for doesn’t exist.
        </p>

        <p className="text-gray-400 text-sm mt-2">
          It might have been moved, deleted, or never existed at all.
        </p>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => window.history.back()}
          className="mt-8 flex items-center gap-2 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium px-6 py-3 rounded-xl shadow-lg hover:shadow-purple-500/40 transition"
        >
          <ArrowLeft size={20} />
          Go Back
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Error;
