import { asyncHandler } from '../utils/asyncHandler.js';
import { db, createId, publicUser } from '../data/store.js';

const enrichWorkspace = (w) => ({ ...w, members: w.members.map((id) => publicUser(db.users.find((u) => u.id === id))).filter(Boolean) });

export const getWorkspaces = asyncHandler(async (req, res) => {
  const data = db.workspaces.filter((w) => w.members.includes(req.user.id)).map(enrichWorkspace);
  res.json({ success: true, data });
});

export const getWorkspace = asyncHandler(async (req, res) => {
  const workspace = db.workspaces.find((w) => w.id === req.params.id);
  if (!workspace) return res.status(404).json({ success: false, message: 'Workspace not found' });
  const data = {
    ...enrichWorkspace(workspace),
    channels: db.channels.filter((c) => c.workspace === workspace.id),
    tasks: db.tasks.filter((t) => t.workspace === workspace.id),
    notes: db.notes.filter((n) => n.workspace === workspace.id),
    polls: db.polls.filter((p) => p.workspace === workspace.id),
    files: db.files.filter((f) => f.workspace === workspace.id)
  };
  res.json({ success: true, data });
});

export const createWorkspace = asyncHandler(async (req, res) => {
  const workspace = { id: createId(), name: req.body.name, slug: req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), logo: req.body.name[0], owner: req.user.id, members: [req.user.id], settings: { allowGuests: true, defaultChannel: null, retentionDays: 365 } };
  db.workspaces.push(workspace);
  const channel = { id: createId(), workspace: workspace.id, name: 'general', description: 'Default workspace channel.', type: 'public', members: [req.user.id], isPinned: true, isMuted: false, createdBy: req.user.id };
  db.channels.push(channel);
  workspace.settings.defaultChannel = channel.id;
  res.status(201).json({ success: true, data: enrichWorkspace(workspace) });
});

export const updateWorkspace = asyncHandler(async (req, res) => {
  const workspace = db.workspaces.find((w) => w.id === req.params.id);
  if (!workspace) return res.status(404).json({ success: false, message: 'Workspace not found' });
  Object.assign(workspace, req.body);
  res.json({ success: true, data: enrichWorkspace(workspace) });
});
