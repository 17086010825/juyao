<!--
 * @Author: bowen
 * @Date: 2023-04-19 09:03:21
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 16:34:48
 * @Description: 荣誉殿堂tab
-->
<script setup lang="ts">
const emits = defineEmits(['change'])

const translateX = ref(0)
const activeId = ref()
const tab_content = ref()

const handlePrev = () => {
  if (translateX.value >= -30) {
    translateX.value = 0
    return
  }
  translateX.value += 30
}

const handleNext = () => {
  const max = parseInt(
    ((tab_content.value.scrollWidth - tab_content.value.clientWidth) /
      tab_content.value.clientWidth) *
      100,
  )
  if (translateX.value <= -max) {
    translateX.value = -max
    return
  }
  translateX.value -= 30
}

const handleActive = (id) => {
  activeId.value = id
  emits('change', id)
}
</script>

<template>
  <div class="tabs jy-flex-row">
    <div
      class="prev"
      :style="translateX === 0 ? { cursor: 'not-allowed' } : {}"
      @click="handlePrev"
    ></div>
    <div class="tabs_shell">
      <div
        ref="tab_content"
        class="tabs_content"
        :style="{ transform: `translateX(${translateX}%)` }"
      >
        <div
          v-for="(item, index) in 5"
          class="tab"
          :class="index === activeId ? 'active_tab' : ''"
          @click="handleActive(index)"
        >
          3月门店业绩排行
        </div>
      </div>
    </div>

    <div class="next" @click="handleNext"></div>
  </div>
</template>

<style scoped lang="scss">
.tabs {
  position: relative;
  height: 100%;
  margin: 10px -20px 0;

  .tabs_shell {
    width: 100%;
    height: 34px;
    overflow: hidden;
    margin: 0 40px;
    .tabs_content {
      display: flex;
      transition: all 0.3s;
      .tab {
        height: 34px;
        font-size: 14px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #b6babf;
        padding: 6px 12px;
        border-top: 1px solid #e4e7ec;
        border-right: 1px solid #e4e7ec;
        border-bottom: 1px solid #e4e7ec;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
      }
      .active_tab {
        border-bottom: 0px;
        color: #3370ff;
      }
    }
  }

  .prev {
    position: absolute;
    z-index: 10;
    top: 0;
    left: 0px;
    height: 34px;
    width: 40px;
    cursor: pointer;
    border-top: 1px solid #e4e7ec;
    border-bottom: 1px solid #e4e7ec;
    border-left: 1px solid #e4e7ec;
    background: url('@/assets/next_double.png') no-repeat;
    background-position: center;
    transform: rotate(180deg);
  }
  .next {
    position: absolute;
    z-index: 10;
    top: 0;
    right: 0px;
    height: 34px;
    width: 40px;
    cursor: pointer;
    border-top: 1px solid #e4e7ec;
    border-bottom: 1px solid #e4e7ec;
    border-left: 1px solid #e4e7ec;
    background: url('@/assets/next_double.png') no-repeat;
    background-position: center;
  }
}
</style>
