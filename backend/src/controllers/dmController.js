import { asyncHandler } from '../utils/asyncHandler.js';
import { db, createId, publicUser } from '../data/store.js';

export const getDirectMessages = asyncHandler(async (req, res) => {
  const other = req.params.userId;
  const data = db.directMessages
    .filter((m) => m.participants.includes(req.user.id) && m.participants.includes(other))
    .map((m) => ({ ...m, sender: publicUser(db.users.find((u) => u.id === m.sender)) }));
  res.json({ success: true, data });
});

export const sendDirectMessage = asyncHandler(async (req, res) => {
  const msg = { id: createId(), participants: [req.user.id, req.params.userId], sender: req.user.id, content: req.body.content, createdAt: new Date().toISOString(), readBy: [req.user.id] };
  db.directMessages.push(msg);
  res.status(201).json({ success: true, data: { ...msg, sender: publicUser(db.users.find((u) => u.id === msg.sender)) } });
});
