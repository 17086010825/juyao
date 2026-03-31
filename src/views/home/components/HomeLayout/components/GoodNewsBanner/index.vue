<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:00:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 18:52:42
 * @Description: 喜报模块
-->
<script setup lang="ts">
import { useHomeStore } from '@/views/home/store/useHomeStore'
import { useModalStore } from '@/views/home/store/useModalStore'
const homeStore = useHomeStore()
const modalStore = useModalStore()
const index = ref(0)
let startTime = null
let time = null
const next = () => {
  time = new Date().getTime()
  if (startTime === null) {
    startTime = time
  }
  if (time - startTime >= 5000) {
    startTime = time
    if (index.value + 1 === homeStore.goodNewsList.length) {
      index.value = 0
    } else {
      index.value += 1
    }
  }

  requestAnimationFrame(next)
}

const handleOpen = () => {
  if (homeStore.goodNewsList[index.value]) {
    modalStore.openModal('goodNews', homeStore.goodNewsList[index.value])
  }
}

onMounted(() => {
  if (homeStore.goodNewsList.length) {
    requestAnimationFrame(next)
  }
})
</script>

<template>
  <div class="goodNewsBanner jy-align-center" @click="handleOpen">
    <div class="goodNewsBanner_bg"></div>
    <div class="goodNewsBanner_bg_people"></div>
    <div
      class="goodNewsBanner_text"
      :style="
        homeStore.goodNewsList.length
          ? {
              cursor: 'pointer',
            }
          : {}
      "
    >
      {{
        homeStore.goodNewsList.length
          ? homeStore.goodNewsList[index].content
          : '暂无喜报数据'
      }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.goodNewsBanner {
  position: relative;
  width: 100%;
  height: 60px;
  background: linear-gradient(360deg, #598aff 0%, #81a7ff 100%);
  border-radius: 4px;
  padding-left: 24px;
  .goodNewsBanner_bg {
    position: absolute;
    top: 0;
    right: 0;
    background: url('@/assets/goodNewsBanner.png');
    height: 100%;
    width: 100%;
    background-repeat: no-repeat;
    background-position: right;
    border-radius: 4px;
  }
  .goodNewsBanner_bg_people {
    position: absolute;
    top: 0;
    right: 127px;
    background: url('@/assets/goodNewsBannerPeople.png');
    height: 72px;
    width: 100%;
    background-repeat: no-repeat;
    background-position: right;
  }
  .goodNewsBanner_text {
    width: 440px;
    font-size: 14px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #ffffff;
  }
}
</style>
