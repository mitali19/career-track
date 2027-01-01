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
  const { applications, editApplication } = useApplications();

  const handleStatusChange = async (
    id: string,
    newStatus: ApplicationStatus,
  ) => {
    const existingApplication = applications.find(
      (application) => application.id === id,
    );
    if (!existingApplication) return;
    const updatedApplication = { ...existingApplication, status: newStatus };
    await editApplication(updatedApplication);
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Application Board
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Track your job applications through every stage.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg px-4 py-2">
            <span className="text-sm text-slate-500">Total Applications</span>
            <span className="ml-2 font-semibold text-slate-800">
              {applications.length}
            </span>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {renderedBoardColumns}
        </div>
      </div>
    </DndContext>
  );
};

export default ApplicationBoard;
