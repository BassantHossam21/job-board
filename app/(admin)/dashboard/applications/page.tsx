// TODO (مؤقت): JobsData و ApplicationsData و CandidateData يتبدّلوا بـ
// getJobs() و getApplications() و getCandidates() (+ check على result.success).
import AdminPageHeader from "@/components/common/AdminPageHeader";
import ApplicationsListingWrapper from "@/components/applications/ApplicationsListingWrapper";
import { JobsData, ApplicationsData, CandidateData } from "@/data";

function ApplicationsManagementPage() {
  return (
    <>
      <AdminPageHeader
        title="APPLICATIONS"
        subtitle={`${ApplicationsData.length} ACTIVE APPLICATIONS`}
        actionButtonLink="/dashboard/users"
        actionButtonVariant="outline"
        actionButtonText="VIEW ALL USERS →"
      />
      <ApplicationsListingWrapper
        jobs={JobsData}
        applications={ApplicationsData}
        candidates={CandidateData}
      />
    </>
  );
}

export default ApplicationsManagementPage;
