import { Application } from "@/types";

// Helper to get all applications of a candidate
export function getCandidateApplications(
  candidateId: string,
  applications: Application[],
): Application[] {
  return applications.filter((a) => a.candidateId === candidateId);
}
