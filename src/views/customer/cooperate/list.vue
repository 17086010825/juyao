<!--
 * @Description:合作客列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 11:22:00
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-25 13:00:26
-->
<script setup lang="ts">
import useTabContent from '@/views/customer/cooperate/hook/useTabContent'
import TabPool from '@/views/customer/cooperate/component/TabPool.vue'
import TabInitiated from '@/views/customer/cooperate/component/TabInitiated.vue'
import TabAccepted from '@/views/customer/cooperate/component/TabAccepted.vue'

const emits = defineEmits(['close', 'submit'])
const { activeTab, handleTabClick } = useTabContent()
</script>

<template>
  <div class="customer-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="合作池" name="TabPool" />
        <el-tab-pane label="我发起的" name="TabInitiated" />
        <el-tab-pane label="我接受的" name="TabAccepted" />
      </el-tabs>
    </div>

    <!-- 合作池Tab -->
    <TabPool v-if="activeTab === 'TabPool'" />

    <!-- 我发起的Tab -->
    <TabInitiated v-if="activeTab === 'TabInitiated'" />

    <!-- 我接受的Tab -->
    <TabAccepted v-if="activeTab === 'TabAccepted'" />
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
