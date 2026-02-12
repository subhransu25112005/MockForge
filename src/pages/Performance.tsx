import { useEffect, useState } from "react";
import { getPerformanceData, type PerformanceData } from "@/services/performanceService";
import RadarChartComponent from "@/components/dashboard/RadarChart";
import HeatmapChart from "@/components/dashboard/HeatmapChart";
import WeaknessCard from "@/components/dashboard/WeaknessCard";
import Loader from "@/components/common/Loader";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const Performance = () => {
  const [data, setData] = useState<PerformanceData | null>(null);

  useEffect(() => {
    getPerformanceData().then(setData);
  }, []);

  if (!data) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Performance Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Deep dive into your interview performance</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RadarChartComponent data={data.radarData} />

          {/* Weekly scores bar chart */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Score Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.weeklyScores}>
                <XAxis dataKey="day" tick={{ fill: "hsl(215, 12%, 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: "hsl(215, 12%, 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(220, 18%, 12%)",
                    border: "1px solid hsl(220, 14%, 20%)",
                    borderRadius: "8px",
                    color: "hsl(210, 20%, 92%)",
                  }}
                />
                <Bar dataKey="score" fill="hsl(175, 80%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <HeatmapChart data={data.heatmapData} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeaknessCard weaknesses={data.weaknesses} strengths={data.strengths} />

          {/* Category breakdown */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Category Breakdown</h3>
            <div className="space-y-4">
              {data.categoryBreakdown.map((cat) => (
                <div key={cat.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground">{cat.name}</span>
                    <span className="text-muted-foreground">{cat.value}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.value}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Performance;
