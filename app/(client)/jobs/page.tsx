import JobsListingWrapper from "@/components/jobs/JobsListingWrapper";
import { JobsData } from "@/data";

function JobsPage() {
  return <JobsListingWrapper jobs={JobsData} />;
}

export default JobsPage;
