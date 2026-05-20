import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { Card } from '../../components/ui/Card';
import { LinkButton } from '../../components/ui/Button';
export default function WorkspaceHome(){const {workspaces,loadWorkspaces}=useWorkspaceStore();const nav=useNavigate();useEffect(()=>{loadWorkspaces();},[]);return <div className="h-full overflow-auto p-6"><h1 className="text-4xl font-black">Choose a workspace</h1><p className="mt-2 text-slate-500">Switch between your teams and projects.</p><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{workspaces.map(w=><Card key={w.id} className="p-6"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-2xl font-black text-white">{w.logo}</div><h3 className="mt-4 text-xl font-bold">{w.name}</h3><p className="mt-2 text-sm text-slate-500">{w.members.length} members · {w.slug}</p><LinkButton to={`/app/${w.id}/channels/${w.settings.defaultChannel||'c1'}`} className="mt-5 w-full">Open Workspace</LinkButton></Card>)}</div></div>}
