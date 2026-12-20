import StatCard from "../components/ui/StatCard";
import RecentApplications, {
  type RecentApplication,
} from "../components/ui/RecentApplications";

import { FaBriefcase } from "react-icons/fa";
import { GrSchedule } from "react-icons/gr";
import { BsFillEnvelopeCheckFill, BsEnvelopeXFill } from "react-icons/bs";

const applications: RecentApplication[] = [
  {
    id: "1",
    company: "Google",
    position: "Frontend Developer",
    appliedDate: "15 Dec 2026",
    status: "Interview",
  },
  {
    id: "2",
    company: "Microsoft",
    position: "React Developer",
    appliedDate: "12 Dec 2026",
    status: "Applied",
  },
];

const Dashboard = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <h3 className="text-base text-gray-600">
          Welcome back! Here's your job search overview.
        </h3>
      </div>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={24}
          icon={FaBriefcase}
          color="text-blue-500"
        />
        <StatCard
          title="Interviews Scheduled"
          value={12}
          icon={GrSchedule}
          color="text-amber-600"
        />
        <StatCard
          title="Offers Received"
          value={3}
          icon={BsFillEnvelopeCheckFill}
          color="text-emerald-500"
        />
        <StatCard
          title="Applications Rejected"
          value={8}
          icon={BsEnvelopeXFill}
          color="text-red-500"
        />
      </div>
      <RecentApplications applications={applications} />
    </div>
  );
};

export default Dashboard;
