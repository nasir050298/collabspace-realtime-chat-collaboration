import { db, createId, publicUser } from '../data/store.js';

const onlineUsers = new Map();

export const setupSockets = (io) => {
  io.on('connection', (socket) => {
    socket.on('user:online', ({ userId }) => {
      onlineUsers.set(userId, socket.id);
      const user = db.users.find((u) => u.id === userId);
      if (user) user.status = 'online';
      io.emit('presence:update', { userId, status: 'online', online: Array.from(onlineUsers.keys()) });
    });

    socket.on('workspace:join', ({ workspaceId }) => socket.join(`workspace:${workspaceId}`));
    socket.on('channel:join', ({ channelId }) => socket.join(`channel:${channelId}`));

    socket.on('typing:start', ({ channelId, user }) => socket.to(`channel:${channelId}`).emit('typing:update', { channelId, user, isTyping: true }));
    socket.on('typing:stop', ({ channelId, user }) => socket.to(`channel:${channelId}`).emit('typing:update', { channelId, user, isTyping: false }));

    socket.on('message:send', ({ workspace, channel, sender, content, attachments = [], replyTo = null }) => {
      const msg = { id: createId(), workspace, channel, sender: sender.id || sender, content, type: attachments.length ? 'file' : 'text', attachments, reactions: [], replyTo, pinned: false, readBy: [sender.id || sender], isEdited: false, isDeleted: false, createdAt: new Date().toISOString() };
      db.messages.push(msg);
      io.to(`channel:${channel}`).emit('message:new', { ...msg, sender: publicUser(db.users.find((u) => u.id === msg.sender)) });
      if (content?.includes('@Nasir')) {
        db.notifications.push({ id: createId(), user: 'u1', type: 'mention', title: 'New mention', message: content, isRead: false, link: `/app/${workspace}/channels/${channel}`, createdAt: new Date().toISOString() });
        const targetSocket = onlineUsers.get('u1');
        if (targetSocket) io.to(targetSocket).emit('notification:new', db.notifications.at(-1));
      }
    });

    socket.on('dm:send', ({ to, sender, content }) => {
      const msg = { id: createId(), participants: [sender.id, to], sender: sender.id, content, createdAt: new Date().toISOString(), readBy: [sender.id] };
      db.directMessages.push(msg);
      const enriched = { ...msg, sender: publicUser(db.users.find((u) => u.id === sender.id)) };
      socket.emit('dm:new', enriched);
      const targetSocket = onlineUsers.get(to);
      if (targetSocket) io.to(targetSocket).emit('dm:new', enriched);
    });

    socket.on('disconnect', () => {
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          const user = db.users.find((u) => u.id === userId);
          if (user) { user.status = 'offline'; user.lastSeen = new Date().toISOString(); }
          io.emit('presence:update', { userId, status: 'offline', online: Array.from(onlineUsers.keys()) });
        }
      }
    });
  });
};
