import type { Application, ApplicationStatus } from "../../types/application";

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
  const renderedApplications = applications.map((application) => {
    return (
      <div key={application.id} className="bg-white p-3 rounded-xl  ">
        <h3 className="text-base font-semibold mb-3">{application.company}</h3>
        <p>{application.position}</p>
        <p>{application.location}</p>
        <select
          name="status"
          value={application.status}
          onChange={(e) =>
            onStatusChange(application.id, e.target.value as ApplicationStatus)
          }
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
    );
  });
  return (
    <div className="bg-slate-100 p-4 rounded-xl min-w-80">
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
