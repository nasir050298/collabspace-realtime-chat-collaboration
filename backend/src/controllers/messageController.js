import { asyncHandler } from '../utils/asyncHandler.js';
import { db, createId, publicUser } from '../data/store.js';

const enrichMessage = (m) => ({ ...m, sender: publicUser(db.users.find((u) => u.id === m.sender)) });

export const getMessages = asyncHandler(async (req, res) => {
  const data = db.messages.filter((m) => m.channel === req.params.channelId && !m.isDeleted).map(enrichMessage);
  res.json({ success: true, data });
});

export const createMessage = asyncHandler(async (req, res) => {
  const msg = { id: createId(), workspace: req.body.workspace, channel: req.params.channelId, sender: req.user.id, content: req.body.content, type: req.body.type || 'text', attachments: req.body.attachments || [], reactions: [], replyTo: req.body.replyTo || null, pinned: false, readBy: [req.user.id], isEdited: false, isDeleted: false, createdAt: new Date().toISOString() };
  db.messages.push(msg);
  res.status(201).json({ success: true, data: enrichMessage(msg) });
});

export const updateMessage = asyncHandler(async (req, res) => {
  const msg = db.messages.find((m) => m.id === req.params.id);
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
  if (msg.sender !== req.user.id && !['owner','admin'].includes(req.user.role)) return res.status(403).json({ success: false, message: 'Forbidden' });
  msg.content = req.body.content ?? msg.content;
  msg.isEdited = true;
  res.json({ success: true, data: enrichMessage(msg) });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const msg = db.messages.find((m) => m.id === req.params.id);
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
  msg.isDeleted = true;
  res.json({ success: true, message: 'Message deleted' });
});

export const reactMessage = asyncHandler(async (req, res) => {
  const msg = db.messages.find((m) => m.id === req.params.id);
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
  const { emoji } = req.body;
  let reaction = msg.reactions.find((r) => r.emoji === emoji);
  if (!reaction) { reaction = { emoji, users: [] }; msg.reactions.push(reaction); }
  if (reaction.users.includes(req.user.id)) reaction.users = reaction.users.filter((id) => id !== req.user.id);
  else reaction.users.push(req.user.id);
  res.json({ success: true, data: enrichMessage(msg) });
});
