<!--
 * @Description: 工资处理审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 13:10:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 09:57:04
-->
<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import TabAll from '@/views/personnel/salary/audit/components/TabAll.vue'
import TabWait from '@/views/personnel/salary/audit/components/TabWait.vue'
import TabPass from '@/views/personnel/salary/audit/components/TabPass.vue'
import TabReject from '@/views/personnel/salary/audit/components/TabReject.vue'

const activeTab = ref('TabWait')
</script>

<template>
  <div class="salary-audit-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card">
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

    <!-- 已通过 -->
    <TabPass v-if="activeTab === 'TabPass'" />

    <!-- 待审核 -->
    <TabReject v-if="activeTab === 'TabReject'" />
  </div>
</template>

<style lang="scss" scoped>
.salary-audit-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
