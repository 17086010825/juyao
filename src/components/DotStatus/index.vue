<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 16:59:08
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-26 15:16:37
 * @FilePath: \juyao-platform\src\components\DotStatus\BillsConfig.vue
 * @Description: 状态小圆点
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
  <div class="status-dot-box">
    <!-- 状态小圆点 -->
    <span v-if="hasDot" class="status-dot" :class="statusClass" />
    <!-- 要展示的状态文字 -->
    <span class="status-text">
      <span :class="showBg ? statusClass : ''"><slot /></span>
    </span>
  </div>
</template>
<style lang="scss" scoped>
.status-dot-box {
  display: flex;
  align-items: center;
  .status-dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    margin-right: 4px;
  }
  .status-text {
    .info {
      color: #909399;
      background: rgba(134, 136, 141, 0.08);
      padding: 5px 5px;
      border-radius: 4px;
      font-size: 12px;
    }
    .wait {
      color: #3370ff;
      background: rgba(51, 112, 255, 0.08);
      padding: 5px 5px;
      border-radius: 4px;
      font-size: 12px;
    }
    .complete {
      color: #1ed972;
      background: rgba(30, 217, 114, 0.08);
      padding: 5px 5px;
      border-radius: 4px;
      font-size: 12px;
    }
    .fail {
      color: #ff3867;
      background: rgba(255, 56, 56, 0.08);
      padding: 5px 5px;
      border-radius: 4px;
      font-size: 12px;
    }
    .warning {
      color: #e6a700;
      background: rgba(230, 167, 0, 0.08);
      padding: 5px 5px;
      border-radius: 4px;
      font-size: 12px;
    }
  }
  .info {
    background: #909399;
  }
  .wait {
    background: #3370ff;
  }
  .complete {
    background: #1ed972;
  }
  .fail {
    background: #ff3867;
  }
  .warning {
    background: #e6a700;
  }
}
</style>
