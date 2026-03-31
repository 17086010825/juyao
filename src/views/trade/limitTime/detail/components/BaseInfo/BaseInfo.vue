<!--
 * @Author: bowen
 * @Date: 2023-02-02 11:03:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 13:42:19
 * @Description: 基本信息
-->
<script setup lang="ts">
import TradeInfoVue from './components/TradeInfo/TradeInfo.vue'
import SubAreaVue from './components/SubArea/SubArea.vue'
import FollowUpNoteVue from '@/views/trade/limitTime/detail/components/BaseInfo/components/FollowUpNote.vue'
import TransactionInformationVue from './components/TransactionInformation/TransactionInformation.vue'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
const infoStore = useInfoStore()
infoStore.getInfo()
</script>

<template>
  <div class="jy-flex-row">
    <!-- 主区域 -->
    <div class="main_area">
      <!-- 交易信息 -->
      <TradeInfoVue />
      <!-- 买卖信息 -->
      <TransactionInformationVue />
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
