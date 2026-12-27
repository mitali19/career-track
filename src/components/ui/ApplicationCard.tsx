import type { Application, ApplicationStatus } from "../../types/application";
import { useDraggable } from "@dnd-kit/core";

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
      className="bg-white p-3 rounded-xl cursor-grab"
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
      }}
    >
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
};

export default ApplicationCard;
