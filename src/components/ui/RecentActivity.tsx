type ActivityType = "Applied" | "Interview" | "Offer" | "Rejected";

export type Activity = {
  id: string;
  company: string;
  description: string;
  date: string;
  type: ActivityType;
};

type RecentActivityProps = {
  activities: Activity[];
};

const RecentActivity = ({ activities }: RecentActivityProps) => {
  const renderedActivities = activities.map((activity) => {
    let indicatorColor: string;
    if (activity.type === "Applied") {
      indicatorColor = "bg-blue-500";
    } else if (activity.type === "Interview") {
      indicatorColor = "bg-amber-500";
    } else if (activity.type === "Offer") {
      indicatorColor = "bg-emerald-500";
    } else {
      indicatorColor = "bg-red-500";
    }

    return (
      <div
        key={activity.id}
        className="flex items-start justify-between gap-4 py-4"
      >
        <div className="flex items-stretch gap-3">
          <div className="flex flex-col items-center">
            <div
              className={`w-2.5 h-2.5 rounded-full mt-1.5 ${indicatorColor}`}
            ></div>
            <div className="w-px flex-1 bg-slate-200"></div>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-800">
              {activity.company}
            </div>
            <div className="text-sm text-slate-500 mt-1">
              {activity.description}
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-400 whitespace-nowrap">
          {activity.date}
        </div>
      </div>
    );
  });
  return (
    <div className="mt-8">
      <h1 className="text-lg font-semibold text-slate-800">Recent Activity</h1>
      <p className="text-sm text-slate-500 mt-1">
        Stay updated with your latest job search activities.
      </p>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mt-6">
        {renderedActivities}
      </div>{" "}
    </div>
  );
};

export default RecentActivity;
