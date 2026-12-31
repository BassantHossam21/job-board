import Link from "next/link";
import { JobsData } from "@/data";
import JobNotFound from "@/components/jobs/JobNotFound";
import JobDescription from "@/components/jobs/JobDescription";
import JobApplyForm from "@/components/jobs/JobApplyForm";

export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

async function JobDetailsPage({ params }: Props) {
  const { id } = await params;
  const job = JobsData.find((job) => job.id === id);

  if (!job) {
    return <JobNotFound />;
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-8">
      <Link
        href="/jobs"
        className="font-mono text-sm text-muted-foreground hover:text-accent"
      >
        ← ALL POSITIONS
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3">
        <JobDescription job={job} />
        <JobApplyForm />
      </div>
    </div>
  );
}

export default JobDetailsPage;
