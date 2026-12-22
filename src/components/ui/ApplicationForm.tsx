import { nanoid } from "nanoid";
import type { Application, ApplicationStatus } from "../../types/application";

type ApplicationFormProps = {
  onCancel: (value: boolean) => void;
  onSave: (application: Application) => void;
  application?: Application | null;
};
const ApplicationForm = ({
  onCancel,
  onSave,
  application,
}: ApplicationFormProps) => {
  const handleCancelBtn = () => {
    onCancel(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    const statusVals = ["Applied", "Interview", "Offer", "Rejected"];
    const status = String(data.status);

    if (!statusVals.includes(status)) {
      return;
    }

    const newApplication: Application = {
      id: application?.id ?? nanoid(),
      company: String(data.company),
      position: String(data.position),
      location: String(data.location),
      date: String(data.date),
      status: status as ApplicationStatus,
      salary: Number(data.salary),
      url: String(data["job-url"]),
      notes: String(data.notes),
    };

    onSave(newApplication);
    onCancel(false);
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h1 className="text-lg font-semibold text-slate-800">
        Add New Application
      </h1>
      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
        onSubmit={handleSubmit}
      >
        <div className="my-2 flex flex-col gap-2">
          <label
            className=" text-slate-700 text-sm font-medium"
            htmlFor="company"
          >
            Company Name
          </label>
          <input
            id="company"
            name="company"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            type="text"
            defaultValue={application?.company ?? ""}
          />
        </div>
        <div className="my-2 flex flex-col gap-2">
          <label
            htmlFor="position"
            className=" text-slate-700 text-sm font-medium"
          >
            Job Position
          </label>
          <input
            id="position"
            name="position"
            type="text"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            defaultValue={application?.position ?? ""}
          />
        </div>
        <div className="my-2 flex flex-col gap-2">
          <label
            className=" text-slate-700 text-sm font-medium"
            htmlFor="location"
          >
            Location
          </label>
          <input
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            id="location"
            name="location"
            type="text"
            defaultValue={application?.location ?? ""}
          />
        </div>
        <div className="my-2 flex flex-col gap-2">
          <label className=" text-slate-700 text-sm font-medium" htmlFor="date">
            Applied Date
          </label>
          <input
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            id="date"
            name="date"
            type="date"
            defaultValue={application?.date ?? ""}
          />
        </div>
        <div className="my-2 flex flex-col gap-2">
          <label
            className=" text-slate-700 text-sm font-medium"
            htmlFor="status"
          >
            Status
          </label>
          <select
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            id="status"
            name="status"
            required
            defaultValue={application?.status ?? ""}
          >
            <option value="">Select Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <div className="my-2 flex flex-col gap-2">
          <label
            className=" text-slate-700 text-sm font-medium"
            htmlFor="salary"
          >
            Salary
          </label>
          <input
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            type="number"
            id="salary"
            name="salary"
            defaultValue={application?.salary ?? ""}
          />
        </div>
        <div className="my-2 flex flex-col gap-2">
          <label
            className=" text-slate-700 text-sm font-medium"
            htmlFor="job-url"
          >
            Job URL
          </label>
          <input
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            type="url"
            id="job-url"
            name="job-url"
            defaultValue={application?.url ?? ""}
          />
        </div>
        <div className="my-2 flex flex-col gap-2 md:col-span-2">
          <label
            className=" text-slate-700 text-sm font-medium"
            htmlFor="notes"
          >
            Notes
          </label>
          <textarea
            className=" w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 min-h-24 resize-y"
            id="notes"
            name="notes"
            placeholder="Write your notes here..."
            defaultValue={application?.notes ?? ""}
          />
        </div>
        <div className="flex gap-3 justify-end md:col-span-2">
          <button
            type="button"
            className="bg-white border border-slate-300 text-slate-950 rounded-md py-2 px-3 hover:bg-slate-50 transition-colors duration-300 cursor-pointer"
            onClick={handleCancelBtn}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 rounded-md text-white py-2 px-3 hover:bg-blue-700 transition-colors duration-300 cursor-pointer"
          >
            Save Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
