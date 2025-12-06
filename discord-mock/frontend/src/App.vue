<template>
  <div class="app-container">
    <!-- 登录界面 -->
    <div v-if="!store.currentUser" class="login-container">
      <LoginForm @login="handleLogin" />
    </div>

    <!-- 主界面布局 -->
    <div v-else class="main-layout">
      <!-- 加载指示器 -->
      <div v-if="isLoading" class="loading-overlay">
        <div class="loading-spinner">Loading...</div>
      </div>

      <!-- 左侧服务器列表 -->
      <ServerList
        :servers="store.servers"
        :currentServer="store.currentServer"
        @selectServer="handleSelectServer"
      />

      <!-- 中间频道列表和聊天窗口 -->
      <div class="middle-section">
        <ChannelList
          :channels="store.currentServerChannels"
          :currentChannel="store.currentChannel"
          @selectChannel="handleSelectChannel"
        />
        <ChatWindow
          :channel="store.currentChannel"
          :messages="store.messages"
          :currentUser="store.currentUser"
          @sendMessage="handleSendMessage"
        />
      </div>

      <!-- 右侧用户栏 -->
      <UserSidebar
        :currentServer="store.currentServer"
        :currentUser="store.currentUser"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import store from './store';
import LoginForm from './components/common/LoginForm.vue';
import ServerList from './components/layout/ServerList.vue';
import ChannelList from './components/layout/ChannelList.vue';
import ChatWindow from './components/layout/ChatWindow.vue';
import UserSidebar from './components/layout/UserSidebar.vue';
import { serverApi, channelApi, messageApi } from './services/api';

const isLoading = ref(false);

const handleLogin = async (username: string) => {
  try {
    const user = await store.login(username);
    console.log('登录成功:', user);
    // 登录成功后加载服务器列表
    await loadServers();
  } catch (error) {
    console.error('登录失败:', error);
  }
};

const loadServers = async () => {
  isLoading.value = true;
  try {
    const response = await serverApi.getAll();
    store.setServers(response.data);
    // 如果有服务器，默认选择第一个
    if (response.data.length > 0) {
      store.setCurrentServer(response.data[0]);
      // 加载第一个频道的消息
      if (response.data[0].channels && response.data[0].channels.length > 0) {
        await loadChannelMessages(response.data[0].channels[0].id);
      }
    }
  } catch (error) {
    console.error('加载服务器列表失败:', error);
  } finally {
    isLoading.value = false;
  }
};

const handleSelectServer = async (server: any) => {
  store.setCurrentServer(server);
  // 加载服务器的频道列表
  try {
    const response = await channelApi.getByServer(server.id);
    const updatedServer = { ...server, channels: response.data };
    store.setCurrentServer(updatedServer);
    // 如果有频道，加载第一个频道的消息
    if (response.data.length > 0) {
      await loadChannelMessages(response.data[0].id);
    }
  } catch (error) {
    console.error('加载频道列表失败:', error);
  }
};

const handleSelectChannel = async (channel: any) => {
  store.setCurrentChannel(channel);
  // 加载频道的消息
  await loadChannelMessages(channel.id);
};

const loadChannelMessages = async (channelId: string | undefined) => {
  if (!channelId) return;

  try {
    const response = await messageApi.getByChannel(channelId);
    store.setMessages(response.data);
  } catch (error) {
    console.error('加载消息失败:', error);
  }
};

const handleSendMessage = async (content: string) => {
  if (!store.currentChannel || !content.trim()) return;

  try {
    const newMessage = {
      content: content.trim(),
      channelId: store.currentChannel.id,
      authorId: store.currentUser.id,
    };

    const response = await messageApi.create(newMessage);
    store.setMessages([...store.messages, response.data]);
  } catch (error) {
    console.error('发送消息失败:', error);
  }
};

// 组件挂载时检查是否有当前用户
onMounted(() => {
  if (store.currentUser) {
    loadServers();
  }
});
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #36393f;
  color: #dcddde;
}

.app-container {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #36393f;
}

.main-layout {
  display: flex;
  height: 100vh;
  position: relative;
}

.middle-section {
  display: flex;
  flex: 1;
  background-color: #36393f;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.loading-spinner {
  background-color: #202225;
  padding: 20px;
  border-radius: 8px;
  color: #dcddde;
  font-size: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
</style>
