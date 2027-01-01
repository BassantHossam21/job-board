// TODO (مؤقت): JobsData.find(...) يتبدّل بـ getJob(jobId) من services/jobs/jobs.service
// (مع check على result.success) لما نوصل للداتابيز.
import { JobsData } from "@/data";
import AdminPageHeader from "@/components/common/AdminPageHeader";
import EditJobForm from "@/components/job-management/EditJobForm";
import JobNotFound from "@/components/jobs/JobNotFound";

export const instant = false;

type Props = {
  params: Promise<{ jobId: string }>;
};

async function EditJobPage({ params }: Props) {
  const { jobId } = await params;
  const job = JobsData.find((job) => job.id === jobId);

  if (!job) {
    return <JobNotFound />;
  }

  return (
    <>
      <AdminPageHeader
        title="EDIT JOB"
        subtitle={`ID: ${job.id} — ${job.title}`}
        actionButtonLink="/dashboard/jobs"
        actionButtonVariant="outline"
        actionButtonText="← BACK"
      />
      <EditJobForm job={job} />
    </>
  );
}

export default EditJobPage;
