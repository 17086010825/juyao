<!--
 * @Description: 查看详情
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 15:26:25
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-13 20:43:32
-->
<script setup lang="ts">
import useDialog from '@/views/dataStatistics/infoStatistics/transactionOrder/hooks/useDialog'
const {
  state,
  tabList,
  page,
  onReset,
  onSearch,
  sizeChange,
  handleCurrentChange,
} = useDialog()

const props = defineProps({
  title: String,
})
const emit = defineEmits(['onCancel'])

const onCancel = () => {
  emit('onCancel')
}
</script>

<template>
  <el-dialog
    v-model="state.visible"
    :title="title"
    width="1000"
    :before-close="onCancel"
  >
    <span class="tip"> 成交单数统计 </span>
    <TableBox
      :show-setting="false"
      :total="state.total"
      :current="page.current"
      :size="page.size"
      @sizeChange="sizeChange"
      @currentChange="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="">
              <el-input
                v-model="state.listQuery.name"
                placeholder="请输入姓名(支持模糊搜索)"
              />
            </QueryItem>
            <QueryItem label="">
              <el-input
                v-model="state.listQuery.dept"
                placeholder="请输入部门名称(支持模糊搜索)"
              />
            </QueryItem>
            <QueryItem label="">
              <el-input
                v-model="state.listQuery.code"
                placeholder="请输入交易编号"
              />
            </QueryItem>
            <QueryItem label="">
              <el-input
                v-model="state.listQuery.code"
                placeholder="请输入业务项目单"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <el-table :data="state.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column label="序号" type="index" min-width="60" />
          <el-table-column prop="date" label="交易编号" min-width="100" />
          <el-table-column prop="name" label="业务项目单" min-width="100" />
          <el-table-column prop="address" label="姓名" min-width="100" />
          <el-table-column prop="address" label="所属部门" min-width="100" />
          <el-table-column prop="address" label="业绩(元)" min-width="100" />
          <el-table-column
            prop="address"
            label="分成设置时间"
            min-width="160"
          />
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>

<style lang="scss" scoped>
.tip {
  color: rgba(154, 154, 154, 1);
  margin-left: 10px;
  position: absolute;
  top: 46px;
}
:deep(.el-tabs__nav) {
  float: none;
  text-align: center;
}
:deep(.el-tabs__nav-wrap::after) {
  height: 0;
}
</style>
