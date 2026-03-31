<!--
 * @Description: 封盘费用返还
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 18:56:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 21:41:04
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
    if ([2].includes(index)) {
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
  init('return', props.listId)
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="1160px"
      title="封盘费用返还"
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
        <el-table-column prop="returnCode" label="单据编号" min-width="100" />
        <el-table-column prop="returnDate" label="单据时间" min-width="140" />
        <el-table-column
          prop="returnAmount"
          label="返还金额(元)"
          min-width="120"
        />
        <el-table-column
          prop="returnTypeName"
          label="单据类型"
          min-width="100"
        />
        <el-table-column
          prop="settleStateName"
          label="发放状态"
          min-width="100"
        />
        <el-table-column prop="remark" label="备注" min-width="120" />
      </el-table>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0;
}
</style>
