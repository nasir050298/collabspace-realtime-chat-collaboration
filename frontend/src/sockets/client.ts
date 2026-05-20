import { io, Socket } from 'socket.io-client';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
let socket: Socket | null = null;
export const getSocket = () => { if (!socket) socket = io(SOCKET_URL, { autoConnect: true }); return socket; };
