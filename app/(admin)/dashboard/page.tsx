import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentApplications from "@/components/dashboard/RecentApplications";
import { ApplicationsData, CandidateData, JobsData } from "@/data";

function DashboardPage() {
  const applications = ApplicationsData;

  const interviews = applications.filter(
    (c) => c.status === "INTERVIEW"
  ).length;

  const avgScore =
    applications.length > 0
      ? (
          applications.reduce((s, c) => s + c.aiScore, 0) / applications.length
        ).toFixed(1)
      : "—";

  return (
    <>
      <h1 className="font-heading text-4xl font-bold">OVERVIEW</h1>
      <p className="mt-1 font-mono text-sm text-muted-foreground">
        ADMIN DASHBOARD
      </p>

      <DashboardStats
        activeJobs={JobsData.length}
        totalCandidates={CandidateData.length}
        avgScore={avgScore}
        interviews={interviews}
      />
      <RecentApplications applications={applications} />
    </>
  );
}

export default DashboardPage;
