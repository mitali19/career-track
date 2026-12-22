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
