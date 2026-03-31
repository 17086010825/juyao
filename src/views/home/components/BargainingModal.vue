<!--
 * @Author: bowen
 * @Date: 2023-04-24 09:32:35
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 10:01:57
 * @Description: 降价房
-->
<script setup lang="ts">
import LowPrice from '@/views/house/second/lowPrice/lowPrice.vue'
import { useModalStore } from '@/views/home/store/useModalStore'

import { pcQueryState } from '@/api/house/second/detail'

import bargingImg from '@/assets/bargaining.png'
import icon from '@/assets/bargaining_icon.png'
import closeImg from '@/assets/closex.png'

const modalStore = useModalStore()

const data = ref<any>({})

const lowPrice = reactive({
  visible: false,
  data: {},
})

// 查看降价详情
const handleDetail = () => {
  lowPrice.data = data.value
  lowPrice.visible = true
}
// 每当打开时获取最新的数据
watch(
  () => modalStore.getModal('bargaining'),
  async (visible) => {
    if (visible) {
      const res = await pcQueryState()
      data.value = res.data
    }
  },
)
// 进入首页直接请求 查看是否需要直接展示
onMounted(async () => {
  const res = await pcQueryState()
  data.value = res.data
  if (res.data.flagShow === 1) {
    modalStore.openModal('bargaining')
  }
})
</script>

<template>
  <div>
    <div v-if="modalStore.getModal('bargaining')" class="bargaining">
      <img :src="bargingImg" />
      <img
        class="close-icon"
        :src="closeImg"
        @click="modalStore.closeModal('bargaining')"
      />
      <img class="icon" :src="icon" alt="" />
      <span v-if="data.flagTurn" class="text" @click="handleDetail"
        >今日降价
        <span class="ergodic">
          {{ data.todaySum }}
        </span>
        套房源，
        <span class="ergodic">点击查看</span>
        降价房源详情&nbsp;&gt;
      </span>
      <span v-else class="text">
        {{ data.defaultHint }}
      </span>
    </div>
    <LowPrice v-if="lowPrice.visible" @onCancel="lowPrice.visible = false" />
  </div>
</template>

<style scoped lang="scss">
.bargaining {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  .icon {
    position: absolute;
    left: 47px;
    width: 100px;
    height: 100px;
    top: 19px;
  }
  .close-icon {
    position: absolute;
    right: 16px;
    top: 57px;
    cursor: pointer;
  }
  .text {
    cursor: pointer;
    position: absolute;
    left: 165px;
    top: 78px;
    .ergodic {
      color: #3370ff;
    }
  }
}
</style>
