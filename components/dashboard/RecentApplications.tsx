import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Application } from "@/types";

const statusVariant = {
  SUBMITTED: "muted",
  REVIEW: "warning",
  SHORTLIST: "neon",
  INTERVIEW: "info",
  REJECTED: "destructive",
} as const;

type Props = {
  applications: Application[];
};

function RecentApplications({ applications }: Props) {
  return (
    <div className="mt-8">
      <h3 className="mb-4 font-heading text-lg font-bold">RECENT APPLICATIONS</h3>
      <div className="border-3 border-border">
        {applications.slice(0, 6).map((c, i) => (
          <div
            key={c.id}
            className={cn(
              "flex items-center justify-between px-4 py-3 hover:bg-accent/10",
              i > 0 && "border-t-3 border-border"
            )}
          >
            <div className="flex items-center gap-4">
              <span className="font-heading text-sm font-bold">
                {c.candidateName}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {c.role}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-accent">
                {c.aiScore.toFixed(1)}
              </span>
              <Badge
                variant={statusVariant[c.status]}
                className="border-0 py-0.5 font-bold"
              >
                {c.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentApplications;
