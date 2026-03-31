<!--
 * @Description: 奖励审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 20:17:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-30 19:16:26
-->
<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import TabAll from '@/views/personnel/incentive/verify/components/TabAll.vue'
import TabWait from '@/views/personnel/incentive/verify/components/TabWait.vue'
import TabPassed from '@/views/personnel/incentive/verify/components/TabPassed.vue'
import TabReject from '@/views/personnel/incentive/verify/components/TabReject.vue'

const activeTab = ref('TabWait')
const handleTabClick = (tab: TabsPaneContext) => {
  activeTab.value = `${tab.paneName}`
}
</script>

<template>
  <div class="incentive-verify-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="TabAll" />
        <el-tab-pane label="待审核" name="TabWait" />
        <el-tab-pane label="已通过" name="TabPassed" />
        <el-tab-pane label="已驳回" name="TabReject" />
      </el-tabs>
    </div>

    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" />

    <!-- 待审核 -->
    <TabWait v-if="activeTab === 'TabWait'" />

    <!-- 待审核 -->
    <TabPassed v-if="activeTab === 'TabPassed'" />

    <!-- 待审核 -->
    <TabReject v-if="activeTab === 'TabReject'" />
  </div>
</template>

<style lang="scss" scoped>
.incentive-verify-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
