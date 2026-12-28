import type { Application, ApplicationStatus } from "../../types/application";
import ApplicationCard from "./ApplicationCard";
import { useDroppable } from "@dnd-kit/core";

type BoardColumnProps = {
  title: string;
  applications: Application[];
  onStatusChange: (id: string, status: ApplicationStatus) => void;
};

const BoardColumn = ({
  title,
  applications,
  onStatusChange,
}: BoardColumnProps) => {
  const { setNodeRef } = useDroppable({
    id: title,
  });

  let statusColor: string;

  if (title === "Applied") {
    statusColor = "bg-blue-50 text-blue-700";
  } else if (title === "Interview") {
    statusColor = "bg-amber-50 text-amber-700";
  } else if (title === "Offer") {
    statusColor = "bg-emerald-50 text-emerald-700";
  } else {
    statusColor = "bg-red-50 text-red-700";
  }

  const renderedApplications = applications.map((application) => {
    return (
      <ApplicationCard
        key={application.id}
        application={application}
        onStatusChange={onStatusChange}
      />
    );
  });
  return (
    <div
      ref={setNodeRef}
      className="bg-slate-50 border border-slate-200 p-4 rounded-xl min-w-72 shrink-0"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-800">{title}</h2>

        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor}`}
        >
          {applications.length}
        </span>
      </div>
      {applications.length > 0 ? (
        <div className="flex flex-col gap-3">{renderedApplications}</div>
      ) : (
        <p className="text-sm text-slate-400 text-center py-8">
          No applications yet
        </p>
      )}
    </div>
  );
};

export default BoardColumn;
