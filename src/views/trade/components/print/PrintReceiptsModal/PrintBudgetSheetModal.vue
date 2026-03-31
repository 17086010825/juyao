<!--
 * @Author: bowen
 * @Date: 2023-02-09 18:31:35
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 15:52:23
 * @Description: 打印预算单
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/print'
const props = defineProps({
  visible: Boolean,
  type: String,
  id: String,
})
const emits = defineEmits(['close'])

const BudgetSheetModal = {
  id: 'BudgetSheetModal',
}
const data = ref<any>({})
watch(
  () => props.visible,
  (visible) => {
    if (!visible) return
    api.budgetPrint({ id: props.id }).then((res) => {
      // res.data.details.forEach((i) => {
      //   const numArr = i.smallAmount.toFixed(2).split('.')
      //   const numStr = String(numArr[0]) + String(numArr[1])
      //   const resStr = numStr.padStart(9)
      //   i.amountList = resStr
      // })
      data.value = res.data
    })
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="收据打印"
    width="1000px"
    align-center
    @close="emits('close')"
  >
    <div id="BudgetSheetModal" class="receipt-printing-table">
      <div class="receipt">
        <div class="receipt-printing-title">购房费用预算报表</div>
      </div>
      <div class="content">
        <!-- <div class="h1_title">一、定金信息</div>
        <div class="line">定金金额：___________元</div> -->
        <!-- <div class="h1_title">二、费用明细</div> -->
        <div class="line">
          1.中介费小计：<span
            style="
              border-bottom: 1px solid var(--el-text-color-regular);
              padding: 0 24px;
            "
            >{{ data.intermediaryAmount }}</span
          >元(成交金额*2%)
        </div>
        <div class="line">
          2.金融费小计：<span
            style="
              border-bottom: 1px solid var(--el-text-color-regular);
              padding: 0 24px;
            "
            >{{ data.financeAmount }}</span
          >元
        </div>
        <div
          v-for="item in data.details"
          :key="item.itemName"
          class="line"
          style="margin-left: 126px"
        >
          {{ item.itemName }}：<span
            style="
              border-bottom: 1px solid var(--el-text-color-regular;
              padding: 0 24px;
            "
            >{{ item.amount }}</span
          >元
        </div>
        <div class="line">
          以上费用总计：<span
            style="
              border-bottom: 1px solid var(--el-text-color-regular;
              padding: 0 24px;
            "
            >{{ data.totalAmount }}元</span
          >
        </div>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button v-print="BudgetSheetModal" type="primary">打 印</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.h1_title {
  font-weight: 600;
  margin: 24px 0;
  font-size: 18px;
}
.content {
  padding-left: 100px;
  .line {
    margin-bottom: 12px;
    margin-left: 34px;
  }
}
</style>
