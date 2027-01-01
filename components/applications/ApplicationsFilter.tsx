import { Search, Filter, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useApplications } from "@/context/applications/ApplicationsContext";
import { StatusFilters } from "@/types";

// على الموبايل الخانات تحت بعض (نشيل الحد اللي فوق)، وعلى lg جنب بعض (نشيل الحد الشمال)
const boxStyle =
  "flex h-12.5 items-center border-3 border-t-0 border-input bg-background lg:border-t-3 lg:border-l-0";

const selectStyle =
  "h-full cursor-pointer bg-transparent px-3 font-mono text-xs font-bold outline-none";

function ApplicationsFilter() {
  const {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    jobFilter,
    setJobFilter,
    jobs,
  } = useApplications();

  return (
    <div className="mt-6 flex flex-col lg:flex-row">
      <div className="relative flex-1">
        <Search
          className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
          size={16}
        />
        <Input
          className="h-12.5 pr-4 pl-11"
          placeholder="SEARCH BY NAME, EMAIL, ROLE..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={boxStyle}>
        <Filter size={14} className="ml-4 text-muted-foreground" />
        <select
          className={selectStyle}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {StatusFilters.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className={boxStyle}>
        <select
          className={selectStyle}
          value={jobFilter}
          onChange={(e) => setJobFilter(e.target.value)}
        >
          <option value="ALL">ALL JOBS</option>
          {jobs.map((j) => (
            <option key={j.id} value={j.id}>
              {j.title}
            </option>
          ))}
        </select>
        <ChevronDown size={14} className="mr-4 text-muted-foreground" />
      </div>
    </div>
  );
}

export default ApplicationsFilter;
