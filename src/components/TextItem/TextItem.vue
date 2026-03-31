<!--
 * @Author: bowen
 * @Date: 2022-09-22 08:51:39
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-11 10:20:11
 * @Description: file content
-->
<script setup lang="ts">
defineProps({
  label: String,
})
</script>

<template>
  <div class="text-item">
    <div class="label">{{ label }}:</div>
    <div class="value">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
// 文字信息
.text-item {
  flex: 1;
  display: flex;
  margin-right: 24px;
  padding-bottom: 8px;
  font-size: 15px;

  // 左侧文字
  .label {
    min-width: 60px;
    margin-right: 12px;
    color: #989ea6;
  }

  // 右侧文字
  .value {
    color: #1f2329;
    flex: 1;
    &.bold {
      font-weight: 600;
    }
  }

  &:last-child {
    margin-right: 0;
  }
}
</style>
