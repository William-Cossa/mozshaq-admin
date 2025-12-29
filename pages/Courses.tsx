
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, MoreVertical, Users, Clock, Library, ListTree, Edit3, Globe, MapPin, Layers } from 'lucide-react';
import { Course } from '../types';
import { cn } from '../lib/utils';

// Fix: Change 'instructor' property to 'instructorIds' to match the Course type definition
const mockCourses: Partial<Course>[] = [
  { id: '1', title: 'Advanced React Patterns', category: 'Development', instructorIds: ['1'], status: 'PUBLICADO', type: 'ONLINE', studentsCount: 1204, duration: '4h 32m', thumbnail: 'https://picsum.photos/id/180/800/450', description: 'Master compound components, control props, and custom hooks.' },
  { id: '2', title: 'UX Design Fundamentals', category: 'Design', instructorIds: ['2'], status: 'RASCUNHO', type: 'HIBRIDO', studentsCount: 850, duration: '6h 15m', thumbnail: 'https://picsum.photos/id/201/800/450', description: 'Learn wireframing, prototyping, and user research basics.' },
  { id: '3', title: 'SEO Strategy 2024', category: 'Marketing', instructorIds: ['1'], status: 'ENCERRADO', type: 'PRESENCIAL', studentsCount: 2300, duration: '2h 10m', thumbnail: 'https://picsum.photos/id/20/800/450', description: 'Complete guide to technical SEO and content optimization.' },
];

const Courses: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Cursos</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400 font-medium">Gerencie sua grade acadêmica, modalidades e turmas.</p>
        </div>
        <Link 
          to="/courses/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all active:scale-95"
        >
          <Plus size={18} />
          <span>Criar Novo Curso</span>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            className="w-full h-12 pl-12 pr-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm" 
            placeholder="Pesquisar por nome ou modalidade..." 
            type="text"
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <select className="h-12 pl-4 pr-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary cursor-pointer shadow-sm">
            <option>Todas Modalidades</option>
            <option>Online</option>
            <option>Presencial</option>
            <option>Híbrido</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {mockCourses.map((course) => (
          <div key={course.id} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
            <div className="relative h-48 w-full overflow-hidden">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-3 left-3 z-20 flex gap-2">
                <span className="px-3 py-1 rounded-lg bg-white/95 dark:bg-black/50 backdrop-blur-sm text-[10px] font-black text-primary uppercase tracking-widest shadow-sm">
                  {course.category}
                </span>
                <span className={cn(
                  "px-3 py-1 rounded-lg backdrop-blur-sm text-[10px] font-black uppercase tracking-widest shadow-sm flex items-center gap-1",
                  course.type === 'ONLINE' ? "bg-blue-500 text-white" : 
                  course.type === 'PRESENCIAL' ? "bg-orange-500 text-white" : "bg-purple-500 text-white"
                )}>
                  {course.type === 'ONLINE' && <Globe size={10} />}
                  {course.type === 'PRESENCIAL' && <MapPin size={10} />}
                  {course.type === 'HIBRIDO' && <Layers size={10} />}
                  {course.type}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <Link to={`/courses/${course.id}/edit`} className="p-2 rounded-xl bg-white text-primary shadow-lg hover:bg-primary hover:text-white transition-all active:scale-90">
                  <Edit3 size={18} />
                </Link>
                <Link to={`/courses/${course.id}/structure`} className="p-2 rounded-xl bg-white text-primary shadow-lg hover:bg-primary hover:text-white transition-all active:scale-90">
                  <ListTree size={18} />
                </Link>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight">{course.title}</h3>
                <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
                  <MoreVertical size={20} />
                </button>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">{course.description}</p>
              
              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <Users size={16} className="text-slate-400" />
                    <span>{course.studentsCount?.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-slate-400" />
                    <span>{course.duration}</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">STATUS</span>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest",
                    course.status === 'PUBLICADO' ? "text-emerald-500" : 
                    course.status === 'RASCUNHO' ? "text-amber-500" : "text-slate-400"
                  )}>
                    {course.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
