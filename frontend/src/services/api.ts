const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const getToken = () => localStorage.getItem('collabspace_token');
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string,string> = { 'Content-Type': 'application/json', ...(options.headers as Record<string,string> || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.message || 'Request failed');
  return data;
}
export const authApi = {
  login: (email:string,password:string) => api<any>('/auth/login',{method:'POST',body:JSON.stringify({email,password})}),
  register: (payload:any) => api<any>('/auth/register',{method:'POST',body:JSON.stringify(payload)}),
  me: () => api<any>('/auth/me')
};
export const workspaceApi = {
  list: () => api<any>('/workspaces'),
  detail: (id:string) => api<any>(`/workspaces/${id}`),
  channels: (workspaceId:string) => api<any>(`/workspaces/${workspaceId}/channels`),
  messages: (channelId:string) => api<any>(`/workspaces/channels/${channelId}/messages`),
  createMessage: (channelId:string,payload:any) => api<any>(`/workspaces/channels/${channelId}/messages`,{method:'POST',body:JSON.stringify(payload)}),
  tasks: (workspaceId:string) => api<any>(`/workspaces/${workspaceId}/tasks`),
  updateTask: (id:string,payload:any) => api<any>(`/workspaces/tasks/${id}`,{method:'PUT',body:JSON.stringify(payload)}),
  notes: (workspaceId:string) => api<any>(`/workspaces/${workspaceId}/notes`),
  polls: (workspaceId:string) => api<any>(`/workspaces/${workspaceId}/polls`),
  files: (workspaceId:string) => api<any>(`/workspaces/${workspaceId}/files`),
  notifications: () => api<any>('/workspaces/me/notifications/list'),
  search: (q:string) => api<any>(`/workspaces/search/global?q=${encodeURIComponent(q)}`),
  dm: (userId:string) => api<any>(`/workspaces/dm/${userId}`),
  sendDm: (userId:string,content:string) => api<any>(`/workspaces/dm/${userId}`,{method:'POST',body:JSON.stringify({content})})
};
export const adminApi = {
  overview: () => api<any>('/admin/overview'),
  members: () => api<any>('/admin/members'),
  invites: () => api<any>('/admin/invites'),
  reports: () => api<any>('/admin/reports')
};
