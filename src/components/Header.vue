<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';
import myAxios from '../api/myAxios';

const router = useRouter();
const authStore = useAuthStore();

// 함수 선언식으로 사용 (함수 정의식 사용 시 중복 이름 가능)
const redirectLogin = () => {
  // push : 기존 URL을 히스토리 스택에 추가하고 해당 URL로 이동
  router.push('/login');
}
const redirectSignUp = () => {
  router.push('/sign-up');
}

const logout = async () => {
  try {
    await myAxios.post('/api/auth/logout');
  } catch(error) {
    console.error(error);
    alert("로그아웃 처리 실패");
  }
  authStore.clearAuthStore();
}
</script>

<template>
  <header class="header">
    <RouterLink class="logo" to="/">Meerkatgram</RouterLink>
    <div class="header-actions">
      <button 
        v-if="!authStore.isLoggedIn"
        class="btn btn-small btn-outline"
        @click="redirectLogin()"
      >로그인</button>
      <button 
        v-if="!authStore.isLoggedIn"
        class="btn btn-small"
        @click="redirectSignUp()"
      >회원가입</button>
      <button
        v-if="authStore.isLoggedIn"
        class="btn btn-small"
        @click="logout()"
      >로그아웃</button>
    </div>
  </header>
</template>

<style scoped>
.header {
  width: 100%;
  max-width: var(--width-wide);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
}
.logo {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-decoration: none;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
</style>
