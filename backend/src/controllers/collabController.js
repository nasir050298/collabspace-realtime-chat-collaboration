import { asyncHandler } from '../utils/asyncHandler.js';
import { db, createId, publicUser } from '../data/store.js';

export const getTasks = asyncHandler(async (req, res) => res.json({ success: true, data: db.tasks.filter((t) => t.workspace === req.params.workspaceId) }));
export const createTask = asyncHandler(async (req, res) => { const task = { id: createId(), workspace: req.params.workspaceId, title: req.body.title, description: req.body.description || '', status: req.body.status || 'todo', priority: req.body.priority || 'medium', assignedTo: req.body.assignedTo || req.user.id, dueDate: req.body.dueDate || '', createdBy: req.user.id }; db.tasks.push(task); res.status(201).json({ success: true, data: task }); });
export const updateTask = asyncHandler(async (req, res) => { const task = db.tasks.find((t) => t.id === req.params.id); if (!task) return res.status(404).json({ success: false, message: 'Task not found' }); Object.assign(task, req.body); res.json({ success: true, data: task }); });

export const getNotes = asyncHandler(async (req, res) => res.json({ success: true, data: db.notes.filter((n) => n.workspace === req.params.workspaceId).map((n) => ({ ...n, author: publicUser(db.users.find((u) => u.id === n.author)) })) }));
export const createNote = asyncHandler(async (req, res) => { const note = { id: createId(), workspace: req.params.workspaceId, title: req.body.title, content: req.body.content, author: req.user.id, updatedAt: new Date().toISOString() }; db.notes.push(note); res.status(201).json({ success: true, data: note }); });

export const getPolls = asyncHandler(async (req, res) => res.json({ success: true, data: db.polls.filter((p) => p.workspace === req.params.workspaceId) }));
export const votePoll = asyncHandler(async (req, res) => { const poll = db.polls.find((p) => p.id === req.params.id); if (!poll) return res.status(404).json({ success: false, message: 'Poll not found' }); const option = poll.options[Number(req.body.optionIndex)]; if (option) option.votes += 1; res.json({ success: true, data: poll }); });

export const getFiles = asyncHandler(async (req, res) => res.json({ success: true, data: db.files.filter((f) => f.workspace === req.params.workspaceId).map((f) => ({ ...f, uploadedBy: publicUser(db.users.find((u) => u.id === f.uploadedBy)) })) }));

export const getNotifications = asyncHandler(async (req, res) => res.json({ success: true, data: db.notifications.filter((n) => n.user === req.user.id) }));
export const markNotificationsRead = asyncHandler(async (req, res) => { db.notifications.filter((n) => n.user === req.user.id).forEach((n) => (n.isRead = true)); res.json({ success: true, message: 'Notifications marked as read' }); });

export const globalSearch = asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  const data = [
    ...db.messages.filter((m) => m.content.toLowerCase().includes(q)).map((m) => ({ type: 'message', title: m.content, meta: db.channels.find((c) => c.id === m.channel)?.name })),
    ...db.channels.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({ type: 'channel', title: `#${c.name}`, meta: c.description })),
    ...db.users.filter((u) => u.name.toLowerCase().includes(q)).map((u) => ({ type: 'member', title: u.name, meta: u.role })),
    ...db.files.filter((f) => f.name.toLowerCase().includes(q)).map((f) => ({ type: 'file', title: f.name, meta: f.size })),
    ...db.tasks.filter((t) => t.title.toLowerCase().includes(q)).map((t) => ({ type: 'task', title: t.title, meta: t.status }))
  ];
  res.json({ success: true, data });
});
