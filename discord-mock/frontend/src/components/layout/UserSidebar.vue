<template>
  <div class="user-sidebar">
    <div class="sidebar-header">
      <h3>Members — {{ currentServer?.members.length || 0 }}</h3>
    </div>

    <div class="members-list">
      <!-- 在线用户 -->
      <div class="members-category">
        <div class="category-title">ONLINE — {{ onlineMembers.length }}</div>
        <div class="category-members">
          <div
            v-for="member in onlineMembers"
            :key="member.id"
            class="member-item"
            :class="{ 'current-user': member.id === currentUser?.id }"
          >
            <div class="member-avatar">
              <img v-if="member.avatar" :src="member.avatar" alt="Member avatar" />
              <span v-else class="avatar-placeholder">{{ member.username.charAt(0) }}</span>
              <div class="member-status online"></div>
            </div>
            <span class="member-name">{{ member.username }}</span>
          </div>
        </div>
      </div>

      <!-- 离线用户 -->
      <div class="members-category">
        <div class="category-title">OFFLINE — {{ offlineMembers.length }}</div>
        <div class="category-members">
          <div
            v-for="member in offlineMembers"
            :key="member.id"
            class="member-item"
            :class="{ 'current-user': member.id === currentUser?.id }"
          >
            <div class="member-avatar">
              <img v-if="member.avatar" :src="member.avatar" alt="Member avatar" />
              <span v-else class="avatar-placeholder">{{ member.username.charAt(0) }}</span>
              <div class="member-status offline"></div>
            </div>
            <span class="member-name">{{ member.username }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Server, User } from '../../types';

interface Props {
  currentServer: Server | null;
  currentUser: User | null;
}

const props = defineProps<Props>();

// 模拟在线状态（实际项目中应该从服务器获取）
const onlineMembers = computed(() => {
  if (!props.currentServer) return [];
  // 假设前半部分用户在线
  return props.currentServer.members.slice(0, Math.ceil(props.currentServer.members.length / 2));
});

const offlineMembers = computed(() => {
  if (!props.currentServer) return [];
  // 假设后半部分用户离线
  return props.currentServer.members.slice(Math.ceil(props.currentServer.members.length / 2));
});
</script>

<style scoped>
.user-sidebar {
  width: 240px;
  height: 100vh;
  background-color: #2f3136;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid #202225;
}

.sidebar-header h3 {
  font-size: 12px;
  font-weight: 600;
  color: #8e9297;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.members-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.members-category {
  margin-bottom: 16px;
}

.category-title {
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
  color: #8e9297;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.category-members {
  padding: 0 8px;
}

.member-item {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  margin-bottom: 1px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.member-item:hover {
  background-color: #3a3c43;
}

.member-item.current-user {
  background-color: #3a3c43;
}

.member-avatar {
  position: relative;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 8px;
}

.member-avatar img {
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

.member-status {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 3px solid #2f3136;
}

.member-status.online {
  background-color: #3ba55d;
}

.member-status.offline {
  background-color: #747f8d;
}

.member-name {
  font-size: 15px;
  color: #dcddde;
  font-weight: 500;
}

.member-item.current-user .member-name {
  color: #ffffff;
}

/* 滚动条样式 */
.members-list::-webkit-scrollbar {
  width: 8px;
}

.members-list::-webkit-scrollbar-track {
  background: transparent;
}

.members-list::-webkit-scrollbar-thumb {
  background: #42454a;
  border-radius: 4px;
}

.members-list::-webkit-scrollbar-thumb:hover {
  background: #4e5156;
}
</style>