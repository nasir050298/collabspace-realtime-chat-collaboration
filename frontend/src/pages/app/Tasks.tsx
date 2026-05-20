import { useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
const columns=[['todo','Todo'],['in-progress','In Progress'],['review','Review'],['done','Done']];
export default function Tasks(){const {tasks}=useWorkspaceStore();return <div className="h-full overflow-auto p-6"><div className="flex items-center justify-between"><div><h1 className="text-3xl font-black">Task board</h1><p className="text-slate-500">Drag-and-drop style collaboration board UI.</p></div><Button><Plus size={18}/> New Task</Button></div><div className="mt-6 grid min-w-[900px] gap-4 md:grid-cols-4">{columns.map(([key,title])=><div key={key} className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-900"><h3 className="font-black">{title}</h3><div className="mt-4 space-y-3">{tasks.filter(t=>t.status===key).map(t=><Card key={t.id} className="p-4"><p className="font-bold">{t.title}</p><p className="mt-1 text-sm text-slate-500">{t.description}</p><span className="mt-3 inline-flex rounded-full bg-brand-50 px-2 py-1 text-xs font-bold text-brand-700 dark:bg-brand-500/10 dark:text-brand-200">{t.priority}</span></Card>)}</div></div>)}</div></div>}
