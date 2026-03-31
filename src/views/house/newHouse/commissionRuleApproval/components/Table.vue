<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-15 09:29:59
 * @Description: 表格组件
-->
<script setup lang="ts">
import DotStatus from '@/components/DotStatus/index.vue'
import { PERM } from '@/directives/permission/Perm'
defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits([
  'refresh',
  'handleEdit',
  'handleDelete',
  'handleDetail',
  'handlePay',
  'handleReject',
  'handlePassed',
])

// 佣金金额单位
const commissionMapType = new Map([
  ['佣金金额', '元'],
  ['面积计算', '元/m²'],
  ['成交金额百分比', '%'],
  ['计算公式', ''],
])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="houseName" label="楼盘名称" width="150px">
      <template #default="{ row }">
        <el-link type="primary" @click="emits('handleDetail', row)">{{ row.houseName }}</el-link>
      </template>
    </el-table-column>
    <el-table-column prop="platformName" label="合作方" />
    <el-table-column prop="platformType" label="平台类型">
      <template #default="{ row }">{{ row.platformType === '1' ? '平台' : '直签' }}</template>
    </el-table-column>
    <el-table-column prop="commissionType" label="佣金类型" />
    <el-table-column prop="commissionAmount" label="总佣金" width="100px">
      <template #default="{ row }"> {{ row.commissionAmount }}</template>
    </el-table-column>
    <el-table-column prop="commissionTaxPoint" label="总税点">
      <template #default="{ row }">{{ row.commissionTaxPoint }}</template>
    </el-table-column>
    <el-table-column prop="firmCommissionAmount" label="公司佣金" width="100px">
      <template #default="{ row }"> {{ row.firmCommissionAmount }}</template>
    </el-table-column>
    <!-- <el-table-column prop="firmCommissionTaxPoint" label="公司税点">
      <template #default="{ row }">{{ row.firmCommissionTaxPoint }}%</template>
    </el-table-column> -->
    <el-table-column prop="shopCommissionAmount" label="门店佣金" width="100px">
      <template #default="{ row }"> {{ row.shopCommissionAmount }} </template>
    </el-table-column>

    <el-table-column prop="invoiceType" label="发票类型" />
    <el-table-column prop="settlementMode" label="结佣方式" />
    <el-table-column prop="startDate" label="开始时间" width="100px" />
    <el-table-column prop="endDate" label="截止时间" width="100px" />
    <el-table-column prop="remarks" label="备注" show-overflow-tooltip />
    <el-table-column prop="checkStatusName" label="审核状态">
      <template #default="{ row }">
        <DotStatus
          :options="{
            2: 'wait',
            3: 'complete',
            4: 'info',
            5: 'fail',
          }"
          :status="row.checkStatus"
          style="cursor: pointer"
          >{{ row.checkStatusName }}</DotStatus
        >
        <!-- <el-popover effect="dark" trigger="hover" placement="bottom" width="auto">
          <template #default>
            <TimeLineVue :data="row.checkStatuss" />
          </template>
          <template #reference>
            <DotStatus
              :options="{
                2: 'wait',
                3: 'complete',
                4: 'info',
                5: 'fail',
              }"
              :status="row.checkStatus"
              style="cursor: pointer"
              >{{ row.checkStatusName }}</DotStatus
            >
          </template>
        </el-popover> -->
      </template>
    </el-table-column>
    <el-table-column prop="rejectReason" label="驳回原因" show-overflow-tooltip />

    <el-table-column label="操作" min-width="120" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link v-auth="[row.butPcPerm, PERM.flow_adopt]" type="primary" @click="emits('handlePassed', row)"
            >审核</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.flow_reject]" type="primary" @click="emits('handleReject', row)"
            >驳回</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
