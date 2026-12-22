import { FaPlus } from "react-icons/fa";
import ApplicationFilters from "../components/ui/ApplicationFilters";
import ApplicationsTable from "../components/ui/ApplicationsTable";
import ApplicationForm from "../components/ui/ApplicationForm";
import type { Application } from "../types/application";
import { useState } from "react";

const MyApplications = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);

  const handleCancel = (boolVal: boolean): void => {
    setIsFormOpen(boolVal);
  };

  const handleSave = (formDataVal: Application) => {
    setApplications((prevApplications) => [...prevApplications, formDataVal]);
  };

  const handleDelete = (id: string) => {
    setApplications((prevApplications) =>
      prevApplications.filter((application) => application.id !== id),
    );
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Applications</h1>
          <p className="text-sm text-slate-500">
            Manage and track all your job applications in one place.
          </p>
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2.5 flex gap-2 items-center"
          onClick={() => setIsFormOpen(true)}
        >
          <FaPlus /> Add Application
        </button>
      </div>
      <div className="mt-6">
        <ApplicationFilters />
      </div>
      <div className="mt-6">
        <ApplicationsTable
          applications={applications}
          onDelete={handleDelete}
        />
      </div>
      <div className="mt-6">
        {isFormOpen && (
          <ApplicationForm onCancel={handleCancel} onSave={handleSave} />
        )}
      </div>
    </div>
  );
};

export default MyApplications;
