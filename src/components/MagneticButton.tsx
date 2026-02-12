import { motion } from "framer-motion";

export default function MagneticButton({ children }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-3 rounded-lg bg-cyan-500 shadow-lg shadow-cyan-500/40 hover:shadow-cyan-400/70 transition-all duration-300"
    >
      {children}
    </motion.button>
  );
}
