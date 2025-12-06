export interface User {
  id: string;
  username: string;
  avatar?: string;
  discriminator?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Server {
  id: string;
  name: string;
  icon?: string;
  ownerId?: string;
  createdAt: string;
  updatedAt: string;
  channels: Channel[];
  members: User[];
}

export interface Channel {
  id: string;
  name: string;
  type: string;
  topic?: string;
  createdAt: string;
  updatedAt: string;
  serverId: string;
  messages: Message[];
}

export interface Message {
  id: string;
  content: string;
  attachments?: string;
  createdAt: string;
  updatedAt: string;
  channelId: string;
  authorId: string;
  author: User;
}