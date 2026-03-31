<!--
 * @Author: bowen
 * @Date: 2023-04-19 10:55:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 09:54:45
 * @Description: 右侧浮动按钮
-->
<script setup lang="ts">
import { useModalStore } from '@/views/home/store/useModalStore'
import bargaining_icon from '@/assets/bargaining_icon.png'
import feedback_icon from '@/assets/feedback.png'
import calculators_icon from '@/assets/calculators.png'
import app_download_icon from '@/assets/app_download.png'

const emits = defineEmits(['open'])

const modalStore = useModalStore()
</script>

<template>
  <div class="floatTools jy-flex-col jy-align-center">
    <div
      v-if="!modalStore.getModal('bargaining')"
      class="bargaining_icon"
      @click="modalStore.openModal('bargaining')"
    >
      <img :src="bargaining_icon" />
    </div>
    <div class="tools jy-flex-col jy-justify-evenly jy-align-center">
      <div
        class="jy-flex-col jy-align-center jy-justify-center tools_item"
        @click="emits('open', 'feedback')"
      >
        <img :src="feedback_icon" class="icon" />
        <div class="text">意见反馈</div>
      </div>
      <div
        class="jy-flex-col jy-align-center jy-justify-center tools_item"
        @click="emits('open', 'calculator')"
      >
        <img :src="calculators_icon" class="icon" />
        <div class="text">计算器</div>
      </div>
      <div
        class="jy-flex-col jy-align-center jy-justify-center tools_item"
        @click="modalStore.openModal('appDownload')"
      >
        <img :src="app_download_icon" class="icon" />
        <div class="text">APP下载</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.floatTools {
  position: fixed;
  bottom: 90px;
  right: 20px;
  z-index: 6666;
  width: 80px;
  .bargaining_icon {
    width: 80px;
    height: 80px;
    cursor: pointer;
  }
  .tools {
    width: 50px;
    height: 221px;
    background: #ffffff;
    box-shadow: 0px 0px 5px 0px rgba(0, 0, 0, 0.27);
    border-radius: 50px;
    .tools_item {
      cursor: pointer;
      .icon {
        width: 28px;
        height: 28px;
      }
      .text {
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #646a73;
        margin-top: 4px;
        transform: scale(0.8);
      }
    }
  }
}
</style>
