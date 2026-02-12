import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full flex justify-between items-center px-10 py-4 bg-white/5 backdrop-blur-xl border-b border-white/10 z-50"
    >
      <h1 className="text-xl font-bold text-cyan-400">MockForge</h1>

      <div className="flex gap-6 text-white">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </motion.nav>
  );
}
