<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 14:45:32
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-30 15:05:27
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\detail.vue
 * @Description: 房租兑费-详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import { useExcDetailStore } from './store/detail'
import AmortizationRentDetailDialog from './dialog/detail/AmortizationRentDetailDialog.vue'
import DotStatus from '@/components/DotStatus/index.vue'
const { excDetailState, getDetails, toDetail, showAmortizationDetail } = useExcDetailStore()
const route = useRoute()
onMounted(() => {
  excDetailState.dealId = route.query.id
  getDetails()
})
</script>
<template>
  <div>
    <div class="info-box">
      <div v-for="(item, index) in excDetailState.infoData" :key="index" :style="item.style" class="info-item">
        <div class="label">{{ item.label }}</div>
        <div class="value">{{ item.value }}</div>
      </div>
    </div>
    <el-table border :data="excDetailState.tableData">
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
          {{ row.startTime ? row.startTime : '-' }}
        </template>
      </el-table-column>
      <el-table-column prop="endTime" min-width="100" label="摊销结束时间">
        <template #default="{ row }">
          {{ row.endTime ? row.endTime : '-' }}
        </template>
      </el-table-column>
      <el-table-column prop="amortizationDays" min-width="80" label="摊销天数" />
      <el-table-column align="right" prop="leaseAmount" min-width="100" label="租赁费摊销金额 元/月">
        <template #default="{ row }">
          {{ Number(row.leaseAmount || 0).toFixed(6) }}
        </template>
      </el-table-column>
      <el-table-column align="right" prop="exchangeFeeAmount" min-width="100" label="兑费摊销金额 元/月">
        <template #default="{ row }">
          {{ Number(row.exchangeFeeAmount || 0).toFixed(6) }}
        </template>
      </el-table-column>
      <el-table-column min-width="80" label="摊销状态">
        <template #default="{ row }">
          <DotStatus :options="{ 0: 'wait', 1: 'complete' }" :status="row.amortizationType">
            <span>{{ row.amortizationType === 0 ? '未摊销' : '' }}</span>
            <span>{{ row.amortizationType === 1 ? '已摊销' : '' }}</span>
          </DotStatus>
        </template>
      </el-table-column>
      <el-table-column min-width="100" label="日摊明细">
        <template #default="{ row }">
          <el-link type="primary" @click="showAmortizationDetail(row)">明细</el-link>
        </template>
      </el-table-column>
    </el-table>
    <!-- 日摊销明细 -->
    <AmortizationRentDetailDialog
      v-if="excDetailState.amortizationRentDetailDialog"
      :amortize-id="excDetailState.dialogData.amortizeId"
      @on-cancel="excDetailState.amortizationRentDetailDialog = false"
    />
  </div>
</template>
<style scoped lang="scss">
.info-box {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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
  }
}
</style>
