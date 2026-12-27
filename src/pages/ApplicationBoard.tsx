import BoardColumn from "../components/ui/BoardColumn";
import type { ApplicationStatus } from "../types/application";
import { useApplications } from "../hooks/useApplications";
import { DndContext } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";

const statuses: ApplicationStatus[] = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

const ApplicationBoard = () => {
  const { applications, setApplications } = useApplications();

  const handleStatusChange = (id: string, newStatus: ApplicationStatus) => {
    setApplications((prevApplications) =>
      prevApplications.map((application) => {
        if (application.id === id) {
          return { ...application, status: newStatus };
        }
        return application;
      }),
    );
  };

  const renderedBoardColumns = statuses.map((status) => {
    const filteredApplications = applications.filter(
      (application) => application.status === status,
    );
    return (
      <BoardColumn
        key={status}
        title={status}
        applications={filteredApplications}
        onStatusChange={handleStatusChange}
      ></BoardColumn>
    );
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const applicationId = String(active.id);
    const newStatus = over.id as ApplicationStatus;

    handleStatusChange(applicationId, newStatus);
  };
  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div>
        <h1>Application Board</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {renderedBoardColumns}
        </div>
      </div>
    </DndContext>
  );
};

export default ApplicationBoard;
