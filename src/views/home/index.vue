<!--
 * @Description: 首页
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-05-07 11:31:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 10:27:33
-->
<script setup lang="ts">
import HomeLayout from '@/views/home/components/HomeLayout/index.vue'
import FloatTools from '@/views/home/components/FloatTools/index.vue'
import AppDownloadModal from '@/views/home/components/AppDownloadModal.vue'
import NoticeModal from '@/views/home/components/NoticeModal.vue'
import NewsModal from '@/views/home/components/NewsModal.vue'
import GoodNewsModal from '@/views/home/components/GoodNewsModal.vue'
import CalculatorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/CalculatorDialog.vue'
import BargainingModal from '@/views/home/components/BargainingModal.vue'
import { useRouter } from 'vue-router'
import { useHomeStore } from '@/views/home/store/useHomeStore'
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
const { dialog, openDialog, closeDialog } = useDialog()
const { jumpMenu } = useJump()
const homeStore = useHomeStore()
const router = useRouter()

const handleToolsOpen = (module) => {
  switch (module) {
    case 'feedback':
      jumpMenu('auxiliaryModulesFeedback', {})
      break
    case 'calculator':
      openDialog('CalculatorDialog')
      break
    default:
      break
  }
}
homeStore.homeInit()

// 仅登录进入首页才弹窗
watch(
  () => router.options.history.state.back,
  (nVal) => {
    if (nVal === '/login') {
      homeStore.showHomeNotice()
    }
  },
  {
    immediate: true,
  },
)
</script>

<template>
  <div class="home">
    <!-- 首页 -->
    <HomeLayout />
    <!-- 右侧浮动工具栏 -->
    <FloatTools @open="handleToolsOpen" />
    <!-- App下载弹窗 -->
    <AppDownloadModal />
    <!-- 通知公告弹窗详情 -->
    <NoticeModal />
    <!-- 新闻播报弹窗详情 -->
    <NewsModal />
    <!-- 喜报弹窗详情 -->
    <GoodNewsModal />
    <!-- 计算器弹窗详情 -->
    <CalculatorDialog
      v-if="dialog['CalculatorDialog']"
      @cancel="closeDialog('CalculatorDialog')"
    />
    <!-- 降价房弹窗 -->
    <BargainingModal />
  </div>
</template>

<style lang="scss" scoped>
.home {
  height: 600px;
  margin: 12px !important;
}
</style>
