import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Job } from "@/types";

type Props = {
  jobs: Job[];
};

function FeaturedJobs({ jobs }: Props) {
  const featuredJobs = jobs.slice(0, 4);

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="font-heading text-4xl font-bold">FEATURED POSITIONS</h2>
          <p className="mt-2 font-mono text-sm text-muted-foreground">
            HAND-PICKED BY OUR AI
          </p>
        </div>
        <Button nativeButton={false} render={<Link href="/jobs" />} variant="outline" className="h-12 px-6 shadow-brutal-lg">
          VIEW ALL →
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {featuredJobs.map((job, i) => (
          <Link
            href={`/jobs/${job.id}`}
            key={job.id}
            className={cn(
              "group border-3 border-border p-6 hover:bg-accent/10",
              i > 0 && "border-t-0",
              i === 1 && "md:border-t-3",
              i % 2 !== 0 && "md:border-l-0"
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {job.company}
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold group-hover:text-accent">
                  {job.title}
                </h3>
              </div>
              <Badge variant="neon">{job.type}</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between text-sm">
              <span>{job.location}</span>
              <span className="font-bold">{job.salary}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export { FeaturedJobs };
