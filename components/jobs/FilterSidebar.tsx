"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/context/jobs/JobsContext";

const selectStyle =
  "h-12.5 w-full border-3 border-input bg-background px-4 font-mono text-sm outline-none focus-visible:shadow-brutal-accent";

const typeOptions = [
  { value: "ALL", label: "ALL TYPES" },
  { value: "FULL-TIME", label: "FULL-TIME" },
  { value: "CONTRACT", label: "CONTRACT" },
  { value: "PART-TIME", label: "PART-TIME" },
];

const locationOptions = [
  { value: "ALL", label: "ALL LOCATIONS" },
  { value: "REMOTE", label: "REMOTE" },
  { value: "NEW YORK", label: "NEW YORK" },
  { value: "SAN FRANCISCO", label: "SAN FRANCISCO" },
  { value: "LONDON", label: "LONDON" },
  { value: "BERLIN", label: "BERLIN" },
];

function FilterSidebar() {
  const {
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    locationFilter,
    setLocationFilter,
  } = useJobs();

  return (
    <div className="space-y-6 border-3 border-border p-6 lg:col-span-1">
      <h3 className="border-b-3 border-border pb-2 font-heading text-sm font-bold">
        FILTERS
      </h3>

      <div className="flex flex-col gap-2">
        <Label htmlFor="search">Search</Label>
        <Input
          id="search"
          className="h-12.5 px-4"
          placeholder="ROLE, COMPANY, SKILL..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="job-type">Job Type</Label>
        <select
          id="job-type"
          className={selectStyle}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          {typeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="location">Location</Label>
        <select
          id="location"
          className={selectStyle}
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          {locationOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <Button variant="neon" className="h-12.5 w-full shadow-brutal-lg">
        APPLY FILTERS
      </Button>
    </div>
  );
}

export default FilterSidebar;
