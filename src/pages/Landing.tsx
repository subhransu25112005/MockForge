import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Zap, BarChart3, Star, ArrowRight } from "lucide-react";

const features = [
  { icon: Brain, title: "AI-Powered Questions", desc: "Adaptive difficulty that matches your skill level in real-time." },
  { icon: Star, title: "STAR Analysis", desc: "Get instant feedback on your answer structure using the STAR method." },
  { icon: BarChart3, title: "Performance Insights", desc: "Track your progress with detailed analytics and skill radar charts." },
  { icon: Zap, title: "Instant Feedback", desc: "Receive scoring across relevance, clarity, depth, and structure." },
];

const Landing = () => (
  <div className="min-h-screen bg-background">
    {/* Hero */}
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-glow" />
      <div className="max-w-5xl mx-auto px-4 pt-24 pb-20 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
            <Zap className="h-3 w-3" /> AI-Powered Interview Practice
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-foreground">Ace Your Next</span>
            <br />
            <span className="text-gradient-primary">Interview</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Practice behavioral and technical interviews with adaptive AI. Get instant STAR analysis,
            performance insights, and level up your interview skills.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-glow"
            >
              Start Practicing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-secondary transition-colors"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </div>

    {/* Features */}
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="p-6 rounded-xl border border-border bg-card shadow-card hover:border-primary/30 transition-colors"
          >
            <f.icon className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-base font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Footer */}
    <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
      Built with InterviewAI · Practice makes perfect
    </footer>
  </div>
);

export default Landing;
