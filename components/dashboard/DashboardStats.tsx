import { cn } from "@/lib/utils";

type Props = {
  activeJobs: number;
  totalCandidates: number;
  avgScore: string;
  interviews: number;
};

function DashboardStats({ activeJobs, totalCandidates, avgScore, interviews }: Props) {
  const stats = [
    { label: "ACTIVE JOBS", value: activeJobs },
    { label: "TOTAL CANDIDATES", value: totalCandidates },
    { label: "AVG AI SCORE", value: avgScore, highlight: true },
    { label: "INTERVIEWS", value: interviews },
  ];

  return (
    <div className="mt-8 grid grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            "border-3 border-border p-5",
            i % 2 !== 0 && "border-l-0",
            i > 0 && "lg:border-l-0",
            i >= 2 && "border-t-0 lg:border-t-3"
          )}
        >
          <p className="font-mono text-xs text-muted-foreground">{stat.label}</p>
          <p
            className={cn(
              "mt-1 font-heading text-4xl font-bold",
              stat.highlight && "text-accent"
            )}
          >
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
