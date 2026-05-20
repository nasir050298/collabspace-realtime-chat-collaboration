import { asyncHandler } from '../utils/asyncHandler.js';
import { db, publicUser, createId } from '../data/store.js';

export const getAdminOverview = asyncHandler(async (req, res) => {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  res.json({ success: true, data: {
    stats: [
      { label: 'Total Members', value: db.users.length },
      { label: 'Active Users', value: db.users.filter((u) => u.status === 'online').length },
      { label: 'Messages Today', value: db.messages.length + db.directMessages.length },
      { label: 'Files Shared', value: db.files.length },
      { label: 'Channels', value: db.channels.length },
      { label: 'Open Tasks', value: db.tasks.filter((t) => t.status !== 'done').length }
    ],
    messageChart: days.map((day, i) => ({ day, messages: 35 + i * 12, files: 2 + i })),
    channelActivity: db.channels.slice(0,5).map((c) => ({ name: c.name, messages: db.messages.filter((m) => m.channel === c.id).length + Math.floor(Math.random()*30) })),
    recentUsers: db.users.map(publicUser).slice(0,5)
  }});
});

export const getMembers = asyncHandler(async (req, res) => res.json({ success: true, data: db.users.map(publicUser) }));
export const updateMember = asyncHandler(async (req, res) => { const user = db.users.find((u) => u.id === req.params.id); if (!user) return res.status(404).json({ success:false, message:'User not found'}); Object.assign(user, req.body); res.json({ success:true, data: publicUser(user)}); });
export const getInvites = asyncHandler(async (req, res) => res.json({ success: true, data: db.invites }));
export const createInvite = asyncHandler(async (req, res) => { const invite = { id: createId(), workspace: req.body.workspace || 'w1', email: req.body.email, role: req.body.role || 'member', status: 'pending', invitedBy: req.user.id, createdAt: new Date().toISOString() }; db.invites.push(invite); res.status(201).json({ success: true, data: invite }); });
export const getReports = asyncHandler(async (req, res) => res.json({ success: true, data: db.reports }));
export const updateReport = asyncHandler(async (req, res) => { const report = db.reports.find((r) => r.id === req.params.id); if (!report) return res.status(404).json({ success:false, message:'Report not found'}); Object.assign(report, req.body); res.json({ success: true, data: report }); });
