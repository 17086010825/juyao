<!--
 * @Author: bowen
 * @Date: 2023-04-19 13:39:57
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 16:02:20
 * @Description: APP下载
-->
<script setup lang="ts">
import { useModalStore } from '@/views/home/store/useModalStore'

const modalStore = useModalStore()
</script>

<template>
  <el-dialog
    :model-value="modalStore.getModal('appDownload')"
    title="APP下载"
    @close="modalStore.closeModal('appDownload')"
  >
    123
  </el-dialog>
</template>

<style scoped></style>
