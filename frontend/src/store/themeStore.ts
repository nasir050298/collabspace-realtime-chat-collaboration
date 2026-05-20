import { create } from 'zustand';
type Theme='light'|'dark'|'system';
const apply=(theme:Theme)=>{ const dark=theme==='dark'||(theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.classList.toggle('dark',dark); };
export const useThemeStore=create<{theme:Theme;setTheme:(t:Theme)=>void;init:()=>void}>((set)=>({theme:(localStorage.getItem('collabspace_theme') as Theme)||'dark',setTheme:(theme)=>{localStorage.setItem('collabspace_theme',theme);apply(theme);set({theme});},init:()=>{const theme=(localStorage.getItem('collabspace_theme') as Theme)||'dark';apply(theme);set({theme});}}));
