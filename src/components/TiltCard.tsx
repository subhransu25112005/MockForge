import { motion } from "framer-motion";

export default function TiltCard({ children }: any) {
  return (
    <motion.div
      whileHover={{ rotateX: 5, rotateY: 5 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 shadow-xl"
    >
      {children}
    </motion.div>
  );
}
