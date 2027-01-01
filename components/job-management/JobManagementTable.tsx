"use client";
// TODO (مؤقت): handleDeleteJob بيقفل البوب أب بس ومش بيمسح حاجة.
// يتبدّل بـ deleteJob(jobToDelete.id) لما نوصل للداتابيز.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DeletePopup from "@/components/common/DeletePopup";
import { cn } from "@/lib/utils";
import { Job } from "@/types";

const columns = ["TITLE", "COMPANY", "TYPE", "APPLICANTS", "POSTED", "ACTIONS"];

type Props = {
  jobs: Job[];
};

function JobManagementTable({ jobs }: Props) {
  const navigate = useRouter();
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  const onEditJob = (jobId: string) => {
    navigate.push(`/dashboard/jobs/${jobId}/edit`);
  };

  const handleDeleteJob = () => {
    console.log(`Deleting job with ID: ${jobToDelete?.id}`);
    setJobToDelete(null);
  };

  return (
    <div className="mt-8 overflow-x-auto border-3 border-border">
      <table className="w-full">
        <thead>
          <tr className="bg-foreground text-background">
            {columns.map((col, i) => (
              <th
                key={col}
                className={cn(
                  "px-4 py-3 text-left font-heading text-xs font-bold",
                  i < columns.length - 1 && "border-r-3 border-background"
                )}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, i) => (
            <tr
              key={job.id}
              className={cn(
                "hover:bg-accent/10",
                i > 0 && "border-t-3 border-border"
              )}
            >
              <td className="border-r-3 px-4 py-3 font-heading text-sm font-bold">
                {job.title}
              </td>
              <td className="border-r-3 px-4 py-3 font-mono text-sm uppercase">
                {job.company}
              </td>
              <td className="border-r-3 px-4 py-3">
                <Badge variant="neon" className="border-0 py-0.5">
                  {job.type}
                </Badge>
              </td>
              <td className="border-r-3 px-4 py-3 font-mono text-sm font-bold">
                {job.applicants}
              </td>
              <td className="border-r-3 px-4 py-3 font-mono text-xs text-muted-foreground">
                {job.posted}
              </td>
              <td className="px-4 py-3">
                <div className="flex">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-8 border-2 px-3.5 text-xs shadow-none! hover:translate-0 hover:shadow-none!"
                    onClick={() => onEditJob(job.id)}
                  >
                    EDIT
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    className="h-8 border-2 border-l-0 px-3 text-xs shadow-none! hover:translate-0 hover:shadow-none!"
                    onClick={() => setJobToDelete(job)}
                  >
                    DELETE
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <DeletePopup
        isOpen={jobToDelete !== null}
        onDelete={handleDeleteJob}
        onCancel={() => setJobToDelete(null)}
      />
    </div>
  );
}

export default JobManagementTable;
