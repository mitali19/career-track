import { FaPlus } from "react-icons/fa";
import ApplicationFilters from "../components/ui/ApplicationFilters";
import ApplicationsTable from "../components/ui/ApplicationsTable";
import ApplicationForm from "../components/ui/ApplicationForm";
import type {
  Application,
  StatusFilter,
  SortOrder,
} from "../types/application";
import { useState } from "react";

const MyApplications = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [applications, setApplications] = useState<Application[]>([]);

  const [editingApplication, setEditingApplication] =
    useState<Application | null>(null);

  const [searchTerm, setSearchTerm] = useState<string>("");

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all-status");

  const [sortOrder, setSortOrder] = useState<SortOrder>("newest-first");

  const filteredApplications = applications.filter((application) => {
    const matchesStatus =
      statusFilter === "all-status" || application.status === statusFilter;
    const matchesSearch =
      application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.position.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });
  console.log(
    filteredApplications.map((app) => ({
      company: app.company,
      date: app.date,
      timestamp: new Date(app.date).getTime(),
    })),
  );
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    const valueA = a.company;
    const valueB = b.company;
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    if (sortOrder === "company-name-asc") {
      return valueA.localeCompare(valueB);
    } else if (sortOrder === "company-name-desc") {
      return valueB.localeCompare(valueA);
    } else if (sortOrder === "newest-first") {
      return dateB - dateA;
    } else if (sortOrder === "oldest-first") {
      return dateA - dateB;
    }
    return 0;
  });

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
        <ApplicationFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
      </div>
      <div className="mt-6">
        <ApplicationsTable
          applications={sortedApplications}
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
