import { Navigate, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { PublicLayout } from './components/layout/PublicLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { AppShell } from './components/layout/AppShell';
import { useThemeStore } from './store/themeStore';
import Home from './pages/public/Home';
import Features from './pages/public/Features';
import Pricing from './pages/public/Pricing';
import FAQ from './pages/public/FAQ';
import Contact from './pages/public/Contact';
import { Login, Register, ForgotPassword } from './pages/auth/AuthPages';
import WorkspaceHome from './pages/app/WorkspaceHome';
import ChannelChat from './pages/app/ChannelChat';
import DirectMessage from './pages/app/DirectMessage';
import Tasks from './pages/app/Tasks';
import Notes from './pages/app/Notes';
import Files from './pages/app/Files';
import Settings from './pages/app/Settings';
import { AdminLayout, AdminOverview, Members, Invites, Reports, PlaceholderAdmin } from './pages/admin/AdminPages';

export default function App(){const init=useThemeStore(s=>s.init);useEffect(()=>init(),[]);return <Routes><Route element={<PublicLayout/>}><Route path="/" element={<Home/>}/><Route path="/features" element={<Features/>}/><Route path="/pricing" element={<Pricing/>}/><Route path="/faq" element={<FAQ/>}/><Route path="/contact" element={<Contact/>}/></Route><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route element={<ProtectedRoute/>}><Route path="/app" element={<AppShell/>}><Route index element={<WorkspaceHome/>}/><Route path=":workspaceId/channels/:channelId" element={<ChannelChat/>}/><Route path=":workspaceId/dm/:userId" element={<DirectMessage/>}/><Route path=":workspaceId/tasks" element={<Tasks/>}/><Route path=":workspaceId/notes" element={<Notes/>}/><Route path=":workspaceId/files" element={<Files/>}/><Route path=":workspaceId/settings" element={<Settings/>}/><Route path=":workspaceId/admin" element={<AdminLayout/>}><Route index element={<AdminOverview/>}/><Route path="members" element={<Members/>}/><Route path="roles" element={<PlaceholderAdmin title="Roles"/>}/><Route path="channels" element={<PlaceholderAdmin title="Channels"/>}/><Route path="invites" element={<Invites/>}/><Route path="reports" element={<Reports/>}/><Route path="settings" element={<PlaceholderAdmin title="Workspace Settings"/>}/></Route></Route></Route><Route path="*" element={<Navigate to="/"/>}/></Routes>}
