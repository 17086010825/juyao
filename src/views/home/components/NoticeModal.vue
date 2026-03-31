<!--
 * @Author: bowen
 * @Date: 2023-04-19 16:02:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 08:40:21
 * @Description: 通知公告查看
-->
<script setup lang="ts">
import { useModalStore } from '@/views/home/store/useModalStore'
import * as api from '@/api/auxiliaryModules/notice'

import notice_bg from '@/assets/notice_bg.png'
import annex_icon from '@/assets/annex_icon.png'
import close_round from '@/assets/close_round.png'

const modalStore = useModalStore()
const data = ref<any>({})
watch(
  () => modalStore.getModal('notice'),
  (visible) => {
    console.log(modalStore.getData('notice'))
    if (visible) {
      api
        .noticeDetail({ id: modalStore.getData('notice').id })
        .then((res: any) => {
          data.value = res.data
        })
    }
  },
)
</script>

<template>
  <div>
    <el-dialog
      :model-value="modalStore.getModal('notice')"
      :show-close="false"
      @close="modalStore.closeModal('notice')"
    >
      <template #header="{ close }">
        <img :src="notice_bg" />
        <img :src="close_round" class="close" @click="close" />
      </template>
      <div class="title">{{ data.title }}</div>
      <div v-html="data.content" class="content" style="margin-top: 24px"></div>
      <div class="jy-flex-col" style="margin-top: 24px">
        <div
          v-for="item in data.annexs"
          :key="item.name"
          class="jy-align-center"
        >
          <img :src="annex_icon" class="annex_icon" />
          <el-link type="primary" :href="item.url"
            >附件1：{{ item.name }}</el-link
          >
        </div>
      </div>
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
.close {
  position: absolute;
  width: 24px;
  height: 24px;
  top: 12px;
  right: 12px;
  cursor: pointer;
  z-index: 10;
}
.title {
  font-size: 22px;
  font-family: PingFangSC-Medium, PingFang SC;
  font-weight: 500;
  color: #252525;
}
.content {
  font-size: 18px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #252525;
}
.annex_icon {
  width: 24px;
  height: 24px;
  margin-right: 5px;
}
</style>
