export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type RecentApplication = {
  id: string;
  company: string;
  position: string;
  appliedDate: string;
  status: ApplicationStatus;
};

type RecentApplicationsProps = {
  applications: RecentApplication[];
};

const RecentApplications = ({ applications }: RecentApplicationsProps) => {
  const renderedApplications = applications.map((application) => {
    let statusColor: string;
    if (application.status === "Applied") {
      statusColor = "bg-blue-50 text-blue-700";
    } else if (application.status === "Interview") {
      statusColor = "bg-amber-50 text-amber-700";
    } else if (application.status === "Offer") {
      statusColor = "bg-emerald-50 text-emerald-700";
    } else {
      statusColor = "bg-red-50 text-red-700";
    }
    return (
      <div
        key={application.id}
        className="p-3 border-b border-slate-100 last:border-0 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <div className="font-medium text-slate-800">
            {application.company}
          </div>
          <div className="text-sm text-slate-500">{application.position}</div>
        </div>
        <div className="text-sm text-slate-500">{application.appliedDate}</div>
        <div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}
          >
            {application.status}
          </span>
        </div>
      </div>
    );
  });
  return (
    <div className="mt-8">
      <h1 className="text-lg font-semibold text-slate-800">
        Recent Applications
      </h1>
      <h4 className="text-sm text-slate-500 mt-1">
        Track your latest job applications.
      </h4>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mt-6">
        {applications.length > 0 ? (
          renderedApplications
        ) : (
          <div className="text-center py-8">
            <p className="text-sm font-medium text-slate-700">
              No applications yet
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Your recent job applications will appear here once you start
              tracking them.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentApplications;
