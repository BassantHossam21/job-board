// TODO (مؤقت): زراير EDIT و DELETE شكل بس ومش مربوطين بحاجة.
// EDIT: يودّي على /dashboard/jobs/[id]/edit
// DELETE: يفتح DeletePopup (shadcn alert-dialog) وبعدين يمسح من الداتابيز
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Job } from "@/types";

const columns = ["TITLE", "COMPANY", "TYPE", "APPLICANTS", "POSTED", "ACTIONS"];

type Props = {
  jobs: Job[];
};

function JobManagementTable({ jobs }: Props) {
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
                  >
                    EDIT
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    className="h-8 border-2 border-l-0 px-3 text-xs shadow-none! hover:translate-0 hover:shadow-none!"
                  >
                    DELETE
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default JobManagementTable;
