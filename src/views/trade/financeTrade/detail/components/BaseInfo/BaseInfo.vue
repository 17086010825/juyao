<!--
 * @Author: bowen
 * @Date: 2023-02-02 11:03:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 15:43:36
 * @Description: 基本信息
-->
<script setup lang="ts">
import TradeInfoVue from '@/views/trade/financeTrade/detail/components/BaseInfo/components/TradeInfo/TradeInfo.vue'
import SubAreaVue from '@/views/trade/financeTrade/detail/components/BaseInfo/components/SubArea/SubArea.vue'
import OverviewOfTransactionsVue from '@/views/trade/financeTrade/detail/components/BaseInfo/components/OverviewOfTransactions/OverviewOfTransactions.vue'
import FollowUpNoteVue from '@/views/trade/financeTrade/detail/components/BaseInfo/components/FollowUpNote.vue'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

infoStore.getInfo()
</script>

<template>
  <div class="jy-flex-row">
    <!-- 主区域 -->
    <div class="main_area">
      <!-- 交易信息 -->
      <TradeInfoVue />
      <!-- 交易概览 -->
      <OverviewOfTransactionsVue />
      <!-- 跟进记录 -->
      <FollowUpNoteVue />
    </div>
    <!-- 右侧联系人 -->
    <SubAreaVue />
  </div>
</template>

<style lang="scss" scoped>
.main_area {
  min-width: 840px;
  width: calc(100% - 340px);
}
</style>
