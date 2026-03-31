<!--
 * @Author: bowen
 * @Date: 2022-11-18 15:30:35
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-18 15:48:14
 * @Description: file content
-->
<script lang="ts" setup>
defineProps({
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
  // 背景色
  backgroundColor: {
    type: String,
    default: '#e8f4ff',
  },
  // title字体色
  color: {
    type: String,
    default: '#1f2329',
  },
  // 方块色
  blockColor: {
    type: String,
    default: '#3370ff',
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
      backgroundColor: backgroundColor,
    }"
  >
    <div class="title-box">
      <!-- 标题前方蓝色方块 -->
      <span
        v-if="showBlock"
        class="blue-block"
        :style="{
          background: blockColor,
        }"
      />
      <span
        class="title-text"
        :style="{
          color: color,
        }"
      >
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
  border-bottom: 1px solid #dbdee9;
  border-top: 1px solid #dbdee9;
  padding: 0 24px;
  overflow: hidden;
  margin-bottom: 20px;
  .title-box {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    font-size: 14px;

    .blue-block {
      display: inline-block;
      width: 4px;
      height: 16px;
      margin-right: 12px;
    }
    .title-text {
      font-weight: 600;
      line-height: 16px;
    }
    .subtitle-text {
      color: #989ea6;
      line-height: 16px;
      margin-left: 6px;
    }
    .status-text {
      margin-left: 6px;
    }
  }
}
</style>
