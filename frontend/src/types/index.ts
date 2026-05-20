export type Role = 'owner' | 'admin' | 'member' | 'guest';
export type UserStatus = 'online' | 'away' | 'dnd' | 'offline';
export interface User { id:string; name:string; email:string; role:Role; avatar:string; status:UserStatus; statusMessage?:string; lastSeen?:string; notificationPrefs?:Record<string, boolean>; }
export interface Workspace { id:string; name:string; slug:string; logo:string; owner:string; members:User[]; settings:Record<string, any>; channels?:Channel[]; tasks?:Task[]; notes?:Note[]; polls?:Poll[]; files?:SharedFile[]; }
export interface Channel { id:string; workspace:string; name:string; description:string; type:'public'|'private'|'announcement'|'project'|'support'; members:string[]; isPinned:boolean; isMuted:boolean; createdBy:string; }
export interface Message { id:string; workspace:string; channel:string; sender:User; content:string; type:string; attachments:Attachment[]; reactions:{emoji:string;users:string[]}[]; replyTo?:string|null; pinned:boolean; readBy:string[]; isEdited:boolean; isDeleted:boolean; createdAt:string; }
export interface Attachment { id?:string; name:string; size:string; mime?:string; url:string; type?:string; }
export interface Task { id:string; workspace:string; title:string; description:string; status:'todo'|'in-progress'|'review'|'done'; priority:'low'|'medium'|'high'; assignedTo:string; dueDate:string; createdBy:string; }
export interface Note { id:string; workspace:string; title:string; content:string; author:User; updatedAt:string; }
export interface Poll { id:string; workspace:string; question:string; options:{text:string;votes:number}[]; createdBy:string; }
export interface SharedFile { id:string; workspace:string; channel:string; name:string; type:string; size:string; uploadedBy:User; uploadedAt:string; url:string; }
export interface Notification { id:string; user:string; type:string; title:string; message:string; isRead:boolean; link:string; createdAt:string; }
