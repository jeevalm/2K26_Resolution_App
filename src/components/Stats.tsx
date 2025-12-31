import { Target, TrendingUp, Award } from 'lucide-react';
import type { Resolution } from '../App';

interface StatsProps {
  resolutions: Resolution[];
}

export function Stats({ resolutions }: StatsProps) {
  const totalResolutions = resolutions.length;
  const completedResolutions = resolutions.filter(r => r.completed).length;
  const averageProgress = totalResolutions > 0
    ? Math.round(resolutions.reduce((sum, r) => sum + r.progress, 0) / totalResolutions)
    : 0;

  const stats = [
    {
      icon: Target,
      label: 'Total Goals',
      value: totalResolutions,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Award,
      label: 'Completed',
      value: completedResolutions,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: TrendingUp,
      label: 'Avg Progress',
      value: `${averageProgress}%`,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md border border-purple-100 p-6 flex items-center gap-4"
        >
          <div className={`${stat.bgColor} p-3 rounded-lg`}>
            <stat.icon className={`w-6 h-6 ${stat.color}`} />
          </div>
          <div>
            <p className="text-gray-600">{stat.label}</p>
            <p className={`${stat.color}`}>{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
