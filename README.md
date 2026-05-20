# CollabSpace — Real-Time Chat and Collaboration Platform

CollabSpace is a professional full-stack real-time collaboration app inspired by Slack, Discord, and Microsoft Teams. It includes public landing pages, authentication UI, workspaces, channels, direct messages, Socket.IO chat, typing indicators, online presence, file sharing UI, tasks, notes, polls, search, notifications, user settings, admin/workspace management, analytics, and responsive dark/light UI.

## 🔐 Demo Accounts

### Owner

```text
Email: owner@collabspace.com
Password: demo123
```

### Admin

```text
Email: admin@collabspace.com
Password: demo123
```

### Member

```text
Email: member@collabspace.com
Password: demo123
```

---

## 📌 Project Overview

**CollabSpace** is a real-time chat and collaboration platform where teams can communicate in channels, send direct messages, manage tasks, write shared notes, create polls, pin resources, view notifications, and manage workspace members.

The project is designed as a portfolio-level full-stack application to demonstrate real-time communication, professional dashboard design, Socket.IO integration, authentication flow, responsive UI, state management, and workspace-based collaboration features.

---

## ✨ Features

### Public Website

- Home page
- Features page
- Pricing page
- FAQ page
- Contact page
- Login page
- Register page
- Forgot password UI
- Professional SaaS landing sections
- Responsive dark/light UI

### Authentication

- Login UI
- Register UI
- Forgot password UI
- Demo account support
- Local session handling
- Role-based user experience
- Owner, Admin, and Member roles

### Collaboration App

- Workspace selector
- Main workspace layout
- Workspace sidebar
- Channel sidebar
- Chat area
- Right details panel
- Public channels
- Private channels
- Announcement channels
- Project/support channels
- Direct messages
- Online/offline status
- Message timestamps
- Read/status UI
- Typing indicator
- Presence indicator
- Real-time messaging using Socket.IO

### Chat Features

- Send and receive messages in real time
- Channel messages
- Direct messages
- Typing indicator
- Online presence
- Edit message UI
- Delete message UI
- Reply/thread-style UI
- Emoji reactions
- Pinned messages
- File sharing UI
- Image/file preview cards
- Upload progress simulation
- Message search support

### Collaboration Tools

- Task board
- Shared notes
- Polls
- Pinned resources
- Notifications center
- Mention-style notification UI
- Unread badges
- Mute channel UI
- Global search modal
- Search messages, channels, members, files, and tasks

### User Profile and Settings

- Profile information
- Avatar/status UI
- Availability status
- Notification preferences
- Theme mode
- Account settings
- Logout

### Admin / Workspace Management

- Workspace overview analytics
- Member management
- Role management
- Channel management
- Invite management
- Reports dashboard
- Workspace settings
- Message/activity analytics
- Active users chart
- File upload statistics

---

## 🛠️ Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- Socket.IO Client
- React Hook Form
- Zod
- Framer Motion
- Recharts
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express.js
- Socket.IO
- JWT
- bcryptjs
- Multer-ready file route
- In-memory demo data for easy portfolio testing

---

## 📸 Screenshots

### Homepage

![Homepage](./screenshots/homepage.png)

### Login Page

![Login Page](./screenshots/login.png)

### Workspace Chat

![Workspace Chat](./screenshots/workspace-chat.png)

### Workspace_Management

![Workspace_Management](./screenshots/Workspace_Management.png)

### Direct Messages

![Direct Messages](./screenshots/direct-messages.png)

### Tasks Board

![Tasks Board](./screenshots/tasks.png)

### Shared Notes

![Shared Notes](./screenshots/notes.png)

### Notifications

![Notifications](./screenshots/notifications.png)

### Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

### Mobile View

![Mobile View](./screenshots/mobile-view.png)

### Tablet View

![Tablet View](./screenshots/tablet-view.png)

> If your screenshot filenames are different, rename them or update the image paths above.

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/nasir050298/collabspace-realtime-chat-collaboration.git
```

Go to the project folder:

```bash
cd collabspace-realtime-chat-collaboration
```

Install root dependencies:

```bash
npm install
```

Install frontend and backend dependencies:

```bash
npm run install:all
```

Run the project:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## 📦 Build

Build the frontend:

```bash
npm run build --prefix frontend
```

Preview the frontend build:

```bash
npm run preview --prefix frontend
```

---

## 📁 Folder Structure

```text
collabspace/
├── backend/
│   └── src/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       ├── sockets/
│       ├── utils/
│       └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── ui/
│       │   ├── layout/
│       │   ├── chat/
│       │   ├── workspace/
│       │   ├── tasks/
│       │   ├── modals/
│       │   └── dashboard/
│       ├── pages/
│       │   ├── public/
│       │   ├── auth/
│       │   ├── app/
│       │   └── admin/
│       ├── services/
│       ├── sockets/
│       ├── store/
│       ├── types/
│       ├── utils/
│       ├── App.tsx
│       └── main.tsx
├── screenshots/
├── package.json
└── README.md
```

---

## 🧩 Main Pages

### Public Pages

- Home
- Features
- Pricing
- FAQ
- Contact
- Login
- Register
- Forgot Password

### App Pages

- Workspace selection
- Main chat workspace
- Channel chat
- Direct messages
- Tasks
- Notes
- Polls
- Files/resources UI
- Search
- Notifications
- Settings
- Profile

### Workspace/Admin Pages

- Workspace overview
- Members
- Roles
- Channels
- Invites
- Reports
- Settings

---

## 🎯 Skills Demonstrated

- Real-time communication using Socket.IO
- Full-stack project structure
- Authentication UI and session handling
- Role-based workspace experience
- Responsive chat dashboard design
- Complex sidebar and panel layout
- Zustand state management
- Reusable UI components
- Forms and validation
- Toast notifications
- Dark/light mode
- Charts and analytics
- Task board UI
- Notes and polls UI
- Notification center
- Search modal
- Professional SaaS-style frontend design

---

## 🧪 Testing Checklist

Before publishing or deploying, check:

- Landing page opens correctly
- Login works with Owner/Admin/Member demo accounts
- Register page works
- Forgot password UI works
- Workspace page opens after login
- Channel chat UI works
- Real-time message works in two browser windows
- Direct messages page opens
- Tasks board works
- Notes page opens
- Polls/resources UI opens
- Notifications center works
- Search modal opens
- Settings page opens
- Admin/workspace management pages open
- Dark/light mode works
- Mobile responsive layout looks good
- No red browser console errors
- Frontend production build succeeds

---

## 🔮 Future Improvements

- Persistent database with MongoDB or PostgreSQL
- Real file upload using Cloudinary or AWS S3
- Redis Socket.IO adapter for scalable real-time communication
- Real email invitations
- Message read receipts stored in database
- Advanced role permissions
- Team calendar integration
- Voice/video call UI
- AI meeting summary or chat summarizer
- Push notifications
- Audit logs and moderation tools

---

## 👨‍💻 Author

**Nasir Uddin Khan**

GitHub: [nasir050298](https://github.com/nasir050298)

---

## 📄 License

This project is created for portfolio, learning, and full-stack real-time application showcase purposes.
