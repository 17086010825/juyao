<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 10:49:58
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-30 11:24:10
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\billDetail.vue
 * @Description: 费用摊销-单据详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import TitleBar from '@/components/TitleBar/blue.vue'
import Bill from '@/views/rent/paymentOrder/components/detail/Bill.vue'
import { storeDecorationDataGetStoreDecorationData } from '@/api/shopRent'
const route = useRoute()
const state = reactive({
  tableData: [],
  billId: '',
  billCode: '',
})
const getDetails = async () => {
  const res = await storeDecorationDataGetStoreDecorationData({ id: route.query.id })
  if (res.code === 200) {
    console.log(res.data)
    state.tableData = res.data || []
    if (state.tableData.length) {
      state.billCode = state.tableData[0].documentNo
    }
  }
}
getDetails()
</script>
<template>
  <div class="page">
    <TitleBar>
      <template #title> 装修费摊销单 </template>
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
            <el-table :data="state.tableData">
              <el-table-column prop="storeName" label="门店名称" min-width="100" />
              <el-table-column prop="proportionOfExpensesBorne" label="摊销比例" min-width="100">
                <template #default="{ row }"> {{ (row.proportionOfExpensesBorne * 100).toFixed(2) }} % </template>
              </el-table-column>
              <el-table-column prop="amortizationDays" label="单位" min-width="100" />
              <el-table-column prop="amountOfMoney" label="装修金额 元/月" min-width="100" align="right">
                <template #default="{ row }">
                  {{ Number(row.amountOfMoney || 0).toFixed(6) }}
                </template>
              </el-table-column>
              <el-table-column prop="amountOfMoneyDays" label="装修金额 元/天" min-width="100" align="right">
                <template #default="{ row }">
                  {{ Number(row.amountOfMoneyDays || 0).toFixed(6) }}
                </template>
              </el-table-column>
              <el-table-column prop="exchangeFeeAmount" label="兑费金额 元/月" min-width="100" align="right">
                <template #default="{ row }">
                  {{ Number(row.exchangeFeeAmount || 0).toFixed(6) }}
                </template>
              </el-table-column>
              <el-table-column prop="exchangeFeeAmountDays" label="兑费金额 元/天" min-width="100" align="right">
                <template #default="{ row }">
                  {{ Number(row.exchangeFeeAmountDays || 0).toFixed(6) }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
        <template #btn>
          <!--          <el-button type="success">审核</el-button>-->
          <el-button class="border-blue" type="" disabled>打印收据</el-button>
        </template>
      </Bill>
    </div>
  </div>
</template>
<style scoped lang="scss">
.page {
  background-color: #fff;
  padding: 20px;
}
</style>
