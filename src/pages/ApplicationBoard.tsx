import BoardColumn from "../components/ui/BoardColumn";
import type { ApplicationStatus } from "../types/application";
import { useApplications } from "../hooks/useApplications";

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

  return (
    <div>
      <h1>Application Board</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {renderedBoardColumns}
      </div>
    </div>
  );
};

export default ApplicationBoard;
