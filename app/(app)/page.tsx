import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-5xl">Job Board</CardTitle>
          <CardDescription className="text-xl">
            Welcome to Production App!
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button
            nativeButton={false}
            render={<Link href="/jobs" />}
            variant="neon"
            size="lg"
            className="h-12 w-full text-lg"
          >
            Browse Jobs
          </Button>
          <div className="flex flex-col gap-1">
            <label htmlFor="search" className="text-xs font-bold uppercase">
              Search
            </label>
            <Input id="search" placeholder="Search jobs..." />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
