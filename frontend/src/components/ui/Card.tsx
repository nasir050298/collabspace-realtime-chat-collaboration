import { HTMLAttributes } from 'react';
export function Card({className='',...props}:HTMLAttributes<HTMLDivElement>){return <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`} {...props}/>}
export function CardHeader({className='',...props}:HTMLAttributes<HTMLDivElement>){return <div className={`p-5 border-b border-slate-100 dark:border-slate-800 ${className}`} {...props}/>}
export function CardContent({className='',...props}:HTMLAttributes<HTMLDivElement>){return <div className={`p-5 ${className}`} {...props}/>}
