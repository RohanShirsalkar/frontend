import type { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconBgColor: string;
  iconColor: string;
}

export const StatsCard = ({ title, value, icon, iconBgColor, iconColor }: StatsCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-5 transition-transform hover:-translate-y-1 hover:shadow-md duration-200">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconBgColor} ${iconColor}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
};