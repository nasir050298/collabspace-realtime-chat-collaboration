import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { useAuthStore } from '../../store/authStore';
import { workspaceApi } from '../../services/api';
import { getSocket } from '../../sockets/client';
export default function DirectMessage(){const {userId='u2'}=useParams();const {members}=useWorkspaceStore();const {user}=useAuthStore();const other=members.find(m=>m.id===userId);const [msgs,setMsgs]=useState<any[]>([]);const [text,setText]=useState('');useEffect(()=>{workspaceApi.dm(userId).then(r=>setMsgs(r.data));const s=getSocket();s.on('dm:new',(m:any)=>{if(m.participants.includes(userId))setMsgs(v=>[...v,m])});return()=>{s.off('dm:new')}},[userId]);function send(){if(!text.trim())return;getSocket().emit('dm:send',{to:userId,sender:user,content:text});setText('')}return <div className="flex h-full flex-col"><div className="border-b border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><h1 className="text-xl font-black">{other?.name}</h1><p className="text-sm text-slate-500">{other?.statusMessage}</p></div><div className="flex-1 overflow-y-auto p-4 space-y-4">{msgs.map(m=><div key={m.id} className={`max-w-xl rounded-2xl p-3 ${m.sender.id===user?.id?'ml-auto bg-brand-600 text-white':'bg-white dark:bg-slate-900'}`}><p className="text-sm font-bold">{m.sender.name}</p><p>{m.content}</p></div>)}</div><div className="flex gap-2 border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><Input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder={`Message ${other?.name||'member'}`}/><Button onClick={send}><Send size={18}/></Button></div></div>}
