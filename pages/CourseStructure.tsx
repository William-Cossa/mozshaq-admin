
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Eye, 
  Plus, 
  GripVertical, 
  FileText, 
  Clock, 
  Edit3, 
  MoreVertical, 
  ChevronDown, 
  ChevronUp, 
  PlayCircle, 
  HelpCircle,
  CheckCircle,
  LayoutGrid
} from 'lucide-react';
import { cn } from '../lib/utils';

const CourseStructure: React.FC = () => {
  const { id } = useParams();
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({ 'mod-1': true });

  const toggleModule = (id: string) => {
    setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const modules = [
    {
      id: 'mod-1',
      title: 'Module 1: Foundations of Design',
      status: 'published',
      lessonsCount: 4,
      duration: '45 mins',
      lessons: [
        { id: 'les-1-1', title: '1.1 Introduction to Principles', type: 'video', duration: '12:30' },
        { id: 'les-1-2', title: '1.2 Design Quiz', type: 'quiz', info: '5 Questions' },
      ]
    },
    {
      id: 'mod-2',
      title: 'Module 2: Color Theory',
      status: 'draft',
      lessonsCount: 6,
      duration: '1h 15m',
      lessons: []
    },
    {
      id: 'mod-3',
      title: 'Module 3: Typography Mastery',
      status: 'published',
      lessonsCount: 3,
      duration: '30 mins',
      lessons: []
    },
    {
      id: 'mod-4',
      title: 'Module 4: Grid Systems',
      status: 'draft',
      lessonsCount: 0,
      duration: '0 mins',
      lessons: [],
      isDragging: true
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm font-medium">
        <Link to="/courses" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 transition-colors">Courses</Link>
        <span className="mx-2 text-slate-300">/</span>
        <span className="text-slate-500">Web Design 101</span>
        <span className="mx-2 text-slate-300">/</span>
        <span className="text-slate-900 dark:text-white">Modules</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Course Structure</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Organize your course modules and lessons.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 h-11 px-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-white text-sm font-bold hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
            <Eye size={18} className="text-slate-400" />
            <span>Preview</span>
          </button>
          <button className="flex items-center gap-2 h-11 px-5 rounded-xl bg-primary hover:bg-blue-700 text-white text-sm font-bold shadow-xl shadow-primary/20 transition-all active:scale-95">
            <Plus size={18} />
            <span>Add Module</span>
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Modules', value: '8' },
          { label: 'Total Lessons', value: '32' },
          { label: 'Total Duration', value: '4h 30m' },
          { label: 'Course Status', value: 'Published', status: true },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              {stat.value}
              {stat.status && <CheckCircle size={20} className="text-emerald-500" />}
            </p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* List Header */}
      <div className="flex items-center justify-between pt-4">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Module List</h3>
        <button className="text-sm font-bold text-primary hover:underline underline-offset-4">Collapse All</button>
      </div>

      {/* Module List */}
      <div className="space-y-4">
        {modules.map((mod) => (
          <div 
            key={mod.id} 
            className={cn(
              "group rounded-2xl border transition-all duration-200 overflow-hidden",
              mod.isDragging 
                ? "bg-primary/[0.02] border-primary border-dashed opacity-70 shadow-none scale-[0.99]" 
                : expandedModules[mod.id] 
                  ? "bg-white dark:bg-slate-900 border-primary shadow-lg shadow-primary/5" 
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm"
            )}
          >
            {/* Module Header */}
            <div 
              className="p-4 flex items-center gap-4 cursor-pointer"
              onClick={() => toggleModule(mod.id)}
            >
              <div className="text-slate-300 dark:text-slate-600 cursor-grab active:cursor-grabbing hover:text-primary transition-colors">
                <GripVertical size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h4 className="font-black text-lg text-slate-900 dark:text-white truncate">{mod.title}</h4>
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                    mod.status === 'published' 
                      ? "bg-green-50 text-green-700 border-green-100 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20" 
                      : "bg-slate-50 text-slate-600 border-slate-100 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
                  )}>
                    {mod.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                    <FileText size={14} />
                    <span>{mod.lessonsCount} Lessons</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                    <Clock size={14} />
                    <span>{mod.duration}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {mod.isDragging && <span className="text-xs font-black text-primary animate-pulse mr-2">Drop here to reorder</span>}
                <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                  <Edit3 size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                  <MoreVertical size={18} />
                </button>
                <button className={cn(
                  "p-2 rounded-lg transition-all",
                  expandedModules[mod.id] ? "bg-primary text-white" : "text-slate-400 hover:text-primary"
                )}>
                  {expandedModules[mod.id] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              </div>
            </div>

            {/* Module Expanded Content */}
            {expandedModules[mod.id] && !mod.isDragging && (
              <div className="px-14 pb-4 space-y-3">
                <div className="h-px bg-slate-100 dark:bg-slate-800 mb-4" />
                
                {mod.lessons.map(lesson => (
                  <div key={lesson.id} className="group/lesson flex items-center gap-3 p-3 bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-xl hover:border-primary/30 transition-all cursor-pointer">
                    <div className="text-slate-300 dark:text-slate-600 group-hover/lesson:text-primary transition-colors">
                      <GripVertical size={16} />
                    </div>
                    <div className={cn(
                      "size-8 rounded-lg flex items-center justify-center shrink-0",
                      lesson.type === 'video' ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
                    )}>
                      {lesson.type === 'video' ? <PlayCircle size={18} /> : <HelpCircle size={18} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{lesson.title}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lesson.type === 'video' ? `Video • ${lesson.duration}` : `Quiz • ${lesson.info}`}</p>
                    </div>
                    <div className="opacity-0 group-hover/lesson:opacity-100 transition-opacity">
                      <button className="p-1.5 text-slate-400 hover:text-primary"><Edit3 size={16} /></button>
                    </div>
                  </div>
                ))}

                <button className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center gap-2 text-slate-400 hover:text-primary hover:border-primary/50 hover:bg-primary/[0.02] transition-all font-bold text-sm">
                  <Plus size={18} />
                  <span>Add Lesson content</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty helper footer */}
      <div className="pt-8 flex flex-col items-center gap-4 opacity-40">
        <div className="size-12 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400">
           <LayoutGrid size={24} />
        </div>
        <p className="text-sm font-bold text-slate-400">Drag and drop modules to reorder. Changes are saved automatically.</p>
      </div>
    </div>
  );
};

export default CourseStructure;
