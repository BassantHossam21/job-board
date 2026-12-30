"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useJobs } from "@/context/jobs/JobsContext";

function JobCards() {
  const { search, typeFilter, locationFilter, jobs } = useJobs();
  const query = search.toLowerCase();

  const filtered = jobs.filter((j) => {
    const matchSearch =
      !query ||
      j.title.toLowerCase().includes(query) ||
      j.company.toLowerCase().includes(query) ||
      j.tags.some((t) => t.toLowerCase().includes(query));
    const matchType = typeFilter === "ALL" || j.type === typeFilter;
    const matchLocation =
      locationFilter === "ALL" ||
      j.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchSearch && matchType && matchLocation;
  });

  return (
    <div className="lg:col-span-3">
      {filtered.length === 0 ? (
        <div className="border-3 border-border p-16 text-center lg:border-l-0">
          <h3 className="font-heading text-2xl font-bold">NO JOBS FOUND</h3>
          <p className="mt-2 font-mono text-sm text-muted-foreground">
            TRY DIFFERENT FILTERS
          </p>
        </div>
      ) : (
        filtered.map((job, i) => (
          <Link
            href={`/jobs/${job.id}`}
            key={job.id}
            className={cn(
              "group flex flex-col items-start justify-between gap-4 border-3 border-border p-6 hover:bg-accent/10 md:flex-row lg:border-l-0",
              i > 0 && "border-t-0"
            )}
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <p className="font-mono text-xs text-muted-foreground">
                  {job.company}
                </p>
                <Badge variant="neon" className="border-0 py-0.5">
                  {job.type}
                </Badge>
              </div>
              <h3 className="mt-1 font-heading text-xl font-bold group-hover:text-accent">
                {job.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="py-0.5">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-sm">{job.location}</p>
              <p className="font-heading text-lg font-bold">{job.salary}</p>
              <p className="font-mono text-xs text-muted-foreground">
                {job.posted} · {job.applicants} APPLICANTS
              </p>
            </div>
          </Link>
        ))
      )}
    </div>
  );
}

export default JobCards;
