<!--
 * @Description: 操作日志
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-24 08:56:07
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-15 10:13:50
-->
<script setup lang="ts">
import type * as CustomerType from '@/views/customer/source/management/types'
import useDemandOperatorLog from '@/views/customer/source/management/hook/useDemandOperatorLog'

const { logState, getList, setMaxHeight, handleCurrentChange, handleSizeChange, closeOperatorLogDialog } =
  useDemandOperatorLog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
})

const init = () => {
  logState.search.businessId = props.guestId
  getList()
}

init()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      title="操作日志"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeOperatorLogDialog(emits)
        }
      "
    >
      <TableBox
        :total="logState.total"
        :current="logState.search.current"
        :size="logState.search.size"
        :show-setting="false"
        show-toolbar
        content-padding="0"
        @ready="setMaxHeight"
        @currentChange="handleCurrentChange"
        @sizeChange="handleSizeChange"
      >
        <el-table ref="tableRef" border row-key="id" :data="logState.tableData" :max-height="logState.maxHeight">
          <el-table-column prop="operationType" label="类型" min-width="100" />
          <el-table-column prop="businessModule" label="模块" min-width="100" />
          <el-table-column prop="content" label="修改内容" min-width="160" show-overflow-tooltip>
            <template #default="{ row }">
              <div v-html="row.content" />
            </template>
          </el-table-column>
          <el-table-column prop="operationTime" label="操作时间" min-width="140" />
          <el-table-column prop="operationUser" label="操作人" min-width="100" />
          <el-table-column prop="operationDept" label="操作部门" min-width="120" />
        </el-table>
      </TableBox>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0;
}
</style>
