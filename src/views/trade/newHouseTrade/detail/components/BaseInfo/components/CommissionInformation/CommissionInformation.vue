<!--
 * @Author: bowen
 * @Date: 2023-02-03 14:35:52
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-12 10:38:15
 * @Description: 佣金信息
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'

const store = useInfoStore()
</script>

<template>
  <TitleBarVue :margin-bottom="0">
    <template #title>佣金信息</template>
  </TitleBarVue>
  <div class="area_content">
    <el-row class="info_item">
      <el-col :span="8" class="jy-flex-row">
        <div class="key">平台信息:</div>
        <div class="value">{{ store.primaryInfo.platformName }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">平台直签:</div>
        <div class="value">{{ store.primaryInfo.platformTypeName }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">结佣方式:</div>
        <div class="value">{{ store.primaryInfo.settlementModeName }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">税点:</div>
        <div class="value">{{ store.primaryInfo.commissionTaxPoint }}%</div>
      </el-col>
      <el-col v-if="store.type === 'company'" :span="8" class="jy-flex-row">
        <div class="key">公司佣金:</div>
        <div class="value">{{ store.primaryInfo.firmCommissionAmount }}元</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">门店佣金:</div>
        <div class="value">{{ store.primaryInfo.commissionAmount }}元</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">开始时间:</div>
        <div class="value">{{ store.primaryInfo.startDate }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">结束时间:</div>
        <div class="value">{{ store.primaryInfo.endDate }}</div>
      </el-col>
      <el-col :span="store.type === 'company' ? 24 : 16" class="jy-flex-row">
        <div class="key">备注:</div>
        <div class="value">{{ store.primaryInfo.remarks }}</div>
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
.area_content {
  padding: 24px 22px;

  .info_item {
    font-size: 14px;
    font-weight: 400;
    color: #1f2329;

    .key {
      font-size: 14px;
      font-weight: 400;
      color: #989ea6;
      margin-bottom: 12px;
    }

    .value {
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;
      margin-left: 14px;
    }

    .link {
      margin-left: 16px;
    }
  }

  .timeline {
    margin-left: 200px;

    :deep(.el-timeline-item__node--primary) {
      border-color: #3370ff;
    }

    :deep(.el-timeline-item__timestamp) {
      position: absolute;
      left: -128px;
      top: -4px;
      font-size: 14px;
      font-weight: 400;
      color: #3370ff;
    }

    .timeline_title {
      font-size: 14px;
      font-weight: 600;
      color: #3370ff;
    }

    .timeline_name {
      font-size: 14px;
      font-weight: 600;
      color: #1f2329;
      margin-left: 13px;
    }

    .timeline_dep {
      font-size: 12px;
      font-weight: 600;
      color: #989ea6;
      margin-left: 8px;
    }

    .timeline_content {
      font-size: 14px;
      font-weight: 400;
      color: #989ea6;
      margin-top: 8px;
    }
  }
}</style>
