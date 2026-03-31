<!--
 * @Author: bowen
 * @Date: 2023-03-15 09:40:52
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-15 09:49:00
 * @Description: 各个交易详情下方跟进模块
-->
<script setup lang="ts">
defineProps({
  data: {
    type: Object as PropType<any[]>,
    default() {
      return []
    },
  },
})
</script>

<template>
  <el-timeline v-if="data.length" class="timeline">
    <el-timeline-item
      v-for="(activity, index) in data"
      :key="index"
      type="primary"
      color="#fff"
      size="normal"
      hollow
      :timestamp="activity.makerDate"
    >
      <div>
        <div class="jy-align-baseline">
          <div class="timeline_title">
            {{ activity.followTypeName }}
          </div>
          <div class="timeline_name">{{ activity.makerUserName }}</div>
          <div class="timeline_dep">( {{ activity.makerDeptName }})</div>
        </div>
        <div class="timeline_content">{{ activity.followContent }}</div>
      </div>
    </el-timeline-item>
  </el-timeline>

  <div v-else>暂无跟进</div>
</template>

<style scoped lang="scss">
.timeline {
  margin-left: 200px;

  :deep(.el-timeline-item__node--primary) {
    border-color: #3370ff;
  }

  :deep(.el-timeline-item__timestamp) {
    position: absolute;
    left: -145px;
    top: -4px;
    font-size: 14px;
    font-weight: 400;
    color: #3370ff;
  }

  .timeline_title {
    font-size: 14px;
    font-weight: 600;
    color: #3370ff;
  }

  .timeline_name {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
    margin-left: 13px;
  }

  .timeline_dep {
    font-size: 12px;
    font-weight: 600;
    color: #989ea6;
    margin-left: 8px;
  }

  .timeline_content {
    font-size: 14px;
    font-weight: 400;
    color: #989ea6;
    margin-top: 8px;
  }
}
</style>
