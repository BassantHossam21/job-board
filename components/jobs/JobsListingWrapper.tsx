import ClientPageHeader from "@/components/common/ClientPageHeader";
import JobsProvider from "@/context/jobs/JobsProvider";
import { Job } from "@/types";
import FilterSidebar from "./FilterSidebar";
import JobCards from "./JobCards";

type Props = {
  jobs: Job[];
};

function JobsListingWrapper({ jobs }: Props) {
  return (
    <JobsProvider jobs={jobs}>
      <div className="mx-auto w-full max-w-7xl px-6 py-8">
        <ClientPageHeader
          title="ALL POSITIONS"
          subtitle={`${jobs.length} OPEN ROLES`}
        />
        <div className="grid grid-cols-1 lg:grid-cols-4">
          <FilterSidebar />
          <JobCards />
        </div>
      </div>
    </JobsProvider>
  );
}

export default JobsListingWrapper;
