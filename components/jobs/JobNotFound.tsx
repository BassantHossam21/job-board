import Link from "next/link";
import { Button } from "@/components/ui/button";

function JobNotFound() {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-16 text-center">
      <h1 className="font-heading text-4xl font-bold">JOB NOT FOUND</h1>
      <Button
        nativeButton={false}
        render={<Link href="/jobs" />}
        variant="outline"
        className="mt-6 h-12 px-6 shadow-brutal-lg"
      >
        ← BACK TO JOBS
      </Button>
    </div>
  );
}

export default JobNotFound;
