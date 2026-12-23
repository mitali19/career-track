export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type Application = {
  id: string;
  company: string;
  position: string;
  location: string;
  date: string;
  status: ApplicationStatus;
  salary: number;
  url: string;
  notes: string;
};

export type StatusFilter = ApplicationStatus | "all-status";

export type SortOrder =
  | "newest-first"
  | "oldest-first"
  | "company-name-asc"
  | "company-name-desc";
