<template>
  <div class="channel-list">
    <!-- 服务器头部 -->
    <div class="server-header" @click="handleServerMenu">
      <div class="server-name">{{ currentServer?.name }}</div>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="server-dropdown-icon">
        <path d="M7 10l5 5 5-5z"/>
      </svg>
    </div>

    <!-- 频道分类和列表 -->
    <div class="channel-content">
      <!-- 文本频道 -->
      <div class="channel-category">
        <div class="category-header" @click="toggleCategory('text')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="category-icon">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          <span class="category-name">TEXT CHANNELS</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="category-toggle">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>
        <div v-if="isCategoryOpen('text')" class="category-channels">
          <div
            v-for="channel in textChannels"
            :key="channel.id"
            class="channel-item"
            :class="{ active: currentChannel?.id === channel.id }"
            @click="handleSelectChannel(channel)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="channel-icon">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM4 20L4 4h16v16H4z"/>
            </svg>
            <span class="channel-name">{{ channel.name }}</span>
          </div>
        </div>
      </div>

      <!-- 语音频道 -->
      <div class="channel-category">
        <div class="category-header" @click="toggleCategory('voice')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="category-icon">
            <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.42 2.72 6.23 6 6.72V22h2v-4.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
          </svg>
          <span class="category-name">VOICE CHANNELS</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="category-toggle">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>
        <div v-if="isCategoryOpen('voice')" class="category-channels">
          <div
            v-for="channel in voiceChannels"
            :key="channel.id"
            class="channel-item"
            :class="{ active: currentChannel?.id === channel.id }"
            @click="handleSelectChannel(channel)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="channel-icon">
              <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.42 2.72 6.23 6 6.72V22h2v-4.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
            </svg>
            <span class="channel-name">{{ channel.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部用户信息 -->
    <div class="user-panel">
      <div class="user-avatar">
        <img v-if="currentUser?.avatar" :src="currentUser.avatar" alt="User avatar" />
        <span v-else class="avatar-placeholder">{{ currentUser?.username.charAt(0) }}</span>
      </div>
      <div class="user-info">
        <div class="user-name">{{ currentUser?.username }}</div>
        <div class="user-status">Online</div>
      </div>
      <div class="user-controls">
        <button class="control-button" @click="handleSettings">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.14 12.94c.04-.32.06-.64.06-.98 0-.34-.02-.66-.07-.98l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.39-.29-.61-.12l-2.39 1.5c-.52-.39-1.06-.73-1.69-.98l-.37-2.65C10.05 2.18 9.81 2 9.56 2h-3.83c-.25 0-.49.18-.56.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.39-1.5c-.22-.12-.49-.05-.61.12L.13 7.97c-.12.22-.07.49.12.61l2.03 1.58c-.05.32-.07.65-.07.98 0 .33.02.66.07.98l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.39.29.61.12l2.39-1.5c.52.4 1.06.74 1.69.99l.37 2.65c.07.24.3.42.56.42h3.83c.25 0 .49-.18.56-.42l.37-2.65c.63-.25 1.17-.59 1.69-.99l2.39 1.5c.22.12.49.05.61-.12l1.92-3.32c.12-.22.07-.49-.12-.61l-2.01-1.57zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Channel, User, Server } from '../../types';

interface Props {
  channels: Channel[];
  currentChannel: Channel | null;
  currentServer?: Server | null;
  currentUser?: User | null;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  selectChannel: [channel: Channel];
}>();

// 分类展开状态
const categoryOpen = ref({
  text: true,
  voice: true,
});

// 过滤文本频道和语音频道
const textChannels = computed(() => {
  return props.channels.filter(channel => channel.type === 'text');
});

const voiceChannels = computed(() => {
  return props.channels.filter(channel => channel.type === 'voice');
});

const toggleCategory = (category: string) => {
  categoryOpen.value[category as keyof typeof categoryOpen.value] = !categoryOpen.value[category as keyof typeof categoryOpen.value];
};

const isCategoryOpen = (category: string) => {
  return categoryOpen.value[category as keyof typeof categoryOpen.value];
};

const handleSelectChannel = (channel: Channel) => {
  emit('selectChannel', channel);
};

const handleServerMenu = () => {
  console.log('Server menu clicked');
};

const handleSettings = () => {
  console.log('Settings clicked');
};
</script>

<style scoped>
.channel-list {
  background-color: #2f3136;
  width: 240px;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 服务器头部 */
.server-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #2f3136;
  border-bottom: 1px solid #202225;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.server-header:hover {
  background-color: #393c43;
}

.server-name {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
}

.server-dropdown-icon {
  color: #dcddde;
}

/* 频道内容区域 */
.channel-content {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

/* 频道分类 */
.channel-category {
  margin-bottom: 16px;
}

.category-header {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  cursor: pointer;
}

.category-icon {
  color: #8e9297;
  margin-right: 4px;
}

.category-name {
  flex: 1;
  font-size: 12px;
  font-weight: 600;
  color: #8e9297;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.category-toggle {
  color: #8e9297;
  transition: transform 0.15s ease;
}

.category-header:hover .category-toggle {
  color: #dcddde;
}

/* 频道列表 */
.category-channels {
  padding: 0 8px;
}

.channel-item {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  margin-bottom: 1px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.channel-item:hover {
  background-color: #3a3c43;
}

.channel-item.active {
  background-color: #3a3c43;
}

.channel-item.active .channel-name {
  color: #ffffff;
}

.channel-item.active .channel-icon {
  color: #ffffff;
}

.channel-icon {
  color: #8e9297;
  margin-right: 8px;
}

.channel-name {
  font-size: 15px;
  color: #8e9297;
  font-weight: 500;
}

.channel-item:hover .channel-name {
  color: #dcddde;
}

.channel-item:hover .channel-icon {
  color: #dcddde;
}

/* 底部用户面板 */
.user-panel {
  display: flex;
  align-items: center;
  padding: 8px;
  background-color: #292b2f;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 8px;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #5865f2;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.user-status {
  font-size: 12px;
  color: #3ba55d;
}

.user-controls {
  display: flex;
  gap: 4px;
}

.control-button {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 4px;
  background-color: transparent;
  color: #8e9297;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.control-button:hover {
  background-color: #3a3c43;
  color: #dcddde;
}

/* 滚动条样式 */
.channel-content::-webkit-scrollbar {
  width: 8px;
}

.channel-content::-webkit-scrollbar-track {
  background: transparent;
}

.channel-content::-webkit-scrollbar-thumb {
  background: #42454a;
  border-radius: 4px;
}

.channel-content::-webkit-scrollbar-thumb:hover {
  background: #4e5156;
}
</style>