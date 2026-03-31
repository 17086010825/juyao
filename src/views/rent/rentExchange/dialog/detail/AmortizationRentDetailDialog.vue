<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 15:14:21
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-29 11:12:59
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\dialog\detail\AmortizationRentDetailDialog.vue
 * @Description: 房租摊销-详情-明细
-->
<script lang="ts" setup>
import { storeDocuments } from '@/api/shopRent'
const props = defineProps({
  amortizeId: String,
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  loading: false,
  tableData: [],
})

// 初始化
const getList = async () => {
  const res = await storeDocuments(props.amortizeId)
  state.tableData = res.data
}
const onCancel = () => {
  emit('onCancel')
}

getList()
</script>
<template>
  <el-dialog v-model="state.visible" title="摊销明细" :before-close="onCancel" width="1000px">
    <el-table
      :data="state.tableData"
      height="400px"
      row-key="id"
      default-expand-all
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
    >
      <el-table-column prop="amortizationDate" label="摊销日期" min-width="140" />
      <el-table-column prop="storeName" label="门店名称" min-width="140" />
      <el-table-column prop="leaseAmountDays" label="摊销租赁金额(元/天)" min-width="150" />
      <el-table-column prop="amortizationDays" label="摊销天数" min-width="120" />
      <el-table-column prop="proportionOfExpensesBorne" label="费用承担比例" min-width="110" />
      <el-table-column prop="isEstimate" label="数据状态" min-width="100">
        <template #default="{ row }">
          <span v-if="row.isEstimate === 0" style="color: #1ed972">正常</span>
          <span v-else-if="row.isEstimate === 1" style="color: #ff3867">预估</span>
          <span v-else>-</span>
        </template>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>
