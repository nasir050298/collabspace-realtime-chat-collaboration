import jwt from 'jsonwebtoken';
import { db, publicUser } from '../data/store.js';

const secret = process.env.JWT_SECRET || 'collabspace_demo_secret_change_me';

export const signToken = (user) => jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '7d' });

export const protect = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: 'Not authorized' });
  try {
    const decoded = jwt.verify(token, secret);
    const user = db.users.find((u) => u.id === decoded.id);
    if (!user) return res.status(401).json({ success: false, message: 'User not found' });
    req.user = publicUser(user);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

export const allowRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) return res.status(403).json({ success: false, message: 'Forbidden' });
  next();
};
