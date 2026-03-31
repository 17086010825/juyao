<!--
 * @Description: 带看记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 13:08:26
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 14:17:06
-->
<script setup lang="ts">
import useTakeRecord from '@/views/customer/source/take/hook/useTakeRecord'
import TabSecond from '@/views/customer/source/take/common/TabSecond.vue'
import TabRent from '@/views/customer/source/take/common/TabRent.vue'
import useLocation from '@/hook/useLocation'

const { params } = useLocation()
const { takeRecordState, handleTabClick } = useTakeRecord()

const init = () => {
  // 客源详情跳转来的
  if (params.tab) {
    takeRecordState.activeTab = params.tab
  }
}

init()
</script>

<template>
  <div class="take-container">
    <div class="header">
      <el-tabs v-model="takeRecordState.activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="买二手" name="TabSecond" />
        <el-tab-pane label="租房" name="TabRent" />
      </el-tabs>
    </div>

    <!-- 二手 -->
    <TabSecond v-if="takeRecordState.activeTab === 'TabSecond'" :demand-id="params.demandId" />

    <!-- 租房 -->
    <TabRent v-if="takeRecordState.activeTab === 'TabRent'" :demand-id="params.demandId" />
  </div>
</template>

<style lang="scss" scoped></style>
