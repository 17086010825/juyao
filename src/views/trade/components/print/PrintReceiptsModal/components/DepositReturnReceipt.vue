<!--
 * @Author: bowen
 * @Date: 2023-02-07 19:53:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 14:51:13
 * @Description: 合众房产定金保管返还单
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/print'
const props = defineProps({
  id: String,
})
const data = ref<any>({})
onMounted(() => {
  api.depositReturn({ id: props.id }).then((res) => {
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
  <div id="printReceipt" class="receipt-printing-table">
    <template v-for="(item, index) in 2" :key="index">
      <div class="receipt">
        <div class="receipt-printing-title">合众房产定金保管返还单</div>
        <div class="jy-justify-between jy-align-center">
          <div>
            <div>单据编号:{{ data.voucherCode }}</div>
            <div>单据日期:{{ data.makerDate }}</div>
          </div>
          <div>交易编号:{{ data.dealCode }}</div>
        </div>

        <table border cellpadding="0" cellspacing="0" style="width: 100%">
          <tr>
            <td rowspan="2" class="text-left font-weight" style="width: 9%">
              返还项目
            </td>
            <td rowspan="2" class="text-left font-weight" style="width: 18%">
              定金保管单号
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
            <td style="width: 9%" class="text-left">{{ item.itemName }}</td>
            <td style="width: 18%" class="text-left">
              {{ item.voucherCode }}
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
          <div style="margin-right: 30px">制单人：{{ data.makerUserName }}</div>
          <div style="margin-right: 40px">收款人：{{ data.name }}</div>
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
