<!--
 * @Description:变动日志
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-25 15:10:28
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 16:27:51
-->
<script setup lang="ts">
import { useArchivesStore } from '@/views/personnel/management/archives/store/archivesStore'
import { isLoading as loading } from '@/utils/http'

const { closeLogDialog, requestArchivesLog } = useArchivesStore()
const emits = defineEmits(['close'])
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const tableData = ref([])
const total = ref(0)
const logState = reactive({
  list: [],
  current: 1,
  size: 10,
})

function handleCurrentChange(current: number) {
  logState.current = current
  getList()
}

function handleSizeChange(size: number) {
  logState.size = size
  getList()
}

const getList = async () => {
  const res = await requestArchivesLog({
    userId: props.id,
    checkStatus: 3,
    current: logState.current,
    size: logState.size,
  })

  tableData.value = res.data || []
  total.value = res.total
}

const init = () => {
  getList()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="1200px"
      title="变动记录"
      :close-on-click-modal="false"
      :close-on-press-escape="true"
      :before-close="
        () => {
          closeLogDialog(emits)
        }
      "
    >
      <TableBox
        :toolbar="false"
        :show-setting="false"
        :show-tab-bar="false"
        :show-add="false"
        :total="total"
        :size="logState.size"
        :current="logState.current"
        @currentChange="handleCurrentChange"
        @sizeChange="handleSizeChange"
      >
        <el-table border row-key="id" :data="tableData" :max-height="500">
          <el-table-column prop="changeDate" label="变动日期" min-width="140" />
          <el-table-column prop="checkStatusName" label="审批状态" min-width="100" />
          <el-table-column prop="changeTypeName" label="变动类型" min-width="100" />
          <el-table-column
            v-slot="{ row }"
            prop="changeFrontStr"
            label="变动前"
            min-width="120"
            show-overflow-tooltip
            >{{ row.changeFrontStr || '-' }}</el-table-column
          >
          <el-table-column
            v-slot="{ row }"
            prop="changeAfterStr"
            label="变动后"
            min-width="120"
            show-overflow-tooltip
            >{{ row.changeAfterStr || '-' }}</el-table-column
          >
          <el-table-column
            v-slot="{ row }"
            prop="changeReason"
            label="变动原因"
            min-width="120"
            show-overflow-tooltip
            >{{ row.changeReason || '-' }}</el-table-column
          >
          <el-table-column v-slot="{ row }" prop="entryTypeName" label="招聘渠道" min-width="100">{{
            row.entryTypeName || '-'
          }}</el-table-column>
          <el-table-column v-slot="{ row }" prop="introducerName" label="介绍人" min-width="100">{{
            row.introducerName || '-'
          }}</el-table-column>
        </el-table>
      </TableBox>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0px;
  padding-bottom: 10px;
}
</style>
