"use client";
import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  handleCreateJob,
  CreateJobState,
} from "@/app/actions/jobs/jobs.action";

const fieldStyle = "h-12.5 px-4";

const selectStyle =
  "h-12.5 w-full border-3 border-input bg-background px-4 font-mono text-sm outline-none focus-visible:shadow-brutal-accent";

const errorStyle = "font-mono text-xs text-destructive";

const typeOptions = [
  { value: "", label: "SELECT TYPE" },
  { value: "FULL-TIME", label: "FULL-TIME" },
  { value: "PART-TIME", label: "PART-TIME" },
  { value: "CONTRACT", label: "CONTRACT" },
  { value: "FREELANCE", label: "FREELANCE" },
];

function CreateJobForm() {
  const navigate = useRouter();

  const [state, formAction, isPending] = useActionState<
    CreateJobState,
    FormData
  >(handleCreateJob, undefined);

  const errors = state?.errors;

  return (
    <form
      action={formAction}
      className="mt-8 space-y-6 border-3 border-border p-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="title">Job Title</Label>
          <Input
            id="title"
            name="title"
            className={fieldStyle}
            placeholder="e.g. SENIOR FRONTEND ENGINEER"
          />
          {errors?.title && <p className={errorStyle}>{errors.title[0]}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            className={fieldStyle}
            placeholder="e.g. NEXUS LABS"
          />
          {errors?.company && (
            <p className={errorStyle}>{errors.company[0]}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            name="location"
            className={fieldStyle}
            placeholder="e.g. REMOTE"
          />
          {errors?.location && (
            <p className={errorStyle}>{errors.location[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="type">Type</Label>
          <select id="type" name="type" className={selectStyle} defaultValue="">
            {typeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors?.type && <p className={errorStyle}>{errors.type[0]}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="salary">Salary Range</Label>
          <Input
            id="salary"
            name="salary"
            className={fieldStyle}
            placeholder="e.g. $140K–$180K"
          />
          {errors?.salary && <p className={errorStyle}>{errors.salary[0]}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="tags">Tags (Comma Separated)</Label>
        <Input
          id="tags"
          name="tags"
          className={fieldStyle}
          placeholder="e.g. REACT, TYPESCRIPT, WEBGL"
        />
        {errors?.tags && <p className={errorStyle}>{errors.tags[0]}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          className="min-h-30 px-4 py-3"
          placeholder="Describe the role, responsibilities, and what makes it exciting..."
        />
        {errors?.description && (
          <p className={errorStyle}>{errors.description[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="requirements">Requirements (One Per Line)</Label>
        <Textarea
          id="requirements"
          name="requirements"
          className="min-h-25 px-4 py-3"
          placeholder={"5+ years React\nTypeScript expert\nSystem design skills"}
        />
        {errors?.requirements && (
          <p className={errorStyle}>{errors.requirements[0]}</p>
        )}
      </div>

      <div className="flex border-t-3 border-border pt-4">
        <Button
          type="submit"
          variant="neon"
          className="h-12 px-6 shadow-brutal-lg"
          disabled={isPending}
        >
          {isPending ? "PUBLISHING..." : "PUBLISH JOB"}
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

export default CreateJobForm;
