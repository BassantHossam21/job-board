import { Job } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  job: Job;
};

function JobDescription({ job }: Props) {
  return (
    <div className="border-3 border-border p-8 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-muted-foreground">
            {job.company} · {job.location}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold">{job.title}</h1>
        </div>
        <div className="text-right">
          <Badge variant="neon" className="px-3">
            {job.type}
          </Badge>
          <p className="mt-2 font-heading text-xl font-bold">{job.salary}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="px-3">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-8 border-t-3 border-border pt-6">
        <h3 className="mb-4 font-heading text-lg font-bold">DESCRIPTION</h3>
        <p className="text-sm leading-relaxed">{job.description}</p>
      </div>

      <div className="mt-8 border-t-3 border-border pt-6">
        <h3 className="mb-4 font-heading text-lg font-bold">REQUIREMENTS</h3>
        <ul className="space-y-2">
          {job.requirements.map((req, i) => (
            <li key={i} className="flex items-start gap-3 font-mono text-sm">
              <span className="font-bold text-accent">→</span> {req}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t-3 border-border pt-6">
        <Card className="bg-accent/10 py-6">
          <CardContent className="flex items-center gap-4 px-6">
            <span className="font-heading text-3xl font-bold text-accent">
              7.8
            </span>
            <div>
              <p className="font-heading text-sm font-bold">YOUR AI MATCH SCORE</p>
              <p className="font-mono text-xs text-muted-foreground">
                BASED ON YOUR PROFILE & SKILLS
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default JobDescription;
