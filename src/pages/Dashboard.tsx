import StatCard from "../components/ui/StatCard";
import RecentApplications from "../components/ui/RecentApplications";
import RecentActivity from "../components/ui/RecentActivity";
import { FaBriefcase } from "react-icons/fa";
import { GrSchedule } from "react-icons/gr";
import { BsFillEnvelopeCheckFill, BsEnvelopeXFill } from "react-icons/bs";
import { useApplications } from "../hooks/useApplications";

const Dashboard = () => {
  const { applications } = useApplications();
  const activities = applications.map((application) => {
    let description = "";

    switch (application.status) {
      case "Applied":
        description = "Application submitted.";
        break;

      case "Interview":
        description = "Interview stage.";
        break;

      case "Offer":
        description = "Offer received.";
        break;

      case "Rejected":
        description = "Application rejected.";
        break;
    }

    return {
      id: application.id,
      company: application.company,
      date: application.date,
      type: application.status,
      description,
    };
  });
  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)
    .map((application) => {
      return {
        id: application.id,
        company: application.company,
        date: application.date,
        type: application.status,
      };
    });

  const totalApplications = applications.length;
  const interviews = applications.filter(
    (application) => application.status === "Interview",
  ).length;
  const offers = applications.filter(
    (application) => application.status === "Offer",
  ).length;
  const rejections = applications.filter(
    (application) => application.status === "Rejected",
  ).length;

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
          value={totalApplications}
          icon={FaBriefcase}
          color="text-blue-500"
        />
        <StatCard
          title="Interviews Scheduled"
          value={interviews}
          icon={GrSchedule}
          color="text-amber-600"
        />
        <StatCard
          title="Offers Received"
          value={offers}
          icon={BsFillEnvelopeCheckFill}
          color="text-emerald-500"
        />
        <StatCard
          title="Applications Rejected"
          value={rejections}
          icon={BsEnvelopeXFill}
          color="text-red-500"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentApplications applications={recentApplications} />
        <RecentActivity activities={activities} />
      </div>
    </div>
  );
};

export default Dashboard;
