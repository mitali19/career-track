import { FaEdit, FaTrash } from "react-icons/fa";
import type { Application } from "../../types/application";

type ApplicationTableProps = {
  applications: Application[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

const ApplicationsTable = ({
  applications,
  onDelete,
  onEdit,
}: ApplicationTableProps) => {
  const renderedTableData = applications.map((application) => {
    let statusColor;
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
      <tr
        key={application.id}
        className="border-b border-slate-100 last:border-0"
      >
        <td className="px-4 py-4">{application.company}</td>
        <td className="px-4 py-4">{application.position}</td>
        <td className="px-4 py-4">{application.date}</td>
        <td className="px-4 py-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}
          >
            {application.status}
          </span>
        </td>
        <td className="px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-blue-500 hover:text-blue-700"
              aria-label={`Edit ${application.company} application`}
              onClick={() => onEdit(application.id)}
            >
              <FaEdit />
            </button>

            <button
              type="button"
              className="text-red-500 hover:text-red-700"
              aria-label={`Delete ${application.company} application`}
              onClick={() => onDelete(application.id)}
            >
              <FaTrash />
            </button>
          </div>
        </td>
      </tr>
    );
  });
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[700px]">
          <thead className="bg-slate-50 text-slate-500 [&_th]:px-4 [&_th]:py-3 [&_th]:font-medium">
            <tr>
              <th>Company</th>
              <th>Position</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>{renderedTableData}</tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplicationsTable;
