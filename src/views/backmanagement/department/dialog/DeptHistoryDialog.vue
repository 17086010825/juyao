<!--
 * @Description: 门店历史记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-12 11:25:47
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-12 13:46:29
-->
<script setup lang="ts">
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'

const { requestDeptHistory, closeHistoryDialog } = useDepartmentStore()

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})
const list = ref([])
const getList = async () => {
  list.value = await requestDeptHistory(props.id)
}
getList()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="400px"
      title="开店历史"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeHistoryDialog"
    >
      <el-table ref="tableRef" border row-key="id" :data="list">
        <el-table-column label="类型" prop="optTypeName" min-width="100" />
        <el-table-column label="发生日期" prop="deptStartTime" min-width="100" />
        <el-table-column label="间隔天数" prop="days" min-width="100" />
      </el-table>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-bottom: 20px;
  padding-top: 0;
}
</style>
