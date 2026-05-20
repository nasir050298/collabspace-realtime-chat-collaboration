import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react';
const cls='w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white';
export const Input=(props:InputHTMLAttributes<HTMLInputElement>)=><input className={cls} {...props}/>;
export const Textarea=(props:TextareaHTMLAttributes<HTMLTextAreaElement>)=><textarea className={cls} {...props}/>;
export const Select=(props:SelectHTMLAttributes<HTMLSelectElement>)=><select className={cls} {...props}/>;
