<!--
 * @Description: 房源详情文字组件
 * @Date: 2023-01-12 16:19:38
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-12 16:47:10
 * @FilePath: \juyao-platform\src\views\house\second\detail\components\BaseInfoClip\TextItem.vue
-->
<script lang="ts" setup>
defineProps({
  label: String,
})
</script>
<template>
  <div class="text-item">
    <div class="label">{{ label }}</div>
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

  // 左侧文字-最多4字
  .label {
    margin-right: 12px;
    font-size: 14px;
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
