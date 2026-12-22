import { FaPlus } from "react-icons/fa";
import ApplicationFilters from "../components/ui/ApplicationFilters";
import ApplicationsTable from "../components/ui/ApplicationsTable";
import ApplicationForm from "../components/ui/ApplicationForm";
import type { Application } from "../types/application";
import { useState } from "react";

const MyApplications = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);

  const [editingApplication, setEditingApplication] =
    useState<Application | null>(null);

  const handleCancel = (boolVal: boolean): void => {
    setIsFormOpen(boolVal);
  };

  const handleSave = (formDataVal: Application) => {
    if (editingApplication) {
      // Update the existing application
      setApplications((prevApplications) =>
        prevApplications.map((application) => {
          if (application.id === formDataVal.id) {
            return formDataVal;
          } else {
            return application;
          }
        }),
      );
    } else {
      // Add a new application
      setApplications((prevApplications) => [...prevApplications, formDataVal]);
    }

    // Reset edit mode after saving
    setEditingApplication(null);
  };

  const handleDelete = (id: string) => {
    setApplications((prevApplications) =>
      prevApplications.filter((application) => application.id !== id),
    );
  };

  const handleEdit = (id: string) => {
    const selectedApplication = applications.find(
      (application) => application.id === id,
    );
    if (selectedApplication) {
      setEditingApplication(selectedApplication);
      setIsFormOpen(true);
    }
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
          onClick={() => {
            setEditingApplication(null);
            setIsFormOpen(true);
          }}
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
          onEdit={handleEdit}
        />
      </div>
      <div className="mt-6">
        {isFormOpen && (
          <ApplicationForm
            onCancel={handleCancel}
            onSave={handleSave}
            application={editingApplication}
          />
        )}
      </div>
    </div>
  );
};

export default MyApplications;
