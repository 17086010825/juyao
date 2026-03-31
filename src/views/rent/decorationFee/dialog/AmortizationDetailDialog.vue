<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 10:30:53
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-30 10:42:53
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\dialog\AmortizationDetailDialog.vue
 * @Description: 费用摊销-详情-明细
-->
<script lang="ts" setup>
import { getAmortizationDetail } from '@/api/shopRent'
const props = defineProps({
  amortizeId: {
    type: Number,
    required: true,
  },
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  loading: false,
  maxHeight: null,
  tableData: [],
})
const onCancel = () => {
  emit('onCancel')
}
// 获取数据
const getList = async () => {
  state.loading = true
  const res = await getAmortizationDetail({ id: props.amortizeId })
  const data = res.data || []
  state.tableData = data.map((v, i) => {
    return {
      id: `${i}_${v.amortizationDate}`,
      amortizationDate: v.amortizationDate,
      storeName: '-',
      amountOfMoneyDays: '-',
      amortizationDays: '-',
      proportionOfExpensesBorne: '-',
      exchangeFeeAmountDays: '-',
      isEstimate: v.isEstimate,
      children: (v.dataDetailVOList || []).map((child) => ({ ...child, id: child.depId, isEstimate: '-' })),
    }
  })
  state.loading = false
}

getList()
</script>
<template>
  <el-dialog v-model="state.visible" title="摊销明细" :before-close="onCancel" width="1000px">
    <TableBox :show-add="false" :has-footer="false">
      <div id="table-id" ref="tableRef" v-loading="state.loading">
        <el-table
          class="hz-house-table"
          :data="state.tableData"
          max-height="500"
          row-key="id"
          default-expand-all
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        >
          <el-table-column prop="amortizationDate" label="摊销日期" min-width="140" />
          <el-table-column prop="storeName" label="门店名称" min-width="140" />
          <el-table-column prop="amountOfMoneyDays" label="摊销装修金额(元/天)" min-width="150" />
          <el-table-column prop="amortizationDays" label="摊销天数" min-width="100" />
          <el-table-column prop="proportionOfExpensesBorne" label="费用承担比例" min-width="110" />
          <el-table-column prop="exchangeFeeAmountDays" label="摊销兑费金额(元/天)" min-width="150" />
          <el-table-column prop="isEstimate" label="数据状态" min-width="100">
            <template #default="{ row }">
              <span v-if="row.isEstimate === 0" style="color: #1ed972">正常</span>
              <span v-else-if="row.isEstimate === 1" style="color: #ff3867">预估</span>
              <span v-else>-</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </TableBox>
  </el-dialog>
</template>
