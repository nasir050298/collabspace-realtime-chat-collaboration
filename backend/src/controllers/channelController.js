import { asyncHandler } from '../utils/asyncHandler.js';
import { db, createId } from '../data/store.js';

export const getChannels = asyncHandler(async (req, res) => {
  const data = db.channels.filter((c) => c.workspace === req.params.workspaceId);
  res.json({ success: true, data });
});

export const createChannel = asyncHandler(async (req, res) => {
  const channel = { id: createId(), workspace: req.params.workspaceId, name: req.body.name, description: req.body.description || '', type: req.body.type || 'public', members: req.body.members || [req.user.id], isPinned: false, isMuted: false, createdBy: req.user.id };
  db.channels.push(channel);
  res.status(201).json({ success: true, data: channel });
});

export const updateChannel = asyncHandler(async (req, res) => {
  const channel = db.channels.find((c) => c.id === req.params.id);
  if (!channel) return res.status(404).json({ success: false, message: 'Channel not found' });
  Object.assign(channel, req.body);
  res.json({ success: true, data: channel });
});

export const deleteChannel = asyncHandler(async (req, res) => {
  const index = db.channels.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Channel not found' });
  db.channels.splice(index, 1);
  res.json({ success: true, message: 'Channel deleted' });
});
