import { FaSearch } from "react-icons/fa";

const ApplicationFilters = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex flex-1 min-w-0 items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3">
        <FaSearch className="text-slate-400" />
        <input
          type="text"
          className="flex-1 min-w-0 outline-none"
          placeholder="Search by company or position..."
        />
      </div>
      <div>
        <select
          name="status"
          className="w-full sm:w-auto bg-white border border-slate-200 rounded-lg px-4 py-3 outline-none sm:min-w-40"
        >
          <option value="all-status">All Status</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <div>
        <select
          name="sort-order"
          className="w-full sm:w-auto bg-white border border-slate-200 rounded-lg px-4 py-3 outline-none sm:min-w-40"
        >
          <option value="newest-first">Newest First</option>
          <option value="oldest-first">Oldest First</option>
          <option value="company-name-asc">Company Name (A-Z)</option>
          <option value="company-name-desc">Company Name (Z-A)</option>
        </select>
      </div>
    </div>
  );
};

export default ApplicationFilters;
