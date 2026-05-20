import { useWorkspaceStore } from '../../store/workspaceStore';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
export function NotificationCenter({open,onClose}:{open:boolean;onClose:()=>void}){const {notifications}=useWorkspaceStore();return <Modal open={open} onClose={onClose} title="Notifications"><div className="space-y-3">{notifications.map(n=><div key={n.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"><div className="flex items-center justify-between"><h4 className="font-bold text-slate-900 dark:text-white">{n.title}</h4><Badge>{n.type}</Badge></div><p className="mt-1 text-sm text-slate-500">{n.message}</p></div>)}{notifications.length===0&&<p className="py-8 text-center text-slate-500">No notifications.</p>}</div></Modal>}
