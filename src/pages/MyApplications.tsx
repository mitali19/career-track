import { FaPlus } from "react-icons/fa";
import ApplicationFilters from "../components/ui/ApplicationFilters";
import ApplicationsTable from "../components/ui/ApplicationsTable";
import ApplicationForm from "../components/ui/ApplicationForm";

const MyApplications = () => {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Applications</h1>
          <p className="text-sm text-slate-500">
            Manage and track all your job applications in one place.
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2.5 flex gap-2 items-center">
          <FaPlus /> Add Application
        </button>
      </div>
      <div className="mt-6">
        <ApplicationFilters />
      </div>
      <div className="mt-6">
        <ApplicationsTable />
      </div>
      <div className="mt-6">
        <ApplicationForm />
      </div>
    </div>
  );
};

export default MyApplications;
