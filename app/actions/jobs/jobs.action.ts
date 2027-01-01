"use server";

// TODO (مؤقت): action وهمي عشان الفورم يشتغل.
// يتبدل بالـ action الحقيقي (validation + حفظ في الـ DB + redirect).

export type CreateJobState =
  | {
      errors?: {
        title?: string[];
        company?: string[];
        location?: string[];
        type?: string[];
        salary?: string[];
        tags?: string[];
        description?: string[];
        requirements?: string[];
      };
    }
  | undefined;

export async function handleCreateJob(
  _prevState: CreateJobState,
  _formData: FormData,
): Promise<CreateJobState> {
  return undefined;
}
