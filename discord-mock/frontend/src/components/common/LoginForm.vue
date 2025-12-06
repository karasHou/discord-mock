<template>
  <div class="login-form">
    <div class="login-header">
      <h1>Welcome to Discord Mock</h1>
      <p>Please enter your username to continue</p>
    </div>
    <div class="login-body">
      <input
        type="text"
        v-model="username"
        placeholder="Enter your username"
        @keyup.enter="handleLogin"
        class="username-input"
      />
      <button @click="handleLogin" class="login-button" :disabled="!username.trim()">
        Login
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  login: [username: string];
}>();

const username = ref('');

const handleLogin = () => {
  if (username.value.trim()) {
    emit('login', username.value.trim());
  }
};
</script>

<style scoped>
.login-form {
  background-color: #2f3136;
  border-radius: 8px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 8px;
}

.login-header p {
  font-size: 14px;
  color: #b9bbbe;
}

.login-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.username-input {
  background-color: #36393f;
  border: 1px solid #040405;
  border-radius: 4px;
  padding: 12px 16px;
  font-size: 16px;
  color: #dcddde;
  outline: none;
  transition: border-color 0.15s ease;
}

.username-input:focus {
  border-color: #00b0f4;
  box-shadow: 0 0 0 1px #00b0f4;
}

.username-input::placeholder {
  color: #72767d;
}

.login-button {
  background-color: #5865f2;
  border: none;
  border-radius: 4px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.login-button:hover:not(:disabled) {
  background-color: #4752c4;
}

.login-button:disabled {
  background-color: #4752c4;
  opacity: 0.5;
  cursor: not-allowed;
}
</style>