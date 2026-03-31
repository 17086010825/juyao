<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 14:33:16
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-05 11:11:47
 * @FilePath: \juyao-platform\src\views\rent\expense\detail.vue
 * @Description: 费用摊销详情
-->
<script lang="ts" setup>
import { storeExpensesAmortizationGetList } from '@/api/shopRent'
import TitleBar from '@/components/TitleBar/blue.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const state = reactive({
  detailsTableData: [],
  enumsStatus: [
    { code: 2, name: '已摊销', status: 'success' },
    { code: 1, name: '未摊销', status: 'primary' },
  ],
  billCode: '',
  groupingId: '',
  num: '',
  type: '',
  contractCode: '',
  abstracts: '',
  costVoucherDetailId: '',
  documentNo: '',
})
state.billCode = route.query.code
state.groupingId = route.query.id
state.contractCode = route.query.contractCode
state.abstracts = route.query.abstracts
state.costVoucherDetailId = route.query.costVoucherDetailId
state.documentNo = route.query.documentNo

const params = {
  documentNo: state.billCode,
  groupingId: state.groupingId,
  abstracts: state.abstracts,
  costVoucherDetailId: state.costVoucherDetailId,
}
console.log('🚀 ~ file: detail.vue:40 ~ params', params)
storeExpensesAmortizationGetList(params).then((res) => {
  if (res.code === 200) {
    state.detailsTableData = res.data
    if (res.data && res.data.length) {
      state.type = res.data[0].type
    }
  }
})
</script>
<template>
  <div class="box">
    <TitleBar>
      <template #title> 费用摊销明细 </template>
      <template #subtitle>
        {{ state.contractCode ? `(${state.contractCode})` : '' }}
      </template>
    </TitleBar>
    <div class="bill">
      <header class="bill-header" :class="(state.enumsStatus.find((e) => e.code === state.type) || {}).status">
        <div class="title">{{ state.num }}</div>
        <div class="code">
          <span>单据编号: {{ state.billCode }}</span>
        </div>
        <div class="status">
          {{ (state.enumsStatus.find((e) => e.code === state.type) || {}).name }}
        </div>
        <div style="margin-left: 20px">
          <slot name="right" />
        </div>
      </header>
      <main class="tableBox">
        <el-table :data="state.detailsTableData">
          <el-table-column label="门店名称" prop="depName" />
          <el-table-column label="摊销比例" prop="proportionOfExpensesBorne">
            <template #default="{ row }"> {{ (row.proportionOfExpensesBorne * 100).toFixed(2) }}% </template>
          </el-table-column>
          <el-table-column label="摊销金额/元" prop="amortizationAmount" align="right">
            <template #default="{ row }">
              {{ Number(row.amortizationAmount || 0).toFixed(6) }}
            </template>
          </el-table-column>
        </el-table>
      </main>
    </div>
  </div>
</template>
<style scoped lang="scss">
.box {
  background-color: #fff;
  padding: 20px;
  .bill {
    width: 800px;
    border-radius: 5px;
    border: 1px solid #dbdee9;
    .bill-header {
      margin: 20px 0;
      display: flex;
      align-items: center;
      height: 60px;
      &.primary {
        background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
        .title {
          color: #3370ff;
        }
        .status {
          background: rgba(51, 112, 255, 0.14);
          color: #3370ff;
        }
      }
      &.success {
        background: linear-gradient(270deg, #ffffff 0%, #daefe7 100%);
        .title {
          color: #1aa259;
        }
        .status {
          background: rgba(26, 162, 89, 0.14);
          color: #1aa259;
        }
      }
      .title {
        font-size: 30px;
        font-family: Bahnschrift;
      }
      .code {
        margin: 0 24px 0 14px;
        font-size: 16px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
      }
      .status {
        width: 70px;
        height: 25px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
      }
    }
  }
  .tableBox {
    padding: 20px;
  }
}
</style>
