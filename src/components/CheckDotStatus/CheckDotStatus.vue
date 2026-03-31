<!--
 * @Description: 带圈的状态样式组件
 * @Date: 2023-02-08 14:50:26
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 21:18:50
-->

<script lang="ts" setup>
const props = defineProps({
  // 配置项
  options: {
    type: Object,
    default() {
      /**
       * wait-等待状态-黄色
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
  <div class="status-dot-box">
    <!-- 状态小圆点 -->
    <span v-if="hasDot" :class="statusClass" class="status-dot" />
    <!-- 要展示的状态文字 -->
    <span :class="statusClass" class="status-text">
      <span><slot /></span>
    </span>
  </div>
</template>
<style lang="scss" scoped>
.status-dot-box {
  z-index: 1;
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: center;
  .status-dot {
    background-color: #fff;
    display: inline-block;
    padding: 4px;

    border-radius: 50%;
    margin-right: 10px;
    &.wait {
      border: 4px solid #3470ff;
    }
    &.warning {
      border: 4px solid #f39800;
    }
    &.complete {
      border: 4px solid #1aa259;
    }
    &.fail {
      border: 4px solid #fc3d4b;
    }
    &.destroy {
      border: 4px solid #989ea6;
    }
  }
  .status-text {
    min-width: 56px;
    padding: 1px 10px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    &.wait {
      background: #3470ff;
      color: #fff;
    }
    &.warning {
      background: #f39800;
      color: #fff;
    }
    &.complete {
      background: #cdecdb;
      color: #1aa259;
    }
    &.fail {
      background: #ffc5c9;
      color: #fc3d4b;
    }
    &.destroy {
      background: #d9d9d9;
      color: #1f2329;
    }
  }
}
</style>
