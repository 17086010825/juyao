<!-- 选择客源 -->
<template>
  <el-dialog
    width="900px"
    title="选择客源"
    :model-value="true"
    :before-close="onClose"
  >
    <TableBox
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem>
              <el-input
                v-model="listQuery.passengerName"
                placeholder="客源姓名或编号"
              />
            </QueryItem>
            <QueryItem>
              <el-input v-model="listQuery.phone" placeholder="客服电话" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="listTodo" @row-click="onComplete">
          <el-table-column label="客源姓名" prop="AAAA" />
          <el-table-column label="客源编号" prop="AAAA" />
          <el-table-column label="联系电话" prop="AAAA" />
          <el-table-column label="需求详情" prop="AAAA" />
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { useList } from '@/hook/useTable/useList'

const emits = defineEmits(['close', 'complete'])
const listQuery = reactive({
  passengerName: '',
  phone: '',
})
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(() => Promise.resolve({}), listQuery)
function onClose() {
  emits('close')
}
function onComplete(row) {
  emits('complete', row)
}

// todo
const listTodo = [
  {
    id: 1,
    AAAA: '测试数据',
    passengerNum: 'FYAAAA',
    passengerName: '张三',
    passengerNeeds: '就买你的房子',
  },
  {
    id: 2,
    AAAA: '测试数据',
    passengerNum: 'FYAAAA',
    passengerName: '李四',
    passengerNeeds: '就买你的房子',
  },
  {
    id: 3,
    AAAA: '测试数据',
    passengerNum: 'FYAAAA',
    passengerName: '王五',
    passengerNeeds: '就买你的房子',
  },
]
</script>

<style lang="scss" scoped>
:deep(.show-operation-box) {
  width: 25% !important;
  > div {
    padding: 0 !important;
    display: flex;
    justify-content: flex-end;
  }
}
:deep(.query-item) {
  padding-left: 24px;
  &:nth-of-type(4n + 1) {
    padding-left: 0;
  }
}
</style>
