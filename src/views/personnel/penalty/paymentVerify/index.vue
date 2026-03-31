<!--
 * @Description: 交款审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 15:57:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-04 14:23:55
-->
<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import TabAll from '@/views/personnel/penalty/paymentVerify/components/TabAll.vue'
import TabWait from '@/views/personnel/penalty/paymentVerify/components/TabWait.vue'
import TabPass from '@/views/personnel/penalty/paymentVerify/components/TabPass.vue'
import TabReject from '@/views/personnel/penalty/paymentVerify/components/TabReject.vue'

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
        <el-tab-pane label="待对账" name="TabWait" />
        <el-tab-pane label="对账成功" name="TabPass" />
        <el-tab-pane label="对账失败" name="TabReject" />
      </el-tabs>
    </div>

    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" />

    <!-- 待对账 -->
    <TabWait v-if="activeTab === 'TabWait'" />

    <!-- 对账成功 -->
    <TabPass v-if="activeTab === 'TabPass'" />

    <!-- 对账失败 -->
    <TabReject v-if="activeTab === 'TabReject'" />
  </div>
</template>

<style lang="scss" scoped>
.payment-verify-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
