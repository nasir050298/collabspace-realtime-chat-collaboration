import bcrypt from 'bcryptjs';
import { asyncHandler } from '../utils/asyncHandler.js';
import { db, publicUser, createId } from '../data/store.js';
import { signToken } from '../middleware/auth.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  user.status = 'online';
  user.lastSeen = new Date().toISOString();
  res.json({ success: true, token: signToken(user), data: publicUser(user) });
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (db.users.some((u) => u.email.toLowerCase() === String(email).toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Email already exists' });
  }
  const user = { id: createId(), name, email, password: bcrypt.hashSync(password, 10), role: 'member', avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`, status: 'online', statusMessage: 'New teammate', lastSeen: new Date().toISOString(), notificationPrefs: { mentions: true, dms: true, files: true } };
  db.users.push(user);
  res.status(201).json({ success: true, token: signToken(user), data: publicUser(user) });
});

export const me = asyncHandler(async (req, res) => res.json({ success: true, data: req.user }));
