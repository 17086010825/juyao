<!--
 * @Author: bowen
 * @Date: 2022-11-02 14:59:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-03 14:11:01
 * @Description: file content
-->
<script setup lang="ts">
import { ElTimeline, ElTimelineItem } from 'element-plus'
defineProps({
  data: {
    type: Array as PropType<any>,
    default() {
      return []
    },
  },
})

const status = {
  0: {
    type: 'info',
    color: '#909399',
  },
  1: {
    type: 'success',
    color: '#67C23A',
  },
  2: {
    type: 'danger',
    color: '#F56C6C',
  },
}
</script>

<template>
  <el-timeline placement="bottom">
    <template v-for="(item, index) in data" :key="index">
      <el-timeline-item :color="status[item.checkStatus]?.color" :hide-timestam="false" type="primary">
        <div style="display: flex">
          <el-tag effect="dark" :type="status[item.checkStatus]?.type">{{ item.checkStatusName }}</el-tag>
          <div style="color: #fff">
            <div class="flex-center" style="line-height: 24px">
              <div style="margin-left: 12px">审核人：{{ item.checkUserName }}</div>
              <div style="margin-left: 12px">审核时间：{{ item.checkDate }}</div>
            </div>
            <div v-if="item.checkStatus === 2" style="margin-left: 12px; line-height: 24px">驳回原因：{{ item.checkContent }}
            </div>
          </div>
        </div>
      </el-timeline-item>
    </template>
  </el-timeline>
</template>

<style lang="scss" scoped>
.flex-center {
  display: flex;
  align-items: center;
}
</style>
