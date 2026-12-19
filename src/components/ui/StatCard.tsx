import type { IconType } from "react-icons";

type StatCardProps = {
  title: string;
  value: number;
  icon: IconType;
  color: string;
};

const StatCard = ({ title, value, icon, color }: StatCardProps) => {
  const Icon = icon;
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{value}</h1>
        <h3 className="text-sm text-slate-500">{title}</h3>
      </div>
      <Icon className={`text-2xl ${color}`}></Icon>
    </div>
  );
};

export default StatCard;
