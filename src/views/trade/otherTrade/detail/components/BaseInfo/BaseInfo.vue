<!--
 * @Author: bowen
 * @Date: 2023-02-02 11:03:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 10:01:05
 * @Description: 基本信息
-->
<script setup lang="ts">
import TradeInfoVue from './components/TradeInfo/TradeInfo.vue'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

infoStore.getInfo()
</script>

<template>
  <div class="jy-flex-row">
    <!-- 交易信息 -->
    <TradeInfoVue />
  </div>
</template>

<style lang="scss" scoped>
.main_area {
  min-width: 864px;
  width: calc(100% - 340px);
}
</style>
