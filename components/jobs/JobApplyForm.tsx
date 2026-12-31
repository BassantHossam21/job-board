// TODO (مؤقت): الفورم شكل بس ومش بيبعت حاجة.
// لما يوصل applications.action: نرجّع "use client" + useActionState(handleApplyToJob)
// + useParams للـ jobId (input hidden) + عرض الأخطاء تحت كل خانة (text-destructive)
// + الزرار يبقى type="submit".
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function JobApplyForm() {
  return (
    <form className="border-3 border-border p-8 lg:border-l-0">
      <h3 className="mb-6 border-b-3 border-border pb-4 font-heading text-xl font-bold">
        APPLY NOW
      </h3>
      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="candidateName">Full Name</Label>
          <Input
            id="candidateName"
            name="candidateName"
            className="h-12.5 px-4"
            placeholder="YOUR NAME"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="candidateEmail">Email</Label>
          <Input
            id="candidateEmail"
            name="candidateEmail"
            className="h-12.5 px-4"
            placeholder="YOUR@EMAIL.COM"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="candidateLinkedin">Linkedin</Label>
          <Input
            id="candidateLinkedin"
            name="candidateLinkedin"
            className="h-12.5 px-4"
            placeholder="LINKEDIN.COM/IN/..."
          />
        </div>
        {/* TODO: add resume file upload */}
        <div className="flex flex-col gap-2">
          <Label>Resume</Label>
          <div className="cursor-pointer border-3 border-dashed border-border p-8 text-center hover:bg-accent/10">
            <p className="font-mono text-sm font-bold">DROP FILE HERE</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              PDF, DOC — MAX 5MB
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="candidateCoverLetter">Cover Note</Label>
          <Textarea
            id="candidateCoverLetter"
            name="candidateCoverLetter"
            className="min-h-30 px-4 py-4"
            placeholder="WHY THIS ROLE?"
          />
        </div>
        <Button
          type="button"
          variant="neon"
          className="mt-6 h-12.5 w-full shadow-brutal-lg"
        >
          SUBMIT APPLICATION →
        </Button>
      </div>
    </form>
  );
}

export default JobApplyForm;
