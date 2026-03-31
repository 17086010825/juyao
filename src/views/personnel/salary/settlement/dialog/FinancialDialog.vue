<!--
 * @Description: 金融类工资明细
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 18:30:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 21:11:05
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useDetailDialog from '@/views/personnel/salary/settlement/hook/useDetailDialog'

const { closeDetailDialog, init, detailState } = useDetailDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  listId: {
    type: String,
    required: true,
  },
})

const getSummaries = (param) => {
  const { columns, data } = param
  const sums: string[] = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }

    const values = data.map((item) => Number(item[column.property]))
    if ([6, 7, 8].includes(index)) {
      sums[index] = `${values.reduce((prev, curr) => {
        const value = Number(curr)
        if (!Number.isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)}`
    } else {
      sums[index] = '-'
    }
  })

  return sums
}

onMounted(() => {
  init('financial', props.listId)
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="1160px"
      title="金融类工资明细"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDetailDialog(emits)
        }
      "
    >
      <el-table
        :data="detailState.intermediateList"
        border
        show-summary
        :summary-method="getSummaries"
        style="width: 100%"
      >
        <el-table-column prop="code" label="交易编号" min-width="100" />
        <el-table-column
          prop="businessVoucherCode"
          label="业务项目单编号"
          min-width="130"
        />
        <el-table-column
          prop="businessMakerDate"
          label="创建时间"
          min-width="160"
        />
        <el-table-column
          prop="periodPPerformance"
          label="周期总业绩(元)"
          min-width="120"
        />
        <el-table-column
          prop="performance"
          label="本单业绩(元)"
          min-width="110"
        />
        <el-table-column prop="ratio" sortable label="提点" min-width="100" />
        <el-table-column prop="wage" label="工资(元)" min-width="100" />
        <el-table-column
          prop="interrevolutionSum"
          label="互转金额(元)"
          min-width="110"
        />
        <el-table-column
          prop="practicalWage"
          label="应发小计(元)"
          min-width="120"
        />
      </el-table>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0;
}
</style>
