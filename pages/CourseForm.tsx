
import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  ChevronLeft, 
  Save, 
  Plus, 
  Trash2, 
  Globe, 
  MapPin, 
  Layers, 
  Info,
  CheckCircle2,
  AlertCircle,
  UserRound,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

const courseSchema = z.object({
  title: z.string().min(5, "Título deve ter pelo menos 5 caracteres"),
  slug: z.string().min(3, "Slug inválido"),
  description: z.string().min(20, "Descrição muito curta"),
  category: z.string().min(1, "Selecione uma categoria"),
  level: z.enum(['INICIANTE', 'INTERMEDIARIO', 'AVANCADO'] as const),
  type: z.enum(['ONLINE', 'PRESENCIAL', 'HIBRIDO'] as const),
  status: z.enum(['RASCUNHO', 'PUBLICADO', 'ENCERRADO'] as const),
  instructorIds: z.array(z.string()).min(1, "Selecione pelo menos um formador"),
  objectives: z.array(z.object({ value: z.string() })).min(1, "Adicione pelo menos 1 objetivo"),
  targetAudience: z.array(z.object({ value: z.string() })),
  requirements: z.array(z.object({ value: z.string() })),
  locationDefault: z.string().optional(),
});

type CourseFormValues = z.infer<typeof courseSchema>;

const CourseForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      type: 'ONLINE',
      status: 'RASCUNHO',
      level: 'INICIANTE',
      instructorIds: ['1'], // Mocked initial
      objectives: [{ value: '' }],
      targetAudience: [{ value: '' }],
      requirements: [{ value: '' }],
    }
  });

  const courseType = watch('type');
  const selectedInstructors = watch('instructorIds');

  const objectivesFields = useFieldArray({ control, name: "objectives" });

  const onSubmit = async (data: CourseFormValues) => {
    console.log("Saving Course Data:", data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    navigate('/courses');
  };

  const removeInstructor = (idToRemove: string) => {
    setValue('instructorIds', selectedInstructors.filter(id => id !== idToRemove));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/courses" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </Link>
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {isEdit ? 'Editar Curso' : 'Novo Curso'}
            </h1>
            <p className="text-slate-500 text-sm font-medium">Configure as informações gerais e o corpo docente.</p>
          </div>
        </div>
        <button 
          onClick={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-blue-700 text-white rounded-xl font-bold shadow-xl shadow-primary/20 transition-all disabled:opacity-50"
        >
          {isSubmitting ? <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={18} />}
          <span>{isEdit ? 'Salvar Alterações' : 'Criar Curso'}</span>
        </button>
      </header>

      <form className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-primary">
              <Info size={20} />
              <h2 className="text-lg font-bold">Informações Básicas</h2>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Título do Curso</label>
                <input {...register('title')} className={cn("w-full h-12 px-4 rounded-xl border bg-slate-50 dark:bg-slate-800/50 text-sm focus:ring-4 focus:ring-primary/10 transition-all", errors.title ? "border-red-500" : "border-slate-100 dark:border-slate-800")} placeholder="Ex: Formação Full Stack Senior" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Slug (URL)</label>
                  <input {...register('slug')} className="w-full h-12 px-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-sm" placeholder="formacao-full-stack" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Categoria</label>
                  <select {...register('category')} className="w-full h-12 px-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-sm">
                    <option value="">Selecione...</option>
                    <option value="dev">Desenvolvimento</option>
                    <option value="design">Design</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Descrição</label>
                <textarea {...register('description')} rows={4} className="w-full p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-sm" />
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-primary">
              <UserRound size={20} />
              <h2 className="text-lg font-bold">Corpo Docente</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {selectedInstructors.map(id => (
                  <div key={id} className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                    <img src={`https://i.pravatar.cc/150?u=${id}`} className="size-6 rounded-full" alt="Formador" />
                    <span className="text-xs font-bold text-slate-700 dark:text-white">Formador #{id}</span>
                    <button type="button" onClick={() => removeInstructor(id)} className="text-slate-400 hover:text-red-500">
                      <X size={14} />
                    </button>
                  </div>
                ))}
                <button type="button" className="flex items-center gap-1.5 px-3 py-2 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-primary hover:border-primary transition-all">
                  <Plus size={14} /> Adicionar Formador
                </button>
              </div>
              {errors.instructorIds && <p className="text-red-500 text-[10px] font-bold pl-1">{errors.instructorIds.message}</p>}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-primary">
              <Globe size={20} />
              <h2 className="text-lg font-bold">Modalidade</h2>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {(['ONLINE', 'PRESENCIAL', 'HIBRIDO'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setValue('type', type)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                    courseType === type ? "border-primary bg-primary/5 text-primary" : "border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-300"
                  )}
                >
                  {type === 'ONLINE' && <Globe size={20} />}
                  {type === 'PRESENCIAL' && <MapPin size={20} />}
                  {type === 'HIBRIDO' && <Layers size={20} />}
                  <span className="text-[10px] font-black uppercase">{type}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Publicação</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado</label>
                <select {...register('status')} className="w-full h-11 px-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-bold">
                  <option value="RASCUNHO">Rascunho</option>
                  <option value="PUBLICADO">Publicado</option>
                  <option value="ENCERRADO">Encerrado</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nível</label>
                <select {...register('level')} className="w-full h-11 px-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-bold">
                  <option value="INICIANTE">Iniciante</option>
                  <option value="INTERMEDIARIO">Intermediário</option>
                  <option value="AVANCADO">Avançado</option>
                </select>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 p-6 rounded-3xl text-white space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <AlertCircle size={20} />
              <h3 className="font-bold">Nota de Gestão</h3>
            </div>
            <p className="text-xs leading-relaxed opacity-80">
              Certifique-se de que os formadores vinculados têm as especializações necessárias para o conteúdo programático deste curso.
            </p>
          </section>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;
