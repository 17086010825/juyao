<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 16:13:13
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-27 16:36:44
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\amortizationOfRentBillDetail.vue
 * @Description: 房租兑费-单据详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import { storeAmortizationDataGetList } from '@/api/shopRent'
import TitleBar from '@/components/TitleBar/blue.vue'
import Bill from '@/views/rent/paymentOrder/components/detail/Bill.vue'
const state = reactive({
  tableData: [],
  minHeight: null,
  billId: '',
  billCode: '',
  documentId: '',
})
const route = useRoute()
onMounted(() => {
  state.billId = route.query.id
  state.documentId = route.query.documentId
  storeAmortizationDataGetList({
    id: state.billId,
    documentId: state.documentId,
  }).then((res) => {
    if (res.code === 200) {
      state.tableData = res.data || []
      if (state.tableData.length) {
        state.billCode = state.tableData[0].documentNo
      }
    }
  })
})
</script>
<template>
  <div>
    <TitleBar>
      <template #title> 房屋兑费摊销单 </template>
    </TitleBar>
    <div class="bill-box">
      <Bill
        :has-table-footer="false"
        :title="{
          billCode: state.billCode,
          // num:'NO.02'
        }"
        :status="1"
      >
        <template #table>
          <div ref="tableRef">
            <el-table :data="state.tableData" border>
              <el-table-column prop="storeName" label="门店名称" min-width="100" />
              <el-table-column prop="proportionOfExpensesBorne" label="摊销比例" min-width="100" align="right">
                <template #default="{ row }">
                  {{ ((row.proportionOfExpensesBorne * 100 * 1000) / 1000).toFixed(2) }}%
                </template>
              </el-table-column>
              <el-table-column prop="amortizationDays" label="单位（天）" min-width="100" />
              <el-table-column prop="leaseAmount" label="摊销金额 元/月" min-width="100" align="right">
                <template #default="{ row }">
                  {{ (row.leaseAmount || 0).toFixed(6) }}
                </template>
              </el-table-column>
              <el-table-column prop="leaseAmountDays" label="摊销金额 元/天" min-width="100" align="right">
                <template #default="{ row }">
                  {{ (row.leaseAmountDays || 0).toFixed(6) }}
                </template>
              </el-table-column>
              <el-table-column prop="exchangeFeeAmount" label="兑费摊销 元/月" min-width="100" align="right">
                <template #default="{ row }">
                  {{ row.exchangeFeeAmount ? row.exchangeFeeAmount : 0.0 }}
                </template>
              </el-table-column>
              <el-table-column prop="exchangeFeeAmountDays" label="兑费摊销 元/天" min-width="100" align="right">
                <template #default="{ row }">
                  {{ (row.exchangeFeeAmountDays || 0).toFixed(6) }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
        <template #btn>
          <!--          <el-button type="success">审核</el-button>-->
          <el-button disabled class="border-blue" type="">打印收据</el-button>
        </template>
      </Bill>
    </div>
  </div>
</template>
