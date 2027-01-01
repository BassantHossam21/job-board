// TODO (مؤقت): زراير SHORTLIST و REJECT شكل بس، مش بيغيّروا الـ status.
import { Eye, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApplications } from "@/context/applications/ApplicationsContext";

// نفس ألوان الـ Badge في RecentApplications
const statusVariant = {
  SUBMITTED: "muted",
  REVIEW: "warning",
  SHORTLIST: "neon",
  INTERVIEW: "info",
  REJECTED: "destructive",
} as const;

function ApplicationsTable() {
  const { filteredApplications } = useApplications();
  return (
    <div className="mt-6 border-3 border-border">
      <div className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr] bg-foreground text-background px-4 py-3">
        <span className="font-heading text-xs font-bold">CANDIDATE</span>
        <span className="font-heading text-xs font-bold">APPLIED FOR</span>
        <span className="font-heading text-xs font-bold">DATE</span>
        <span className="font-heading text-xs font-bold">AI SCORE</span>
        <span className="font-heading text-xs font-bold">STATUS</span>
        <span className="font-heading text-xs font-bold text-right">
          ACTIONS
        </span>
      </div>
      {filteredApplications.length === 0 ? (
        <div className="p-12 text-center border-t-3 border-border">
          <p className="font-heading text-xl font-bold">
            NO APPLICATIONS FOUND
          </p>
          <p className="font-mono text-xs text-muted-foreground mt-2">
            TRY ADJUSTING YOUR FILTERS
          </p>
        </div>
      ) : (
        filteredApplications.map((app) => (
          <div
            key={app.id}
            className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr] px-4 py-4 border-t-3 border-border items-center hover:bg-muted"
          >
            <div>
              <p className="font-heading text-sm font-bold">
                {app.candidateName || "—"}
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                {app.candidateEmail}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold">
                {app.jobTitle || "—"}
              </p>
              <p className="font-mono text-[10px] text-muted-foreground">
                {app.jobCompany || "—"}
              </p>
            </div>
            <p className="font-mono text-xs">{app.appliedDate}</p>
            <span className="font-mono text-sm font-bold text-accent">
              {app.aiScore.toFixed(1)}
            </span>
            <Badge
              variant={statusVariant[app.status]}
              className="border-0 py-0.5 font-bold"
            >
              {app.status}
            </Badge>
            <div className="flex gap-1 justify-end">
              <Button
                nativeButton={false}
                render={<Link href={`/dashboard/applications/${app.id}`} />}
                variant="ghost"
                size="icon"
                title="VIEW"
              >
                <Eye size={14} />
              </Button>
              <Button type="button" variant="ghost" size="icon" title="SHORTLIST">
                <CheckCircle size={14} />
              </Button>
              <Button type="button" variant="ghost" size="icon" title="REJECT">
                <XCircle size={14} />
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ApplicationsTable;
