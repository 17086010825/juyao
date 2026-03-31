<!--
 * @Author: bowen
 * @Date: 2023-02-07 19:53:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 18:14:29
 * @Description: 默认打印模板
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/print'
const props = defineProps({
  type: String,
  id: String,
})
const printReceiptEnum = {
  debt: {
    title: '欠条',
    projectName: '欠款项目',
    fn: api.arrearsPrint,
  },
  payee: {
    title: '业务收款单',
    projectName: '收费项目',
    fn: api.collectionPrint,
  },
  depositHolding: {
    title: '定金保管单',
    projectName: '收费项目(定金类)',
    fn: api.deposit,
  },
  costPayment: {
    title: '成本付款单',
    projectName: '付款项目',
    fn: api.costPayPrint,
  },
  refundForm: {
    title: '退款单',
    projectName: '退款项目',
    fn: api.refundPrint,
  },
}
console.log(props.type)
const data = ref<any>({})
watchEffect(() => {
  printReceiptEnum[props.type].fn({ id: props.id }).then((res) => {
    res.data.details.forEach((i) => {
      const numArr = i.smallAmount.toFixed(2).split('.')
      const numStr = String(numArr[0]) + String(numArr[1])
      const resStr = numStr.padStart(9)
      i.amountList = resStr
    })
    data.value = res.data
  })
})
</script>

<template>
  <div v-if="type" id="printReceipt" class="receipt-printing-table">
    <template v-for="(item, index) in 2" :key="index">
      <div class="receipt">
        <div class="receipt-printing-title">
          {{ printReceiptEnum[type]?.title }}
        </div>
        <div
          class="jy-justify-between jy-align-center"
          style="margin-bottom: 4px"
        >
          <div>
            <template v-if="type !== 'debt'">
              <div>单据编号:{{ data.voucherCode }}</div>
              <div>单据日期:{{ data.makerDate }}</div>
            </template>
          </div>
          <div>交易编号:{{ data.dealCode }}</div>
        </div>

        <table border cellpadding="0" cellspacing="0" style="width: 100%">
          <tr>
            <td
              rowspan="2"
              colspan="2"
              class="text-left font-weight"
              style="width: 15%"
            >
              {{ printReceiptEnum[type].projectName }}
            </td>
            <td colspan="9" class="font-weight">金额</td>
            <td rowspan="2" class="font-weight" style="width: 14%">备注</td>
          </tr>
          <tr class="font-weight-td">
            <td style="width: 5%">百</td>
            <td style="width: 5%">十</td>
            <td style="width: 5%">万</td>
            <td style="width: 5%">千</td>
            <td style="width: 5%">百</td>
            <td style="width: 5%">十</td>
            <td style="width: 5%">元</td>
            <td style="width: 5%">角</td>
            <td style="width: 5%">分</td>
          </tr>
          <tr v-for="(item, index) in data.details" :key="index">
            <td style="width: 15%" colspan="2" class="text-left">
              {{ item.itemName }}
            </td>
            <td
              v-for="(money, moneyIndex) in item.amountList"
              :key="moneyIndex"
              style="width: 5%"
            >
              {{ money }}
            </td>
            <td
              v-if="index == 0"
              :rowspan="data.details.length + 2"
              style="width: 14%"
            >
              {{ data.remark }}
            </td>
          </tr>
          <tr>
            <td style="width: 27%" class="text-left" colspan="2">
              金额合计(小写)
            </td>
            <td colspan="9" style="width: 45%">¥{{ data.totalSmallAmount }}</td>
          </tr>
          <tr>
            <td style="width: 27%" class="text-left" colspan="2">
              金额合计(大写)
            </td>
            <td colspan="9" style="width: 45%">
              {{ data.totalLargeAmount }}
            </td>
          </tr>
        </table>
        <div
          class="jy-align-center jy-justify-between"
          style="margin-top: 10px"
        >
          <div v-if="type !== 'debt'" style="margin-right: 30px">
            {{ `制单人：${data.makerUserName}` }}
          </div>
          <div style="margin-right: 40px">
            {{ type === 'debt' ? '欠' : '收' }}款人：{{ data.name }}
          </div>
          <div>居间方：{{ data.intermediation }}</div>
        </div>
      </div>
      <el-divider
        v-if="index === 0"
        border-style="dashed"
        style="border-color: #000"
      />
    </template>
  </div>
</template>

<style lang="scss" scoped>
table {
  td {
    border: 1px solid;
    text-align: center;
  }
}
</style>
