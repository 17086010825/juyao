<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 10:02:55
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-30 10:38:42
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\detail.vue
 * @Description: 费用摊销-详情
-->
<script lang="ts" setup>
import moment from 'moment'
import AmortizationDetailDialog from './dialog/AmortizationDetailDialog.vue'
import { useFeeDetailStore } from './store/detail'
const { feeDeState, toDetail, showAmortizationDetail, getDetail } = useFeeDetailStore()
getDetail()
</script>
<template>
  <div>
    <div class="info-box">
      <div v-for="(item, index) in feeDeState.infoData" :key="index" :style="item.style" class="info-item">
        <div class="label">{{ item.label }}</div>
        <div class="value">{{ item.value }}</div>
      </div>
    </div>
    <div ref="tableRef">
      <el-table
        :height="feeDeState.tableHeight"
        row-key="id"
        border
        :data="feeDeState.tableData"
        class="hz-house-table"
      >
        <el-table-column type="index" width="80" label="序号" />
        <el-table-column prop="documentNo" min-width="100" label="摊销单编号">
          <template #default="{ row }">
            <el-link v-if="row.amortizationType === 1" type="primary" @click="toDetail(row)">{{
              row.documentNo
            }}</el-link>
            <div v-else>{{ row.documentNo }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="startTime" min-width="100" label="摊销开始时间">
          <template #default="{ row }">
            {{ row.startTime ? moment(row.startTime, 'YYYYMMDDHHmmss').format('YYYY-MM-DD') : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="endTime" min-width="100" label="摊销结束时间">
          <template #default="{ row }">
            {{ row.endTime ? moment(row.endTime, 'YYYYMMDDHHmmss').format('YYYY-MM-DD') : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="amortizationDays" min-width="100" label="摊销天数" />
        <el-table-column prop="amountOfMoney" min-width="140" label="装修费摊销金额 元/月" align="right">
          <template #default="{ row }">
            {{ Number(row.amountOfMoney || 0).toFixed(6) }}
          </template>
        </el-table-column>
        <el-table-column prop="exchangeFeeAmount" min-width="140" label="兑费摊销金额 元/月" align="right">
          <template #default="{ row }">
            {{ Number(row.exchangeFeeAmount || 0).toFixed(6) }}
          </template>
        </el-table-column>
        <el-table-column prop="amortizationType" min-width="100" label="审核状态">
          <template #default="{ row }">
            <DotStatus :options="{ 0: 'wait', 1: 'complete' }" :status="row.amortizationType">
              <span v-if="row.amortizationType === 0">待摊销</span>
              <span v-if="row.amortizationType === 1">已摊销</span>
            </DotStatus>
          </template>
        </el-table-column>
        <el-table-column min-width="100" label="日摊明细">
          <template #default="{ row }">
            <el-link type="primary" @click="showAmortizationDetail(row)">明细</el-link>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 日摊销明细 -->
    <AmortizationDetailDialog
      v-if="feeDeState.amortizationDetailDialog"
      :amortize-id="feeDeState.dialogData.amortizeId"
      @on-cancel="feeDeState.amortizationDetailDialog = false"
    />
  </div>
</template>
<style scoped lang="scss">
.info-box {
  display: grid;
  grid-template-columns: repeat(4, 240px);
  background-color: #fff;
  margin: 10px 0;
  padding: 20px 28px;
  color: #1f2329;
  .info-item {
    display: flex;
    grid-gap: 10px;
    margin: 7px 0;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    .label {
    }
    .value {
    }
  }
}
</style>
