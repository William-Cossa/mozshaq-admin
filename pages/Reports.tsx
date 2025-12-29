
import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Download, 
  FileText, 
  PieChart as PieChartIcon, 
  BarChart3, 
  MoreHorizontal,
  ChevronDown,
  Calendar
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell, PieChart, Pie } from 'recharts';
import { formatCurrency } from '../lib/utils';

const deviceData = [
  { name: 'Desktop', value: 65, color: '#2b2bee' },
  { name: 'Mobile', value: 25, color: '#60a5fa' },
  { name: 'Tablet', value: 10, color: '#e2e8f0' },
];

const revenueData = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 6000 },
  { name: 'Thu', revenue: 5000 },
  { name: 'Fri', revenue: 8000 },
  { name: 'Sat', revenue: 2000 },
  { name: 'Sun', revenue: 3000 },
];

const Reports: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Reports & Analytics</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400 font-medium">Track key metrics, enrollment stats, and financial performance.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 h-11 px-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-white text-sm font-bold hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
            <Download size={18} />
            <span>Export CSV</span>
          </button>
          <button className="flex items-center gap-2 h-11 px-5 rounded-xl bg-primary hover:bg-blue-700 text-white text-sm font-bold shadow-xl shadow-primary/20 transition-all active:scale-95">
            <FileText size={18} />
            <span>Export PDF</span>
          </button>
        </div>
      </header>

      <section className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 h-10 px-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date Range:</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">Last 30 Days</span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
        <div className="flex items-center gap-2 h-10 px-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Course:</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">All</span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
        <button className="ml-auto text-sm font-bold text-primary hover:underline underline-offset-4">Reset Filters</button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '$124,500', trend: '+12.5%', up: true, icon: TrendingUp, color: 'text-emerald-500 bg-emerald-50' },
          { label: 'Active Students', value: '1,240', trend: '+5.2%', up: true, icon: GraduationCap, color: 'text-blue-500 bg-blue-50' },
          { label: 'Completion Rate', value: '82%', trend: '-2.1%', up: false, icon: TrendingDown, color: 'text-purple-500 bg-purple-50' },
          { label: 'New Signups', value: '345', trend: 'Last 7 days', up: true, icon: Calendar, color: 'text-orange-500 bg-orange-50' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{kpi.label}</p>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">{kpi.value}</h3>
              </div>
              <div className={cn("p-2 rounded-xl", kpi.color)}>
                <kpi.icon size={20} />
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <span className={kpi.up ? "text-emerald-500" : "text-red-500"}>{kpi.trend}</span>
              <span className="text-slate-400 font-medium">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Revenue Trends</h3>
            </div>
            <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <MoreHorizontal size={20} className="text-slate-400" />
            </button>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="revenue" fill="#2b2bee" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                <PieChartIcon size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Device Usage</h3>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-slate-900 dark:text-white">65%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Desktop</span>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-6">
            {deviceData.map(item => (
              <div key={item.name} className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <div className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{item.name}</span>
                </div>
                <span className="text-[10px] font-black text-slate-400">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Re-using local GraduationCap since it was defined in types/components
const GraduationCap = ({ size, className }: any) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

export default Reports;
