<!--
 * @Description: 无效池审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 13:37:50
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-05 17:03:26
-->
<script setup lang="ts">
import useTabContent from '@/views/customer/verify/invalid/hook/useTabContent'
import TabAll from '@/views/customer/verify/invalid/component/TabAll.vue'
import TabWait from '@/views/customer/verify/invalid/component/TabWait.vue'
import TabPass from '@/views/customer/verify/invalid/component/TabPass.vue'
import TabReject from '@/views/customer/verify/invalid/component/TabReject.vue'

const { activeTab, handleTabClick } = useTabContent()
</script>

<template>
  <div class="customer-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="TabAll" />
        <el-tab-pane label="待审核" name="TabWait" />
        <el-tab-pane label="已通过" name="TabPass" />
        <el-tab-pane label="已驳回" name="TabReject" />
      </el-tabs>
    </div>

    <!-- 全部 -->
    <TabAll v-if="activeTab === 'TabAll'" />

    <!-- 待审核Tab -->
    <TabWait v-if="activeTab === 'TabWait'" />

    <!-- 已通过Tab -->
    <TabPass v-if="activeTab === 'TabPass'" />

    <!-- 已驳回 -->
    <TabReject v-if="activeTab === 'TabReject'" />
  </div>
</template>

<style lang="scss" scoped>
.customer-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
