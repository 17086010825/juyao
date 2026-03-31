<script setup lang="ts">
import { useRouter } from 'vue-router'
import { message } from '@/utils/message'
import { useLayout } from '@/layout/hooks/useLayout'
import { useUserStoreHook } from '@/store/modules/user'
import bg from '@/assets/login/bg.png'
import logo from '@/assets/login/logo.png'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useDataThemeChange } from '@/layout/hooks/useDataThemeChange'
import { initRouter } from '@/router/utils'

defineOptions({
  name: 'Login',
})
const router = useRouter()
const loading = ref(false)

const { initStorage } = useLayout()
initStorage()

const { dataTheme, dataThemeChange } = useDataThemeChange()
dataThemeChange()

const username = ref('administrator@8888')
const password = ref('123456')

const onLogin = async () => {
  loading.value = true
  if (!username.value || !password.value) return
  const params = {
    username: username.value,
    password: password.value,
  }

  useUserStoreHook()
    .loginByUsername(params)
    .then(() => {
      // 获取后端路由
      initRouter().then(() => {
        router.push('/')
        message('登录成功', { type: 'success' })
      })
    })
  loading.value = false
}

/** 使用公共函数，避免`removeEventListener`失效 */
function onkeypress({ code }: KeyboardEvent) {
  if (code === 'Enter') {
    onLogin()
  }
}

onMounted(() => {
  window.document.addEventListener('keypress', onkeypress)
})

onBeforeUnmount(() => {
  window.document.removeEventListener('keypress', onkeypress)
})
</script>

<template>
  <div class="bg-grid">
    <div class="top-bg" />
    <img :src="bg" class="bottom-wave" />
  </div>
  <div class="login-container">
    <div class="content-left">
      <div class="content-left-box">
        <img :src="logo" class="left-box-logo" />
        <div class="welcome-en">Welcome</div>
        <div class="welcome-zh">欢迎登录住房宝后台平台管理系统</div>
      </div>
    </div>
    <div class="login-box">
      <div class="login-form">
        <h2
          v-motion
          :initial="{
            opacity: 0,
            y: 100,
          }"
          :enter="{
            opacity: 1,
            y: 0,
            transition: {
              delay: 100,
            },
          }"
        >
          登录
        </h2>
        <div
          v-motion
          class="input-group user focus"
          :initial="{
            opacity: 0,
            y: 100,
          }"
          :enter="{
            opacity: 1,
            y: 0,
            transition: {
              delay: 200,
            },
          }"
        >
          <div class="icon">
            <IconifyIconOffline icon="fa-user" width="14" height="14" />
          </div>
          <div>
            <h5>用户名</h5>
            <input v-model="username" type="text" class="input" />
          </div>
        </div>
        <div
          v-motion
          class="input-group pwd focus"
          :initial="{
            opacity: 0,
            y: 100,
          }"
          :enter="{
            opacity: 1,
            y: 0,
            transition: {
              delay: 300,
            },
          }"
        >
          <div class="icon">
            <IconifyIconOffline icon="fa-lock" width="14" height="14" />
          </div>
          <div>
            <h5>密码</h5>
            <input
              v-model="password"
              type="password"
              class="input"
              @keyup.enter="onLogin"
            />
          </div>
        </div>
        <button
          v-motion
          class="btn"
          :initial="{ opacity: 0, y: 10 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: 400 } }"
          @click="onLogin"
        >
          登录
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('@/style/login.css');
</style>
