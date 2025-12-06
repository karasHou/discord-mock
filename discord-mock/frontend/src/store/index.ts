import { ref, computed } from 'vue';
import type { User, Server, Channel, Message } from '../types';

// Mock 用户数据（实际项目中应该从 API 获取）
const mockUser: User = {
  id: '1',
  username: 'TestUser',
  avatar: 'https://picsum.photos/200/300',
  discriminator: '1234',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// 全局状态
const currentUser = ref<User>(mockUser);
const servers = ref<Server[]>([]);
const channels = ref<Channel[]>([]);
const messages = ref<Message[]>([]);
const currentServer = ref<Server | null>(null);
const currentChannel = ref<Channel | null>(null);

// 计算属性
const currentServerChannels = computed(() => {
  return currentServer.value ? currentServer.value.channels : [];
});

// 状态操作函数
const setCurrentUser = (user: User) => {
  currentUser.value = user;
};

const setServers = (serverList: Server[]) => {
  servers.value = serverList;
};

const setChannels = (channelList: Channel[]) => {
  channels.value = channelList;
};

const setMessages = (messageList: Message[]) => {
  messages.value = messageList;
};

const setCurrentServer = (server: Server | null) => {
  currentServer.value = server;
  // 如果切换服务器，同时切换到第一个频道
  if (server && server.channels && server.channels.length > 0) {
    setCurrentChannel(server.channels[0]);
  } else {
    setCurrentChannel(null);
  }
};

const setCurrentChannel = (channel: Channel | null) => {
  currentChannel.value = channel;
};

// Mock 登录函数
const login = async (username: string): Promise<User> => {
  // 实际项目中应该调用 API 进行登录
  const user: User = {
    id: '1',
    username: username,
    avatar: 'https://picsum.photos/200/300',
    discriminator: '1234',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  setCurrentUser(user);
  return user;
};

export default {
  // 状态
  currentUser,
  servers,
  channels,
  messages,
  currentServer,
  currentChannel,

  // 计算属性
  currentServerChannels,

  // 操作函数
  setCurrentUser,
  setServers,
  setChannels,
  setMessages,
  setCurrentServer,
  setCurrentChannel,
  login,
};