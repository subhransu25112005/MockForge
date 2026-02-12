import { TrendingUp } from "lucide-react";

interface ProgressCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  trend?: string;
}

const ProgressCard = ({ title, value, subtitle, trend }: ProgressCardProps) => (
  <div className="rounded-xl border border-border bg-card p-5 shadow-card">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm text-muted-foreground">{title}</span>
      {trend && (
        <span className="flex items-center gap-1 text-xs text-success">
          <TrendingUp className="h-3 w-3" />
          {trend}
        </span>
      )}
    </div>
    <div className="text-3xl font-bold text-foreground">{value}</div>
    <div className="text-xs text-muted-foreground mt-1">{subtitle}</div>
  </div>
);

export default ProgressCard;
