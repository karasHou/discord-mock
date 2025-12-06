<template>
  <div class="chat-window">
    <!-- 频道头部 -->
    <div class="chat-header">
      <div class="channel-info">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="channel-icon">
          <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM4 20L4 4h16v16H4z"/>
        </svg>
        <span class="channel-name">{{ channel?.name }}</span>
      </div>
      <div class="channel-actions">
        <button class="action-button" @click="handleMention">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </button>
        <button class="action-button" @click="handlePinned">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>
          </svg>
        </button>
        <button class="action-button" @click="handleMembers">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3L19 5c0-1.66-1.34-3-3-3S13 3.34 13 5v3c0 1.66 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3L9 5c0-1.66-1.34-3-3-3S3 3.34 3 5v3c0 1.66 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.43V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
          </svg>
        </button>
        <button class="action-button" @click="handleSearch">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </button>
        <button class="action-button" @click="handleInbox">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- 聊天消息区域 -->
    <div class="chat-messages" ref="messagesContainer">
      <div v-if="messages.length === 0" class="no-messages">
        <p>No messages yet. Start a conversation!</p>
      </div>
      <div v-else class="messages-list">
        <div
          v-for="message in messages"
          :key="message.id"
          class="message"
          :class="{ 'own-message': message.authorId === currentUser?.id }"
        >
          <div class="message-avatar">
            <img v-if="message.author.avatar" :src="message.author.avatar" alt="User avatar" />
            <span v-else class="avatar-placeholder">{{ message.author.username.charAt(0) }}</span>
          </div>
          <div class="message-content">
            <div class="message-header">
              <span class="message-author">{{ message.author.username }}</span>
              <span class="message-timestamp">{{ formatTimestamp(message.createdAt) }}</span>
            </div>
            <div class="message-text">{{ message.content }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 消息输入区域 -->
    <div class="chat-input-container">
      <div class="chat-input-wrapper">
        <input
          type="text"
          v-model="messageInput"
          placeholder="Message #{{ channel?.name }}"
          @keyup.enter="handleSendMessage"
          class="chat-input"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue';
import type { Channel, Message, User } from '../../types';

interface Props {
  channel: Channel | null;
  messages: Message[];
  currentUser: User | null;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  sendMessage: [content: string];
}>();

const messageInput = ref('');
const messagesContainer = ref<HTMLElement | null>(null);

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  });
};

// 监听消息变化，滚动到底部
watch(
  () => props.messages,
  () => {
    scrollToBottom();
  },
  { deep: true }
);

// 组件挂载时滚动到底部
onMounted(() => {
  scrollToBottom();
});

const handleSendMessage = () => {
  if (messageInput.value.trim()) {
    emit('sendMessage', messageInput.value);
    messageInput.value = '';
  }
};

const handleMention = () => {
  console.log('Mention clicked');
};

const handlePinned = () => {
  console.log('Pinned messages clicked');
};

const handleMembers = () => {
  console.log('Members clicked');
};

const handleSearch = () => {
  console.log('Search clicked');
};

const handleInbox = () => {
  console.log('Inbox clicked');
};

const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};
</script>

<style scoped>
.chat-window {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #36393f;
  height: 100vh;
}

/* 频道头部 */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #36393f;
  border-bottom: 1px solid #202225;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2);
}

.channel-info {
  display: flex;
  align-items: center;
}

.channel-icon {
  color: #8e9297;
  margin-right: 8px;
}

.channel-name {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
}

.channel-actions {
  display: flex;
  gap: 4px;
}

.action-button {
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

.action-button:hover {
  background-color: #3a3c43;
  color: #dcddde;
}

/* 聊天消息区域 */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.no-messages {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #8e9297;
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message {
  display: flex;
  gap: 16px;
  padding: 4px 16px;
  border-radius: 4px;
  transition: background-color 0.15s ease;
}

.message:hover {
  background-color: rgba(0, 0, 0, 0.06);
}

.own-message {
  background-color: rgba(88, 101, 242, 0.06);
}

.own-message:hover {
  background-color: rgba(88, 101, 242, 0.08);
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.message-avatar img {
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
  font-size: 18px;
  font-weight: 600;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 2px;
}

.message-author {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
}

.message-timestamp {
  font-size: 12px;
  color: #8e9297;
}

.message-text {
  font-size: 15px;
  color: #dcddde;
  line-height: 1.5;
  word-wrap: break-word;
}

/* 消息输入区域 */
.chat-input-container {
  padding: 16px;
  background-color: #36393f;
  border-top: 1px solid #202225;
}

.chat-input-wrapper {
  background-color: #40444b;
  border-radius: 8px;
  padding: 0 16px;
  transition: border-color 0.15s ease;
}

.chat-input-wrapper:focus-within {
  box-shadow: 0 0 0 1px #00b0f4;
}

.chat-input {
  width: 100%;
  border: none;
  background-color: transparent;
  color: #dcddde;
  font-size: 15px;
  line-height: 44px;
  outline: none;
}

.chat-input::placeholder {
  color: #8e9297;
}

/* 滚动条样式 */
.chat-messages::-webkit-scrollbar {
  width: 16px;
}

.chat-messages::-webkit-scrollbar-track {
  background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: #42454a;
  border-radius: 8px;
  border: 4px solid #36393f;
}

.chat-messages::-webkit-scrollbar-thumb:hover {
  background: #4e5156;
}
</style>