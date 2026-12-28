import type { Application, ApplicationStatus } from "../../types/application";
import { useDraggable } from "@dnd-kit/core";
import { FaGripVertical } from "react-icons/fa";

type ApplicationCardProps = {
  application: Application;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
};

const ApplicationCard = ({
  application,
  onStatusChange,
}: ApplicationCardProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: application.id,
  });
  return (
    <div
      className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-grab"
      ref={setNodeRef}
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
      }}
    >
      <div className="flex justify-end mb-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing"
          aria-label="Drag application"
        >
          <FaGripVertical />
        </button>
      </div>
      <h3 className="text-sm font-semibold text-slate-800">
        {application.company}
      </h3>
      <p className="text-sm text-slate-600 mt-2">{application.position}</p>
      <p className="text-xs text-slate-400 mt-1">{application.location}</p>
      <p className="text-xs text-slate-400 mt-2">Applied: {application.date}</p>
      <select
        name="status"
        value={application.status}
        onChange={(e) =>
          onStatusChange(application.id, e.target.value as ApplicationStatus)
        }
        className="mt-4 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-400"
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  );
};

export default ApplicationCard;
