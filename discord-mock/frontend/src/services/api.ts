import axios from 'axios';
import type { User, Server, Channel, Message } from '../types';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API
export const userApi = {
  getAll: () => api.get<User[]>('/users'),
  getOne: (id: string) => api.get<User>(`/users/${id}`),
  create: (user: Partial<User>) => api.post<User>('/users', user),
  update: (id: string, user: Partial<User>) => api.patch<User>(`/users/${id}`, user),
  delete: (id: string) => api.delete(`/users/${id}`),
};

// Server API
export const serverApi = {
  getAll: () => api.get<Server[]>('/servers'),
  getOne: (id: string) => api.get<Server>(`/servers/${id}`),
  create: (server: Partial<Server>) => api.post<Server>('/servers', server),
  update: (id: string, server: Partial<Server>) => api.patch<Server>(`/servers/${id}`, server),
  delete: (id: string) => api.delete(`/servers/${id}`),
  addMember: (serverId: string, userId: string) => api.post(`/servers/${serverId}/members/${userId}`, {}),
};

// Channel API
export const channelApi = {
  getAll: () => api.get<Channel[]>('/channels'),
  getOne: (id: string) => api.get<Channel>(`/channels/${id}`),
  getByServer: (serverId: string) => api.get<Channel[]>(`/channels/server/${serverId}`),
  create: (channel: Partial<Channel>) => api.post<Channel>('/channels', channel),
  update: (id: string, channel: Partial<Channel>) => api.patch<Channel>(`/channels/${id}`, channel),
  delete: (id: string) => api.delete(`/channels/${id}`),
};

// Message API
export const messageApi = {
  getAll: () => api.get<Message[]>('/messages'),
  getOne: (id: string) => api.get<Message>(`/messages/${id}`),
  getByChannel: (channelId: string) => api.get<Message[]>(`/messages/channel/${channelId}`),
  create: (message: Partial<Message>) => api.post<Message>('/messages', message),
  update: (id: string, message: Partial<Message>) => api.patch<Message>(`/messages/${id}`, message),
  delete: (id: string) => api.delete(`/messages/${id}`),
};

export default api;