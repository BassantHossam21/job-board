import Link from "next/link";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "ACTIVE JOBS", value: "13" },
  { label: "APPLICATIONS TODAY", value: "127" },
  { label: "AVG MATCH SCORE", value: "7.8" },
  { label: "AI ENGINE", value: "● ONLINE" },
];

function HeroSection() {
  return (
    <section className="border-b-3 border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="font-heading text-6xl leading-none font-bold tracking-tight lg:text-8xl">
              GET HIRED.
              <br />
              <span className="text-accent">FASTER.</span>
            </h1>
            <p className="mt-8 max-w-lg font-mono text-lg leading-relaxed text-muted-foreground">
              AI-POWERED JOB MATCHING THAT CUTS THROUGH THE NOISE. NO FLUFF. NO
              GHOST JOBS. JUST REAL OPPORTUNITIES MATCHED TO YOUR SKILLS.
            </p>
            <div className="mt-10 flex">
              <Button nativeButton={false} render={<Link href="/jobs" />} variant="neon" className="h-11 border-neon px-5">
                BROWSE JOBS →
              </Button>
            </div>
          </div>
          <div className="border-3 border-accent bg-background p-8 text-foreground">
            <p className="mb-4 font-mono text-xs text-muted-foreground">
              SYSTEM STATUS
            </p>
            <div className="space-y-3 text-sm">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex justify-between ${
                    i < stats.length - 1 ? "border-b-3 border-muted pb-2" : ""
                  }`}
                >
                  <span>{stat.label}</span>
                  <span className="font-bold text-accent">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { HeroSection };
