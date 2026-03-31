<!--
 * @Description: App设备审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-13 20:49:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-14 14:36:13
-->
<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import TabAll from '@/views/backmanagement/deviceBinding/app/components/TabAll.vue'
import TabWait from '@/views/backmanagement/deviceBinding/app/components/TabWait.vue'
import TabPass from '@/views/backmanagement/deviceBinding/app/components/TabPass.vue'
import TabReject from '@/views/backmanagement/deviceBinding/app/components/TabReject.vue'

const activeTab = ref('TabWait')
const handleTabClick = (tab: TabsPaneContext) => {
  activeTab.value = `${tab.paneName}`
}
</script>

<template>
  <div class="payment-verify-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="TabAll" />
        <el-tab-pane label="待审核" name="TabWait" />
        <el-tab-pane label="已通过" name="TabPass" />
        <el-tab-pane label="已驳回" name="TabReject" />
      </el-tabs>
    </div>

    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" />

    <!-- 待审核 -->
    <TabWait v-if="activeTab === 'TabWait'" />

    <!-- 审核成功 -->
    <TabPass v-if="activeTab === 'TabPass'" />

    <!-- 已驳回 -->
    <TabReject v-if="activeTab === 'TabReject'" />
  </div>
</template>

<style lang="scss" scoped></style>
