<!--
 * @Description: 约看记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 11:26:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 13:37:07
-->
<script setup lang="ts">
import useBookedRecord from '@/views/customer/source/booked/hook/useBookedRecord'
import TabSecond from '@/views/customer/source/booked/component/TabSecond.vue'
import TabRent from '@/views/customer/source/booked/component/TabRent.vue'
import useLocation from '@/hook/useLocation'

const { params } = useLocation()
const { bookedRecordState, handleTabClick } = useBookedRecord()

const init = () => {
  // 客源详情跳转来的
  if (params.tab) {
    bookedRecordState.activeTab = params.tab
  }
}

init()
</script>

<template>
  <div class="booked-container">
    <div class="header">
      <el-tabs v-model="bookedRecordState.activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="买二手" name="TabSecond" />
        <el-tab-pane label="租房" name="TabRent" />
      </el-tabs>
    </div>
    <!-- 买二手Tab -->
    <TabSecond v-if="bookedRecordState.activeTab === 'TabSecond'" :demand-id="params.demandId" />

    <!-- 租房 -->
    <TabRent v-if="bookedRecordState.activeTab === 'TabRent'" :demand-id="params.demandId" />
  </div>
</template>

<style lang="scss" scoped>
.booked-container {
}
</style>
