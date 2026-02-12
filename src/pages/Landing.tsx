import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Zap, BarChart3, Star, ArrowRight } from "lucide-react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const features = [
  { icon: Brain, title: "AI-Powered Questions", desc: "Adaptive difficulty that matches your skill level in real-time." },
  { icon: Star, title: "STAR Analysis", desc: "Get instant feedback on your answer structure using the STAR method." },
  { icon: BarChart3, title: "Performance Insights", desc: "Track your progress with detailed analytics and skill radar charts." },
  { icon: Zap, title: "Instant Feedback", desc: "Receive scoring across relevance, clarity, depth, and structure." },
];

const Landing = () => {
  const particlesInit = async (main: any) => {
    await loadFull(main);
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">

      {/* Floating Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "transparent" },
          particles: {
            number: { value: 40 },
            size: { value: 2 },
            move: { enable: true, speed: 0.6 },
            opacity: { value: 0.3 },
            links: { enable: true, color: "#22d3ee", opacity: 0.2 },
          },
        }}
        className="absolute inset-0 -z-10"
      />

      {/* Gradient Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 blur-3xl animate-pulse -z-10" />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 pt-28 pb-24 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6 backdrop-blur-md">
              <Zap className="h-3 w-3" /> AI-Powered Interview Practice
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
              <span className="text-foreground">Train Smarter. Get Hired Faster.</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Interview
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Practice behavioral and technical interviews with adaptive AI.
              Get instant STAR analysis, performance insights, and level up your interview skills.
            </p>

            {/* Magnetic Buttons */}
            <div className="flex items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/60 transition-all duration-300"
                >
                  Start Practicing <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-secondary backdrop-blur-md transition-colors"
                >
                  Learn More
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ rotateX: 5, rotateY: 5 }}
              className="p-6 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl hover:border-primary/40 transition-all duration-300"
            >
              <f.icon className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-base font-semibold text-foreground mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground backdrop-blur-md">
        © {new Date().getFullYear()} MockForge · Practice Smarter. Perform Better.
      </footer>
    </div>
  );
};

export default Landing;
