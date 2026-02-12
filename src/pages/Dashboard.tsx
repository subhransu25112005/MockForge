import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getPerformanceData, type PerformanceData } from "@/services/performanceService";
import RadarChartComponent from "@/components/dashboard/RadarChart";
import HeatmapChart from "@/components/dashboard/HeatmapChart";
import ProgressCard from "@/components/dashboard/ProgressCard";
import WeaknessCard from "@/components/dashboard/WeaknessCard";
import Loader from "@/components/common/Loader";
import { motion } from "framer-motion";
import { Play, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState<PerformanceData | null>(null);

  useEffect(() => {
    getPerformanceData().then(setData);
  }, []);

  if (!data) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Welcome back, {user?.name?.split(" ")[0] || "there"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              You've completed {user?.interviewsCompleted || 0} interview sessions
            </p>
          </div>
          <Link
            to="/interview"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Play className="h-4 w-4" /> Start Practice
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ProgressCard title="Avg Score" value="75%" subtitle="Last 7 sessions" trend="+8%" />
          <ProgressCard title="Sessions" value={user?.interviewsCompleted || 24} subtitle="Total completed" trend="+3" />
          <ProgressCard title="Best Category" value="Comm." subtitle="85% average" />
          <ProgressCard title="Streak" value="5 days" subtitle="Keep it up!" trend="🔥" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RadarChartComponent data={data.radarData} />
          <WeaknessCard weaknesses={data.weaknesses} strengths={data.strengths} />
        </div>

        {/* Heatmap */}
        <HeatmapChart data={data.heatmapData} />

        {/* Recent sessions */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Recent Sessions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left py-2 font-medium">Date</th>
                  <th className="text-left py-2 font-medium">Score</th>
                  <th className="text-left py-2 font-medium">Questions</th>
                  <th className="text-left py-2 font-medium">Difficulty</th>
                  <th className="text-left py-2 font-medium">Duration</th>
                </tr>
              </thead>
              <tbody>
                {data.recentSessions.map((s) => (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-3 text-foreground">{s.date}</td>
                    <td className="py-3">
                      <span className={s.score >= 80 ? "text-success" : s.score >= 60 ? "text-warning" : "text-destructive"}>
                        {s.score}%
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground">{s.questionsAnswered}</td>
                    <td className="py-3 text-muted-foreground">{s.difficulty}</td>
                    <td className="py-3 text-muted-foreground">{s.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
