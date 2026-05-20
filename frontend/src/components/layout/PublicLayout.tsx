import { Outlet, NavLink } from 'react-router-dom';
import { MessageSquare, Moon, Sun } from 'lucide-react';
import { LinkButton } from '../ui/Button';
import { useThemeStore } from '../../store/themeStore';

export function PublicLayout(){
 const {theme,setTheme}=useThemeStore();
 const nav=['Features','Pricing','FAQ','Contact'];
 return <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
  <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
   <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
    <NavLink to="/" className="flex items-center gap-2 text-xl font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 text-white"><MessageSquare/></span>CollabSpace</NavLink>
    <nav className="hidden items-center gap-6 md:flex">{nav.map(n=><NavLink key={n} to={`/${n.toLowerCase()}`} className="text-sm font-semibold text-slate-600 hover:text-brand-600 dark:text-slate-300">{n}</NavLink>)}</nav>
    <div className="flex items-center gap-2"><button onClick={()=>setTheme(theme==='dark'?'light':'dark')} className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800">{theme==='dark'?<Sun/>:<Moon/>}</button><LinkButton to="/login" variant="ghost">Login</LinkButton><LinkButton to="/register">Get Started</LinkButton></div>
   </div>
  </header><Outlet/><footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950"><div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4"><div><div className="flex items-center gap-2 text-xl font-extrabold"><MessageSquare/>CollabSpace</div><p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Real-time chat, channels, files, tasks, and team analytics in one modern collaboration platform.</p></div>{['Product','Company','Resources'].map((h,i)=><div key={h}><h4 className="font-bold">{h}</h4><ul className="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">{['Features','Pricing','Security','Contact'].map(x=><li key={x}>{x}</li>)}</ul></div>)}<div><h4 className="font-bold">Demo</h4><p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Owner/Admin/Member demo accounts are included for portfolio review.</p></div></div></footer></div>
}
