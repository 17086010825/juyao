<!--
 * @Description: 交易流程配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import TradeProcessPage from '@/views/trade/correlationConfig/tradeProcess/components/TradeProcessPage/index.vue'
import ProcessNode from '@/views/trade/correlationConfig/tradeProcess/components/ProcessNode/ProcessNode.vue'
import HeaderTitle from '@/views/trade/correlationConfig/components/HeaderTitle/HeaderTitle.vue'

const tabPos = ref('process')
</script>
<template>
  <div class="box">
    <HeaderTitle>交易流程配置</HeaderTitle>
    <el-radio-group v-model="tabPos" size="large" class="group">
      <el-radio-button label="process">交易流程</el-radio-button>
      <el-radio-button label="node">流程节点</el-radio-button>
    </el-radio-group>
    <TradeProcessPage v-if="tabPos === 'process'" />
    <ProcessNode v-else />
  </div>
</template>

<style scoped lang="scss">
.box {
  background-color: #fff;
  font-family: Microsoft Yahei;
  padding: 20px;

  .group {
    margin-top: 20px;
  }
}
</style>
