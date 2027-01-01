"use client";
// TODO (مؤقت): handleSubmit مش بيحفظ حاجة، بيرجع لـ /dashboard/jobs بس.
// لما يوصل action التعديل (updateJob) نربطه هنا.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Job } from "@/types";

const fieldStyle = "h-12.5 px-4";

const selectStyle =
  "h-12.5 w-full border-3 border-input bg-background px-4 font-mono text-sm outline-none focus-visible:shadow-brutal-accent";

const typeOptions = [
  { value: "FULL-TIME", label: "FULL-TIME" },
  { value: "PART-TIME", label: "PART-TIME" },
  { value: "CONTRACT", label: "CONTRACT" },
  { value: "FREELANCE", label: "FREELANCE" },
];

type Props = {
  job: Job;
};

function EditJobForm({ job }: Props) {
  const navigate = useRouter();

  const [form, setForm] = useState({
    title: job?.title || "",
    company: job?.company || "",
    location: job?.location || "",
    type: job?.type || "FULL-TIME",
    salary: job?.salary || "",
    description: job?.description || "",
    requirements: job?.requirements.join("\n") || "",
    tags: job?.tags.join(", ") || "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate.push("/dashboard/jobs");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-6 border-3 border-border p-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="title">Job Title</Label>
          <Input
            id="title"
            className={fieldStyle}
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            className={fieldStyle}
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            className={fieldStyle}
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="type">Type</Label>
          <select
            id="type"
            className={selectStyle}
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
          >
            {typeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="salary">Salary Range</Label>
          <Input
            id="salary"
            className={fieldStyle}
            value={form.salary}
            onChange={(e) => update("salary", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="tags">Tags (Comma Separated)</Label>
        <Input
          id="tags"
          className={fieldStyle}
          value={form.tags}
          onChange={(e) => update("tags", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          className="min-h-30 px-4 py-3"
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="requirements">Requirements (One Per Line)</Label>
        <Textarea
          id="requirements"
          className="min-h-25 px-4 py-3"
          value={form.requirements}
          onChange={(e) => update("requirements", e.target.value)}
        />
      </div>

      <div className="flex border-t-3 border-border pt-4">
        <Button
          type="submit"
          variant="neon"
          className="h-12 px-6 shadow-brutal-lg"
        >
          SAVE CHANGES
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-12 border-l-0 px-6 shadow-brutal-lg"
          onClick={() => navigate.push("/dashboard/jobs")}
        >
          CANCEL
        </Button>
      </div>
    </form>
  );
}

export default EditJobForm;
