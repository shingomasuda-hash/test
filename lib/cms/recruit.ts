import { jobPostings, recruitNotice } from "@/content/recruit";

export async function getOpenJobPostings() {
  return jobPostings.filter((j) => j.isOpen);
}

export async function getRecruitNotice() {
  return recruitNotice;
}
