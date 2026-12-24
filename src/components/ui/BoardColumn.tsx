import type { Application } from "../../types/application";

type BoardColumnProps = {
  title: string;
  applications: Application[];
};

const BoardColumn = ({ title, applications }: BoardColumnProps) => {
  const renderedApplications = applications.map((application) => {
    return (
      <div key={application.id} className="bg-white p-3 rounded-xl  ">
        <h3 className="text-base font-semibold mb-3">{application.company}</h3>
        <p>{application.position}</p>
        <p>{application.location}</p>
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
