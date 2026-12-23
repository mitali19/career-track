import { FaSearch } from "react-icons/fa";
import type { SortOrder, StatusFilter } from "../../types/application";

type ApplicationFiltersProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  sortOrder: SortOrder;
  onSortChange: (value: SortOrder) => void;
};

const ApplicationFilters = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sortOrder,
  onSortChange,
}: ApplicationFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex flex-1 min-w-0 items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3">
        <FaSearch className="text-slate-400" />
        <input
          type="text"
          className="flex-1 min-w-0 outline-none"
          placeholder="Search by company or position..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div>
        <select
          name="status"
          className="w-full sm:w-auto bg-white border border-slate-200 rounded-lg px-4 py-3 outline-none sm:min-w-40"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
        >
          <option value="all-status">All Status</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
      <div>
        <select
          name="sort-order"
          className="w-full sm:w-auto bg-white border border-slate-200 rounded-lg px-4 py-3 outline-none sm:min-w-40"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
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
