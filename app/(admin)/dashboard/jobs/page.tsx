import AdminPageHeader from "@/components/common/AdminPageHeader";
import JobManagementTable from "@/components/job-management/JobManagementTable";
import { JobsData } from "@/data";

function JobsManagementPage() {
  return (
    <>
      <AdminPageHeader
        title="JOB POSTS"
        subtitle={`${JobsData.length} ACTIVE LISTINGS`}
        actionButtonLink="/dashboard/jobs/new"
        actionButtonVariant="neon"
        actionButtonText="+ CREATE JOB"
      />
      <JobManagementTable jobs={JobsData} />
    </>
  );
}

export default JobsManagementPage;
