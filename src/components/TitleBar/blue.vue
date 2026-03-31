<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 09:39:43
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-21 09:40:46
 * @FilePath: \juyao-platform\src\components\TitleBar\blue.vue
 * @Description: 标题
-->
<script lang="ts" setup>
const props = defineProps({
  // 是否显示标题前方带色小方块
  showBlock: {
    type: Boolean,
    default: true,
  },
  // 标题条距离下方的外边距(主要用于盒子折叠后)
  marginBottom: {
    type: Number,
    default: 20,
  },
  topBorder: {
    type: Boolean,
    default: true,
  },
  bottomBorder: {
    type: Boolean,
    default: true,
  },
})
</script>
<template>
  <div
    class="title-bar"
    :style="{
      marginBottom: `${marginBottom}px`,
      borderTop: topBorder ? '1px solid #DBDEE9' : 'none',
      borderBottom: bottomBorder ? '1px solid #DBDEE9' : 'none',
    }"
  >
    <div class="title-box">
      <!-- 标题前方蓝色方块 -->
      <span v-if="showBlock" class="blue-block" />
      <span class="title-text">
        <!-- 主标题文字内容 -->
        <slot name="title" />
      </span>
      <span class="subtitle-text">
        <!-- 副标题文字内容 -->
        <slot name="subtitle" />
      </span>
      <span class="status-text">
        <slot name="status" />
      </span>
    </div>
    <!-- 标题条右侧插槽 -->
    <slot name="right" />
  </div>
</template>
<style lang="scss" scoped>
.title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
  background: #e8f4ff;
  border-bottom: 1px solid #dbdee9;
  border-top: 1px solid #dbdee9;
  padding: 0 24px;
  overflow: hidden;
  .title-box {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    font-size: 14px;
    .title-text {
      font-weight: 600;
      color: #1f2329;
      line-height: 16px;
    }
    .subtitle-text {
      color: #989ea6;
      line-height: 16px;
    }
    .blue-block {
      display: inline-block;
      width: 4px;
      height: 16px;
      background: #3370ff;
      margin-right: 12px;
    }
  }
}
</style>
