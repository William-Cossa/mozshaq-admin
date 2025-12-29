
import React from 'react';
import { Users, GraduationCap, CheckCircle, BookOpen, TrendingUp, MoreHorizontal, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const data = [
  { name: 'Jan', enrollments: 400 },
  { name: 'Feb', enrollments: 300 },
  { name: 'Mar', enrollments: 600 },
  { name: 'Apr', enrollments: 800 },
  { name: 'May', enrollments: 500 },
  { name: 'Jun', enrollments: 900 },
  { name: 'Jul', enrollments: 1100 },
];

const performanceData = [
  { label: 'A', value: 45, color: '#10b981' },
  { label: 'B', value: 65, color: '#2b2bee' },
  { label: 'C', value: 30, color: '#f59e0b' },
  { label: 'D', value: 15, color: '#ef4444' },
];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-4 group hover:border-primary/50 transition-all duration-300">
    <div className="flex items-start justify-between">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={24} />
      </div>
      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">
        <TrendingUp size={14} />
        {trend}
      </span>
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">{value}</h3>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Dashboard Overview</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, here's what's happening with your academy today.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 py-2 px-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
          <Calendar size={18} />
          <span>Last 30 Days</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="12,450" icon={Users} trend="+5.2%" color="bg-blue-50 text-blue-600 dark:bg-blue-900/20" />
        <StatCard title="Total Students" value="8,320" icon={GraduationCap} trend="+2.4%" color="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20" />
        <StatCard title="Active Enrollments" value="1,240" icon={CheckCircle} trend="+12%" color="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" />
        <StatCard title="Total Courses" value="48" icon={BookOpen} trend="0%" color="bg-orange-50 text-orange-600 dark:bg-orange-900/20" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Enrollment Trends</h3>
            <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2b2bee" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2b2bee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="enrollments" stroke="#2b2bee" strokeWidth={3} fillOpacity={1} fill="url(#colorEnroll)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-8 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Performance</h3>
            <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium">Average Grade</span>
                <span className="font-black text-slate-900 dark:text-white text-lg">B+ (84%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Utils for class names
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

export default Dashboard;
