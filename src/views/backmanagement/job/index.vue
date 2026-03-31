<!--
 * @Description: 职务管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 08:01:58
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 13:21:48
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { useJobStore } from '@/views/backmanagement/job/store/jobStore'
import JobDialog from '@/views/backmanagement/job/dialog/JobDialog.vue'
import MemberDialog from '@/views/backmanagement/job/dialog/MemberDialog.vue'
import { PERM } from '@/directives/permission/Perm'

const {
  jobState,
  jobDialogState,
  memberDialogState,
  columnList,
  initColumns,
  setMaxHeight,
  getList,
  openJobDialog,
  openMemberDialog,
  openDeleteConfirm,
  handleCurrentChange,
  handleSizeChange,
  requestColumnsChange,
} = useJobStore()

onMounted(() => {
  initColumns()
  getList()
})
</script>

<template>
  <div v-loading="loading">
    <TableBox
      :total="jobState.total"
      :size="jobState.listSearch.size"
      :current="jobState.listSearch.current"
      :columns="columnList"
      show-toolbar
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #toolbarRight>
        <el-button
          v-auth="['adminDepartment:save']"
          type="success"
          @click="openJobDialog({ type: 'add' })"
        >
          新增职务
        </el-button>
      </template>
      <el-table
        border
        row-key="id"
        lazy
        :data="jobState.tableData"
        :max-height="jobState.maxHeight"
      >
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <template
            v-if="item.fieldName === 'jobFlagBond'"
            #default="{ row }"
            >{{ row.jobFlagBond === 1 ? '是' : '否' }}</template
          >
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="140"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openJobDialog({ id: row.id, type: 'edit' })"
              >编辑
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.choice_user]"
              link
              type="primary"
              @click="openMemberDialog(row.id, row.jobName)"
              >选择成员
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.delete]"
              link
              type="primary"
              @click="openDeleteConfirm(row)"
              >删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 新增&&编辑 职务 -->
    <JobDialog
      v-if="jobDialogState.visible"
      :id="jobDialogState.id"
      :type="jobDialogState.type"
    />

    <!-- 选择成员 -->
    <MemberDialog v-if="memberDialogState.visible" :id="memberDialogState.id" />
  </div>
</template>

<style lang="scss" scoped></style>
