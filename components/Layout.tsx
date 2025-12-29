
import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  CheckCircle, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Bell, 
  Search, 
  Plus,
  Menu,
  X,
  UserRound
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ onLogout }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Users', icon: Users, path: '/users' },
    { label: 'Students', icon: GraduationCap, path: '/students' },
    { label: 'Instructors', icon: UserRound, path: '/instructors' },
    { label: 'Courses', icon: BookOpen, path: '/courses' },
    { label: 'Enrollments', icon: CheckCircle, path: '/enrollments' },
    { label: 'Reports', icon: BarChart3, path: '/reports' },
  ];

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-40 transition-transform lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
                <GraduationCap size={20} />
              </div>
              <div>
                <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none">EduAdmin</h1>
                <p className="text-slate-500 dark:text-slate-400 text-[10px] font-medium mt-1">MANAGEMENT PORTAL</p>
              </div>
            </div>
            <button className="ml-auto lg:hidden" onClick={() => setIsSidebarOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                  isActive(item.path) 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
              >
                <item.icon size={20} className={cn(isActive(item.path) ? "text-white" : "text-slate-400 group-hover:text-primary")} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}

            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
              <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Settings</p>
              <Link to="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <Settings size={20} />
                <span className="text-sm font-medium">General</span>
              </Link>
              <Link to="/help" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <HelpCircle size={20} />
                <span className="text-sm font-medium">Support</span>
              </Link>
              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors mt-4"
              >
                <LogOut size={20} />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <img 
                src="https://picsum.photos/id/64/100/100" 
                alt="User" 
                className="w-10 h-10 rounded-full border border-slate-200"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 dark:text-white truncate">Tom Cook</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">admin@edu.com</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 lg:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden lg:flex items-center max-w-lg w-96 relative">
              <Search className="absolute left-3 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search students, courses..." 
                className="w-full h-10 pl-10 pr-4 text-sm rounded-full bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white dark:border-slate-900"></span>
            </button>
            <Link 
              to="/enrollments" 
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              <Plus size={18} />
              <span>New Enrollment</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
