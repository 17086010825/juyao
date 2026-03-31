<!--
 * @Author: bowen
 * @Date: 2023-02-24 10:50:06
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 13:52:53
 * @Description: file content
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'

import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'

const infoStore = useInfoStore()
</script>

<template>
  <TitleBarVue :margin-bottom="0">
    <template #title>买卖成交信息</template>
    <template #subtitle
      >成交次数:{{ infoStore.buyOrSaleTradeList.length }}次</template
    >
  </TitleBarVue>

  <div>
    <el-scrollbar height="200px" style="padding: 0px 12px 0">
      <div
        v-for="(item, index) in infoStore.buyOrSaleTradeList"
        :key="item.id"
        :style="
          index === 0
            ? { marginTop: '24px' }
            : index === 9
            ? { marginBottom: '24px' }
            : {}
        "
      >
        <el-row>
          <el-col :span="3">交易编号：</el-col>
          <el-col :span="4">{{ item.clinchCode }}</el-col>
          <el-col :span="2">{{ item.clinchTypeName }}</el-col>
          <el-col :span="3">{{ item.clinchStateName }}</el-col>
          <el-col :span="6">买卖成交时间:{{ item.clinchTime }}</el-col>
          <el-col :span="6">交易关闭时间:{{ item.closeTime }}</el-col>
        </el-row>
        <el-divider v-if="index !== 9" />
      </div>
    </el-scrollbar>
  </div>
</template>

<style lang="scss" scoped>
.area_content {
  padding: 24px 22px;
}
</style>
