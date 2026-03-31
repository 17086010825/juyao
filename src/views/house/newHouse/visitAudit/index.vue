<!--
 * @Author: bowen
 * @Date: 2022-11-14 08:39:04
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 16:10:21
 * @Description: 到访审核
-->
<script setup lang="ts">
import TabAll from '@/views/house/newHouse/visitAudit/components/TabAll.vue'
import TabPending from '@/views/house/newHouse/visitAudit/components/TabPending.vue'
import TabPassed from '@/views/house/newHouse/visitAudit/components/TabPassed.vue'
import TabRejected from '@/views/house/newHouse/visitAudit/components/TabRejected.vue'
import useVisitAudit from '@/views/house/newHouse/visitAudit/hook/useVisitAudit'

const { activeTab, handleTabClick } = useVisitAudit()
</script>

<template>
  <div>
    <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="全部" name="TabAll" />
      <el-tab-pane label="待审核" name="TabPending" />
      <el-tab-pane label="已审核" name="TabPassed" />
      <el-tab-pane label="已驳回" name="TabRejected" />
    </el-tabs>

    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" ref="tabAllRef" />

    <!-- 待审核Tab -->
    <TabPending v-if="activeTab === 'TabPending'" ref="tabPendingRef" />

    <!-- 已审核Tab -->
    <TabPassed v-if="activeTab === 'TabPassed'" ref="tabPassedRef" />

    <!-- 已驳回 -->
    <TabRejected v-if="activeTab === 'TabRejected'" ref="tabRejectedRef" />
  </div>
</template>

<style lang="scss" scoped></style>
