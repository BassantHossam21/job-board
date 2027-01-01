import { useApplications } from "@/context/applications/ApplicationsContext";
import { cn } from "@/lib/utils";
import { StatusFilters } from "@/types";

// نفس ألوان الـ Badge في RecentApplications
const colorMap = {
  SUBMITTED: "border-t-muted-foreground",
  REVIEW: "border-t-warning",
  SHORTLIST: "border-t-neon",
  INTERVIEW: "border-t-info",
  REJECTED: "border-t-destructive",
} as const;

const statuses = StatusFilters.filter((s) => s !== "ALL");

function ApplicationsStatusSummary() {
  const { statusFilter, setStatusFilter, applications } = useApplications();

  return (
    <div className="mt-6 grid grid-cols-5">
      {statuses.map((status, i) => {
        const count = applications.filter((a) => a.status === status).length;
        const isActive = statusFilter === status;

        return (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(isActive ? "ALL" : status)}
            className={cn(
              "border-3 border-t-[6px] border-border p-3 text-left md:p-5",
              colorMap[status],
              i > 0 && "border-l-0",
              isActive ? "bg-accent/10" : "hover:bg-muted"
            )}
          >
            <p className="font-mono text-xs text-muted-foreground">{status}</p>
            <p className="mt-1 font-heading text-2xl font-bold md:text-4xl">
              {count}
            </p>
          </button>
        );
      })}
    </div>
  );
}

export default ApplicationsStatusSummary;
