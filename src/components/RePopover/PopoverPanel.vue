<script setup lang="ts">
type ListType = {
  // 状态名称
  statusName: string
  // 审核人
  userName: string
  // 审核日期
  date: string
  // 部门名称
  deptName: string
  // 驳回原因
  remark: string
}
const props = defineProps({
  // pop框宽度
  width: {
    type: Number,
    default: 400,
  },
  list: {
    type: Array as PropType<ListType[]>,
    default: () => [],
  },
})
</script>

<template>
  <el-popover placement="left" :width="width" trigger="click">
    <template #reference>
      <slot name="title" />
    </template>
    <div class="popover-panel-box">
      <el-timeline>
        <el-timeline-item
          v-for="(item, index) in list"
          :key="index"
          :color="item.color || '#0bbd87'"
          hide-timestamp
          :timestamp="item.date"
        >
          <div class="apply-panel-box">
            <div class="panel-status">{{ item.statusName }}</div>
            <div class="panel-content">
              <div class="content-line">
                <div class="title">{{ item.userName }}</div>
                <div>{{ item.date }}</div>
                <div>{{ item.deptName }}</div>
              </div>
              <div class="content-des">
                <span class="sub-title">驳回原因：</span>
                <span>{{ item.remark }}</span>
              </div>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
  </el-popover>
</template>

<style lang="scss" scoped>
.apply-panel-box {
  display: flex;
  gap: 10px;
  .panel-status {
    font-weight: bold;
  }
  .panel-content {
    .content-line {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #9e9e9e;
      .title {
        color: #303133;
      }
    }
    .content-des {
      padding: 10px 0px;
      background: #f6f9ff;
      .sub-title {
        color: #303133;
      }
    }
  }
}
</style>
