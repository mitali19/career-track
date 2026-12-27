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
    <div ref={setNodeRef} className="bg-slate-100 p-4 rounded-xl min-w-80">
      <h2 className="text-base font-semibold mb-4">{title}</h2>
      {applications.length > 0 ? (
        <div className="flex flex-col gap-3">{renderedApplications}</div>
      ) : (
        <p>No applications yet.</p>
      )}
    </div>
  );
};

export default BoardColumn;
