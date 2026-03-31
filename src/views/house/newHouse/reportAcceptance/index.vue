<!--
 * @Author: bowen
 * @Date: 2022-11-14 08:39:04
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 14:29:22
 * @Description: 报备受理
-->
<script setup lang="ts">
import TabAll from '@/views/house/newHouse/reportAcceptance/components/TabAll.vue'
import TabPending from '@/views/house/newHouse/reportAcceptance/components/TabPending.vue'
import TabAccepted from '@/views/house/newHouse/reportAcceptance/components/TabAccepted.vue'
import TabRejected from '@/views/house/newHouse/reportAcceptance/components/TabRejected.vue'
import { useReportAcceptanceStore } from '@/views/house/newHouse/reportAcceptance/store/useReportAcceptanceStore'
import { storeToRefs } from 'pinia'

const { handleTabClick } = useReportAcceptanceStore()
const { activeTab } = storeToRefs(useReportAcceptanceStore())
</script>

<template>
  <div>
    <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="全部" name="TabAll" />
      <el-tab-pane label="待受理" name="TabPending" />
      <el-tab-pane label="已受理" name="TabAccepted" />
      <el-tab-pane label="已拒绝" name="TabRejected" />
    </el-tabs>
    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" ref="tabAllRef" />

    <!-- 待受理Tab -->
    <TabPending v-if="activeTab === 'TabPending'" ref="tabPendingRef" />

    <!-- 已受理Tab -->
    <TabAccepted v-if="activeTab === 'TabAccepted'" ref="tabAcceptedRef" />

    <!-- 已拒绝 -->
    <TabRejected v-if="activeTab === 'TabRejected'" ref="tabRejectedRef" />
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-tabs--card > .el-tabs__header .el-tabs__item.is-active) {
  color: #fff;
  background: var(--el-color-primary);
}
</style>
