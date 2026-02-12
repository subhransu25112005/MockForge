import { AlertTriangle } from "lucide-react";

interface WeaknessCardProps {
  weaknesses: string[];
  strengths: string[];
}

const WeaknessCard = ({ weaknesses, strengths }: WeaknessCardProps) => (
  <div className="rounded-xl border border-border bg-card p-6 shadow-card">
    <h3 className="text-lg font-semibold text-foreground mb-4">Strengths & Areas to Improve</h3>

    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium text-success mb-2">✓ Strengths</h4>
        <div className="space-y-1">
          {strengths.map((s, i) => (
            <p key={i} className="text-sm text-muted-foreground pl-4">• {s}</p>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-warning mb-2 flex items-center gap-1">
          <AlertTriangle className="h-3.5 w-3.5" />
          Areas to Improve
        </h4>
        <div className="space-y-1">
          {weaknesses.map((w, i) => (
            <p key={i} className="text-sm text-muted-foreground pl-4">• {w}</p>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default WeaknessCard;
