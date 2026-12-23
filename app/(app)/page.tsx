import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Job Board</h1>
    <p>welcome to AI </p>
    <Link
      href="/jobs"
      className="mt-4 rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
    >
      Jobs
    </Link>
    </div>
  );
}
