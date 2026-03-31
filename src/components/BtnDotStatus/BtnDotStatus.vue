<!--
 * @Description: 带圆点的类似按钮样式的状态样式组件
 * @Date: 2023-02-08 14:50:26
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-08 14:50:26
-->

<script lang="ts" setup>
const props = defineProps({
  // 配置项
  options: {
    type: Object,
    default() {
      /**
       * wait-等待状态-蓝色
       * complete-完成-绿色
       * fail-失败-红色
       * 默认配置项是匹配单据类审核状态
       * 待复核1 待审核2 已审核3 已作废4
       */
      return {
        1: 'wait',
        2: 'wait',
        3: 'complete',
        4: 'fail',
        5: 'warning',
      }
    },
  },
  // 状态码
  status: Number,
  showBg: {
    type: Boolean,
    default: true,
  },
  // 是否展示小圆点
  hasDot: {
    type: Boolean,
    default: true,
  },
})
// 根据状态码和配置项匹配对应的样式

const statusClass = computed(() => {
  return props.options[props.status]
})
</script>
<template>
  <div class="status-dot-box" :class="statusClass">
    <!-- 状态小圆点 -->
    <span v-if="hasDot" class="status-dot" />
    <!-- 要展示的状态文字 -->
    <span class="status-text">
      <span><slot /></span>
    </span>
  </div>
</template>
<style lang="scss" scoped>
.status-dot-box {
  user-select: none;
  padding: 5px 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  .status-dot {
    background-color: #fff;
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    margin-right: 4px;
  }
  .status-text {
    color: #fff;
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
  }

  &.wait {
    background: #409eff;
  }
  &.complete {
    background: #67c23a;
  }
  &.fail {
    background: #f56c6c;
  }
  &.warning {
    background: #e6a23c;
  }
  &.destroy {
    background: #909399;
  }
}
</style>
