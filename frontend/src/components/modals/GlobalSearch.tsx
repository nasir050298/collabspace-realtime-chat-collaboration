import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { workspaceApi } from '../../services/api';
import { Badge } from '../ui/Badge';

export function GlobalSearch({open,onClose}:{open:boolean;onClose:()=>void}){
 const [q,setQ]=useState(''); const [results,setResults]=useState<any[]>([]);
 async function run(value:string){setQ(value); if(value.trim().length<2){setResults([]);return;} try{const res=await workspaceApi.search(value); setResults(res.data);}catch{}}
 return <Modal open={open} onClose={onClose} title="Global Search"><Input autoFocus placeholder="Search messages, channels, members, files, tasks..." value={q} onChange={e=>run(e.target.value)}/><div className="mt-4 space-y-2 max-h-96 overflow-auto">{results.map((r,i)=><div key={i} className="flex items-center justify-between rounded-xl border border-slate-200 p-3 dark:border-slate-800"><div><p className="font-semibold text-slate-900 dark:text-white">{r.title}</p><p className="text-sm text-slate-500">{r.meta}</p></div><Badge>{r.type}</Badge></div>)}{q&&results.length===0&&<p className="py-8 text-center text-slate-500">No results found.</p>}</div></Modal>
}
