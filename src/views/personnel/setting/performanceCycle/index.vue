<!--
 * @Description: 业绩周期
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-26 18:19:11
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 13:08:02
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import usePerformanceCycle from '@/views/personnel/setting/performanceCycle/hook/usePerformanceCycle'
import CycleRuleDialog from '@/views/personnel/setting/performanceCycle/dialog/CycleRuleDialog.vue'
import CreateWeekBatchDialog from '@/views/personnel/setting/performanceCycle/dialog/CreateWeekBatchDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  getList,
  cycleState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleDelete,
} = usePerformanceCycle()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="cycleState.total"
    :current="cycleState.search.current"
    :size="cycleState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox :has-more="false" @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="批次号">
            <el-input
              v-model="cycleState.search.batchNumber"
              placeholder="批次号模糊搜索"
            />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <template #toolbarRight>
      <el-button
        v-auth="['brokerWageAchievementPeriod:save']"
        type="primary"
        plain
        round
        size="small"
        @click="openDialog('CreateWeekBatchDialog', { type: 'add' })"
        >创建周期批次</el-button
      >
      <el-button
        v-auth="['brokerWageAchievementPeriod:rule:save']"
        type="primary"
        plain
        round
        size="small"
        @click="openDialog('CycleRuleDialog')"
        >设置周期规则
      </el-button>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="cycleState.tableData"
      :max-height="cycleState.maxHeight"
    >
      <el-table-column label="批次号" prop="batchNumber" min-width="100" />
      <el-table-column label="起始日期" prop="startDate" min-width="100" />
      <el-table-column label="截止日期" prop="endDate" min-width="100" />
      <el-table-column label="生成时间" prop="makeTime" min-width="100" />
      <el-table-column label="状态" min-width="100">
        <template #default="{ row }">
          <CheckDotStatus
            :status="row.periodState"
            :options="{ 1: 'destroy', 2: 'warning', 3: 'fail', 5: 'complete' }"
            >{{ row.periodStateName }}</CheckDotStatus
          >
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        min-width="100"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.edit]"
            link
            type="primary"
            @click="
              openDialog('CreateWeekBatchDialog', { ...row, type: 'edit' })
            "
            >修改截止日期</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.delete]"
            link
            type="primary"
            @click="handleDelete(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 创建周期批次 -->
    <CreateWeekBatchDialog
      v-if="dialog[`CreateWeekBatchDialog`]"
      :list-id="dialog.row.id"
      :version="dialog.row.version"
      :batch-number="dialog.row.batchNumber"
      :start-date="dialog.row.startDate"
      :end-date="dialog.row.endDate"
      :type="dialog.row.type"
      @close="closeDialog('CreateWeekBatchDialog')"
      @submit="closeDialog('CreateWeekBatchDialog'), getList()"
    />

    <!-- 周期规则设置 -->
    <CycleRuleDialog
      v-if="dialog[`CycleRuleDialog`]"
      @close="closeDialog('CycleRuleDialog')"
      @submit="closeDialog('CycleRuleDialog'), getList()"
    />
  </TableBox>
</template>

<style scoped></style>
