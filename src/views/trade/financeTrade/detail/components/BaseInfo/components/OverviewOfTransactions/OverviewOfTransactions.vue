<!--
 * @Author: bowen
 * @Date: 2023-02-03 14:40:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 13:28:48
 * @Description: 交易概览
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import HandoverSheetsVue from '@/views/trade/financeTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/HandoverSheets.vue'
</script>

<template>
  <TitleBarVue :margin-bottom="0">
    <template #title>交易情况概览</template>
  </TitleBarVue>
  <el-row :gutter="24" class="area_content">
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <HandoverSheetsVue />
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.area_content {
  padding: 24px 22px;
}
</style>
