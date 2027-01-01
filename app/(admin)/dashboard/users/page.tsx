// TODO (مؤقت): JobsData و ApplicationsData و CandidateData يتبدّلوا بـ
// getJobs() و getApplications() و getCandidates() (+ check على result.success).
import AdminPageHeader from "@/components/common/AdminPageHeader";
import UsersListingWrapper from "@/components/users/UsersListingWrapper";
import { JobsData, ApplicationsData, CandidateData } from "@/data";

function UsersPage() {
  return (
    <>
      <AdminPageHeader
        title="USERS"
        subtitle={`${CandidateData.length} ACTIVE USERS`}
        actionButtonLink="/dashboard/users/new"
        actionButtonVariant="neon"
        actionButtonText="+ CREATE USER"
      />
      <UsersListingWrapper
        jobs={JobsData}
        applications={ApplicationsData}
        candidates={CandidateData}
      />
    </>
  );
}

export default UsersPage;
