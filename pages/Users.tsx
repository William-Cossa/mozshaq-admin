
import React from 'react';
import { User } from '../types';
import { Search, Filter, Plus, ShieldCheck, Mail, ShieldAlert, BadgeInfo, Users as UsersIcon } from 'lucide-react';
import { cn } from '../lib/utils';

const mockUsers: User[] = [
  { id: '1', name: 'Sarah Jenkins', email: 'sarah.j@example.com', role: 'admin', status: 'active', lastLogin: '2 mins ago', avatar: 'https://picsum.photos/id/64/100/100' },
  { id: '2', name: 'Michael Chen', email: 'm.chen@example.com', role: 'manager', status: 'active', lastLogin: '1 day ago', avatar: 'https://picsum.photos/id/65/100/100' },
  { id: '3', name: 'John Doe', email: 'john.doe@university.edu', role: 'manager', status: 'pending', lastLogin: 'Never' },
  { id: '4', name: 'Emily Blunt', email: 'emily.b@example.com', role: 'manager', status: 'inactive', lastLogin: '2 months ago' },
  { id: '5', name: 'David Kim', email: 'd.kim@tech.io', role: 'manager', status: 'active', lastLogin: '5 hours ago' },
];

const Users: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">User Management</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400 font-medium">Manage access, roles, and status for all platform users.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all active:scale-95">
          <Plus size={18} />
          <span>Add New User</span>
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row gap-4 justify-between items-center">
        <div className="relative w-full lg:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border-none rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 transition-all" 
            placeholder="Search by name, email, or ID" 
            type="text"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Filter size={18} className="text-slate-400" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-[10px] uppercase tracking-widest text-slate-500 font-black">
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Last Login</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800">
            {mockUsers.map(user => (
              <tr key={user.id} className="group hover:bg-primary/[0.03] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-100 dark:border-slate-800">
                      {user.avatar ? <img src={user.avatar} className="size-full object-cover" /> : <UsersIcon size={20} className="text-slate-400" />}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 dark:text-white">{user.name}</span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs">{user.email}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                    {user.role === 'admin' ? <ShieldCheck size={16} className="text-primary" /> : <UsersIcon size={16} className="text-slate-400" />}
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                    user.status === 'active' ? "bg-green-50 text-green-700 border-green-100 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20" :
                    user.status === 'pending' ? "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20" :
                    "bg-slate-50 text-slate-700 border-slate-100 dark:bg-slate-700/50 dark:text-slate-400 dark:border-slate-600/50"
                  )}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500 font-medium">{user.lastLogin}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <Mail size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <BadgeInfo size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
