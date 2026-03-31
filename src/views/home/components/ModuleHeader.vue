<!--
 * @Author: bowen
 * @Date: 2023-04-23 18:49:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 10:05:10
 * @Description: 首页模块头部
-->
<script setup lang="ts">
import arrow_right_blue from '@/assets/arrow_right_blue.png'

defineProps({
  title: { type: String, require: true, default: '' },
  sub: { type: String, default: '' },
  hasMore: { type: true, default: true },
})

const emits = defineEmits(['more'])
</script>

<template>
  <div class="jy-align-center jy-justify-between">
    <div class="jy-align-center">
      <div class="title">{{ title }}</div>
      <div v-if="sub" class="sub">{{ sub }}</div>
    </div>
    <el-link
      v-if="hasMore"
      type="primary"
      :underline="false"
      class="jy-align-center"
      @click="emits('more')"
    >
      <div style="line-height: 14px">更多</div>
      <img :src="arrow_right_blue" class="arrow" />
    </el-link>
  </div>
</template>

<style scoped>
.title {
  font-size: 14px;
  font-family: PingFangSC-Semibold, PingFang SC;
  font-weight: 600;
  color: #646a73;
}
.sub {
  font-size: 12px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #b6babf;
  margin-left: 6px;
}
.arrow {
  width: 14px;
  height: 14px;
}
</style>
