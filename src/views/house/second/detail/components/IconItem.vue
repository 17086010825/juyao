<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-02 10:39:17
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 09:29:38
 * @FilePath: \juyao-business\src\views\house\second\detail\components\IconItem.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script lang="ts" setup>
const props = defineProps({
  icon: {
    type: String,
    default: null,
  },
})
</script>
<template>
  <div class="icon-item">
    <div class="icon-box">
      <svg-icon v-if="props.icon" :name="icon" />
    </div>
    <div class="text">
      <slot />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.icon-item {
  padding: 0 10px;
  cursor: pointer;

  .icon-box {
    width: 40px;
    height: 40px;
    margin: 5px;

    .icon {
      width: 40px;
      height: 40px;
      border-radius: 20px;
    }
  }

  .text {
    height: 22px;
    font-size: 12px;
    font-weight: 400;
    color: #1f2329;
    line-height: 22px;
    text-align: center;
  }
}
</style>
