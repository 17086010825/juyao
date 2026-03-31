<!--
 * @Description: 数据权限
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 14:34:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 14:23:39
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { usePermStore } from '@/views/backmanagement/perm/store/permStore'
import PermDialog from '@/views/backmanagement/perm/dialog/PermDialog.vue'
import AssignPermDialog from '@/views/backmanagement/perm/dialog/AssignPermDialog.vue'
import ChooseMemberDialog from '@/views/backmanagement/perm/dialog/ChooseMemberDialog.vue'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  permState,
  permDialogState,
  chooseMemberState,
  setMaxHeight,
  openPermDialog,
  columnList,
  initColumns,
  getList,
  handleCurrentChange,
  handleSizeChange,
  handleDelete,
  handleChooseMember,
  requestColumnsChange,
} = usePermStore()

const handleSubmitAssignPerm = () => {
  closeDialog('AssignPermDialog')
  getList()
}

const init = async () => {
  await initColumns()
  await getList()
}

init()
</script>

<template>
  <div v-loading="loading" class="perm-container">
    <TableBox
      :total="permState.total"
      :current="permState.listSearch.current"
      :size="permState.listSearch.size"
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
          v-auth="['data:perm:save']"
          type="success"
          @click="openPermDialog({ type: 'add' })"
          >新增权限</el-button
        >
      </template>
      <el-table
        border
        row-key="id"
        lazy
        :data="permState.tableData"
        :max-height="permState.maxHeight"
      >
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        />
        <el-table-column
          label="操作"
          min-width="200"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.assign_perm]"
              link
              type="primary"
              @click="openDialog('AssignPermDialog', { ...row, type: 'pc' })"
              >分配PC权限
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.assign_perm]"
              link
              type="danger"
              @click="openDialog('AssignPermDialog', { ...row, type: 'app' })"
              >分配App权限
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openPermDialog({ id: row.id, type: 'edit' })"
              >编辑
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.choice_user]"
              link
              type="primary"
              @click="handleChooseMember(row)"
              >选择成员
            </el-button>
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
    </TableBox>

    <!-- 新增&&编辑 数据权限 -->
    <PermDialog
      v-if="permDialogState.visible"
      :id="permDialogState.id"
      :type="permDialogState.type"
    />

    <!-- 分配权限 -->
    <AssignPermDialog
      v-if="dialog[`AssignPermDialog`]"
      :list-id="dialog.row.id"
      :type="dialog.row.type"
      @close="closeDialog('AssignPermDialog')"
      @submit="handleSubmitAssignPerm"
    />

    <!-- 选择成员 -->
    <ChooseMemberDialog
      v-if="chooseMemberState.visible"
      :id="chooseMemberState.id"
      :title="chooseMemberState.permName"
    />
  </div>
</template>

<style lang="scss" scoped></style>
