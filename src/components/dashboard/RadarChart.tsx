import { Radar, RadarChart as ReRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

interface RadarChartProps {
  data: { category: string; score: number; fullMark: number }[];
}

const RadarChartComponent = ({ data }: RadarChartProps) => (
  <div className="rounded-xl border border-border bg-card p-6 shadow-card">
    <h3 className="text-lg font-semibold text-foreground mb-4">Skills Overview</h3>
    <ResponsiveContainer width="100%" height={300}>
      <ReRadarChart data={data}>
        <PolarGrid stroke="hsl(220, 14%, 20%)" />
        <PolarAngleAxis dataKey="category" tick={{ fill: "hsl(215, 12%, 55%)", fontSize: 12 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
        <Radar name="Score" dataKey="score" stroke="hsl(175, 80%, 50%)" fill="hsl(175, 80%, 50%)" fillOpacity={0.2} strokeWidth={2} />
      </ReRadarChart>
    </ResponsiveContainer>
  </div>
);

export default RadarChartComponent;
