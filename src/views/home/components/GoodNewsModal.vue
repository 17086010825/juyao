<!--
 * @Author: bowen
 * @Date: 2023-04-19 16:02:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 18:52:16
 * @Description: 喜报查看
-->
<script setup lang="ts">
import { useModalStore } from '@/views/home/store/useModalStore'

import goodNewsBg from '@/assets/goodNewsBg.png'

const modalStore = useModalStore()
watch(
  () => modalStore.getModal('goodNews'),
  (visible) => {
    if (visible) {
      console.log(modalStore.getData('goodNews'))
    }
  },
)
</script>

<template>
  <div>
    <el-dialog
      :model-value="modalStore.getModal('goodNews')"
      :show-close="false"
      @close="modalStore.closeModal('goodNews')"
    >
      <template #title> <img :src="goodNewsBg" /></template>
      <div class="title">{{ modalStore.getData('goodNews').content }}</div>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
:deep(.el-dialog) {
  background: transparent;
}
:deep(.el-dialog__header) {
  padding: 0;
  margin: 0;
}
:deep(.el-dialog__body) {
  background-color: #fff;
}
</style>
