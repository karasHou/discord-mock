<template>
  <div class="server-list">
    <div class="server-icon home-icon" @click="handleHomeClick">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
      </svg>
    </div>
    <div class="server-divider"></div>
    <div
      v-for="server in servers.filter(s => s && s.name)"
      :key="server.id"
      class="server-icon"
      :class="{ active: currentServer?.id === server.id }"
      @click="handleSelectServer(server)"
    >
      <img v-if="server.icon" :src="server.icon" alt="Server icon" />
      <span v-else class="server-placeholder">{{ server.name ? server.name.charAt(0) : '?' }}</span>
    </div>
    <div class="server-icon add-server-icon" @click="handleAddServer">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Server } from '../../types';

interface Props {
  servers: Server[];
  currentServer: Server | null;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  selectServer: [server: Server];
}>();

const handleSelectServer = (server: Server) => {
  emit('selectServer', server);
};

const handleHomeClick = () => {
  console.log('Home clicked');
};

const handleAddServer = () => {
  console.log('Add server clicked');
};
</script>

<style scoped>
.server-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  background-color: #202225;
  height: 100vh;
  overflow-y: auto;
}

.server-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #36393f;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;
}

.server-icon:hover {
  border-radius: 16px;
  background-color: #5865f2;
}

.server-icon.active {
  border-radius: 16px;
  background-color: #5865f2;
}

.server-icon.active::before {
  content: '';
  position: absolute;
  left: -12px;
  width: 8px;
  height: 40px;
  background-color: #ffffff;
  border-radius: 0 4px 4px 0;
}

.home-icon {
  background-color: #3ba55d;
}

.home-icon:hover {
  background-color: #3ba55d;
}

.add-server-icon {
  background-color: #3ba55d;
}

.add-server-icon:hover {
  background-color: #3ba55d;
}

.server-divider {
  width: 32px;
  height: 2px;
  background-color: #2d2f36;
  margin: 8px 0;
  border-radius: 1px;
}

.server-placeholder {
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
}

.server-icon img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.server-list::-webkit-scrollbar {
  width: 4px;
}

.server-list::-webkit-scrollbar-track {
  background: transparent;
}

.server-list::-webkit-scrollbar-thumb {
  background: #42454a;
  border-radius: 2px;
}
</style>