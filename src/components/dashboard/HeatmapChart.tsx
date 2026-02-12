interface HeatmapChartProps {
  data: { week: number; day: number; value: number }[];
}

const HeatmapChart = ({ data }: HeatmapChartProps) => {
  const weeks = 26; // show 6 months
  const days = ["Mon", "", "Wed", "", "Fri", "", "Sun"];

  const getColor = (val: number) => {
    if (val === 0) return "bg-secondary";
    if (val === 1) return "bg-primary/20";
    if (val === 2) return "bg-primary/40";
    if (val === 3) return "bg-primary/70";
    return "bg-primary";
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-card">
      <h3 className="text-lg font-semibold text-foreground mb-4">Practice Activity</h3>
      <div className="flex gap-1">
        <div className="flex flex-col gap-1 mr-2 text-xs text-muted-foreground">
          {days.map((d, i) => (
            <div key={i} className="h-3 flex items-center">{d}</div>
          ))}
        </div>
        <div className="flex gap-[3px] overflow-x-auto">
          {Array.from({ length: weeks }, (_, w) => (
            <div key={w} className="flex flex-col gap-[3px]">
              {Array.from({ length: 7 }, (_, d) => {
                const point = data.find((p) => p.week === w && p.day === d);
                return (
                  <div
                    key={d}
                    className={`h-3 w-3 rounded-sm ${getColor(point?.value || 0)}`}
                    title={`${point?.value || 0} sessions`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((v) => (
          <div key={v} className={`h-3 w-3 rounded-sm ${getColor(v)}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
};

export default HeatmapChart;
