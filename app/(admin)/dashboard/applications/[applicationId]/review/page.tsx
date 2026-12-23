import Link from "next/link";

export const instant = false;

type Props = {
  params: Promise<{ applicationId: string }>;
};

async function ApplicationReviewPage({ params }: Props) {
  const { applicationId } = await params;
  console.log(applicationId);
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-screen">
      <h1>Application Review</h1>
      <Link className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600" href={`/dashboard/applications/${applicationId}`}>Back to Application</Link>
    </div>
  );
}

export default ApplicationReviewPage;
