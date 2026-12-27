import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-2 bg-white font-sans dark:bg-black">
      <h1 className="text-5xl font-bold tracking-tight">Job Board</h1>
      <p className="text-2xl">Welcome to Production App!</p>
      <Button
        nativeButton={false}
        render={<Link href="/jobs" />}
        size="lg"
        className="mt-2 h-12 px-6 text-lg bg-red-600 text-white hover:bg-red-700"
      >
        Browse Jobs
      </Button>
    </div>
  );
}
