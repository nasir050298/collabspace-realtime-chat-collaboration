import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';

const now = () => new Date().toISOString();
const avatar = (name) => `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`;
const passwordHash = bcrypt.hashSync('demo123', 10);

export const db = {
  users: [
    { id: 'u1', name: 'Nasir Owner', email: 'owner@collabspace.com', password: passwordHash, role: 'owner', avatar: avatar('Nasir Owner'), status: 'online', statusMessage: 'Building great products', lastSeen: now(), notificationPrefs: { mentions: true, dms: true, files: true } },
    { id: 'u2', name: 'Admin Mira', email: 'admin@collabspace.com', password: passwordHash, role: 'admin', avatar: avatar('Admin Mira'), status: 'online', statusMessage: 'Design reviews today', lastSeen: now(), notificationPrefs: { mentions: true, dms: true, files: true } },
    { id: 'u3', name: 'Member Ravi', email: 'member@collabspace.com', password: passwordHash, role: 'member', avatar: avatar('Member Ravi'), status: 'away', statusMessage: 'Working on frontend', lastSeen: now(), notificationPrefs: { mentions: true, dms: true, files: false } },
    { id: 'u4', name: 'Sara Chen', email: 'sara@collabspace.com', password: passwordHash, role: 'member', avatar: avatar('Sara Chen'), status: 'dnd', statusMessage: 'Focus mode', lastSeen: now(), notificationPrefs: { mentions: true, dms: false, files: true } },
    { id: 'u5', name: 'Omar Khan', email: 'omar@collabspace.com', password: passwordHash, role: 'guest', avatar: avatar('Omar Khan'), status: 'offline', statusMessage: 'Back tomorrow', lastSeen: now(), notificationPrefs: { mentions: true, dms: true, files: true } }
  ],
  workspaces: [
    { id: 'w1', name: 'CollabSpace Product', slug: 'collabspace-product', logo: 'C', owner: 'u1', members: ['u1','u2','u3','u4','u5'], settings: { allowGuests: true, defaultChannel: 'c1', retentionDays: 365 } },
    { id: 'w2', name: 'Research Group', slug: 'research-group', logo: 'R', owner: 'u1', members: ['u1','u3'], settings: { allowGuests: false, defaultChannel: 'c6', retentionDays: 180 } }
  ],
  channels: [
    { id: 'c1', workspace: 'w1', name: 'general', description: 'Team-wide discussion and updates.', type: 'public', members: ['u1','u2','u3','u4','u5'], isPinned: true, isMuted: false, createdBy: 'u1' },
    { id: 'c2', workspace: 'w1', name: 'announcements', description: 'Important team announcements.', type: 'announcement', members: ['u1','u2','u3','u4','u5'], isPinned: true, isMuted: false, createdBy: 'u1' },
    { id: 'c3', workspace: 'w1', name: 'frontend', description: 'Frontend tasks, UI reviews, and bugs.', type: 'project', members: ['u1','u2','u3'], isPinned: false, isMuted: false, createdBy: 'u2' },
    { id: 'c4', workspace: 'w1', name: 'backend', description: 'API, database, and infrastructure.', type: 'project', members: ['u1','u3','u4'], isPinned: false, isMuted: false, createdBy: 'u1' },
    { id: 'c5', workspace: 'w1', name: 'support', description: 'Customer issues and support follow-ups.', type: 'support', members: ['u1','u2','u5'], isPinned: false, isMuted: true, createdBy: 'u2' },
    { id: 'c6', workspace: 'w2', name: 'research', description: 'Research collaboration space.', type: 'public', members: ['u1','u3'], isPinned: true, isMuted: false, createdBy: 'u1' }
  ],
  messages: [
    { id: 'm1', workspace: 'w1', channel: 'c1', sender: 'u1', content: 'Welcome to CollabSpace. Let’s keep project updates here.', type: 'text', attachments: [], reactions: [{ emoji: '🚀', users: ['u2','u3'] }], replyTo: null, pinned: true, readBy: ['u1','u2','u3'], isEdited: false, isDeleted: false, createdAt: now() },
    { id: 'm2', workspace: 'w1', channel: 'c3', sender: 'u3', content: '@Nasir I pushed the new responsive sidebar design.', type: 'text', attachments: [], reactions: [{ emoji: '🔥', users: ['u1'] }], replyTo: null, pinned: false, readBy: ['u1','u3'], isEdited: false, isDeleted: false, createdAt: now() },
    { id: 'm3', workspace: 'w1', channel: 'c3', sender: 'u2', content: 'Attached the dashboard wireframe for review.', type: 'file', attachments: [{ id: 'f1', name: 'dashboard-wireframe.pdf', size: '1.8 MB', mime: 'application/pdf', url: '#' }], reactions: [], replyTo: null, pinned: false, readBy: ['u2'], isEdited: false, isDeleted: false, createdAt: now() }
  ],
  directMessages: [
    { id: 'dm1', participants: ['u1','u2'], sender: 'u2', content: 'Can you check the admin analytics layout today?', createdAt: now(), readBy: ['u2'] },
    { id: 'dm2', participants: ['u1','u3'], sender: 'u3', content: 'I fixed the mobile drawer bug.', createdAt: now(), readBy: ['u1','u3'] }
  ],
  tasks: [
    { id: 't1', workspace: 'w1', title: 'Finish responsive chat layout', description: 'Make mobile workspace drawer smooth.', status: 'in-progress', priority: 'high', assignedTo: 'u3', dueDate: '2026-05-25', createdBy: 'u1' },
    { id: 't2', workspace: 'w1', title: 'Prepare release notes', description: 'Write v1.0 release notes for the team.', status: 'todo', priority: 'medium', assignedTo: 'u2', dueDate: '2026-05-28', createdBy: 'u1' },
    { id: 't3', workspace: 'w1', title: 'Review auth flow', description: 'Test login/register/forgot password UI.', status: 'review', priority: 'medium', assignedTo: 'u4', dueDate: '2026-05-27', createdBy: 'u2' },
    { id: 't4', workspace: 'w1', title: 'Deploy demo preview', description: 'Deploy frontend and backend demo.', status: 'done', priority: 'low', assignedTo: 'u1', dueDate: '2026-05-21', createdBy: 'u1' }
  ],
  notes: [
    { id: 'n1', workspace: 'w1', title: 'Weekly priorities', content: '1. Finish chat UI\n2. Test sockets\n3. Polish admin analytics', author: 'u1', updatedAt: now() },
    { id: 'n2', workspace: 'w1', title: 'Design tokens', content: 'Primary: Indigo, Accent: Cyan, Rounded cards, Soft shadows.', author: 'u2', updatedAt: now() }
  ],
  polls: [
    { id: 'p1', workspace: 'w1', question: 'Which feature should we ship next?', options: [{ text: 'AI summary', votes: 5 }, { text: 'Calendar integration', votes: 3 }, { text: 'Voice notes', votes: 2 }], createdBy: 'u2' }
  ],
  files: [
    { id: 'f1', workspace: 'w1', channel: 'c3', name: 'dashboard-wireframe.pdf', type: 'PDF', size: '1.8 MB', uploadedBy: 'u2', uploadedAt: now(), url: '#' },
    { id: 'f2', workspace: 'w1', channel: 'c1', name: 'brand-assets.zip', type: 'ZIP', size: '8.4 MB', uploadedBy: 'u1', uploadedAt: now(), url: '#' }
  ],
  notifications: [
    { id: 'not1', user: 'u1', type: 'mention', title: 'Mentioned in #frontend', message: '@Nasir I pushed the new responsive sidebar design.', isRead: false, link: '/app/w1/channels/c3', createdAt: now() },
    { id: 'not2', user: 'u1', type: 'file', title: 'New file uploaded', message: 'dashboard-wireframe.pdf was uploaded in #frontend.', isRead: false, link: '/app/w1/files', createdAt: now() }
  ],
  invites: [
    { id: 'i1', workspace: 'w1', email: 'newmember@example.com', role: 'member', status: 'pending', invitedBy: 'u1', createdAt: now() }
  ],
  reports: [
    { id: 'r1', workspace: 'w1', type: 'message', reason: 'Spam test report', status: 'open', reportedBy: 'u5', createdAt: now() }
  ]
};

export const publicUser = (u) => {
  if (!u) return null;
  const { password, ...safe } = u;
  return safe;
};

export const createId = uuid;
