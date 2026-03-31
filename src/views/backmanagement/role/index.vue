<!--
 * @Description:角色管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-22 10:56:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 14:19:30
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { useRoleStore } from '@/views/backmanagement/role/store/roleStore'
import RoleDialog from '@/views/backmanagement/role/dialog/RoleDialog.vue'
import AssignMenuDialog from '@/views/backmanagement/role/dialog/AssignMenuDialog.vue'
import ChooseMemberDialog from '@/views/backmanagement/role/dialog/ChooseMemberDialog.vue'

import { PERM } from '@/directives/permission/Perm'

const {
  roleState,
  roleDialogState,
  assignMenuState,
  chooseMemberState,
  columnList,
  initColumns,
  setMaxHeight,
  getList,
  openRoleDialog,
  openAssignMenuDialog,
  openChooseMemberDialog,
  handleDelete,
  handleCurrentChange,
  handleSizeChange,
  requestColumnsChange,
} = useRoleStore()

initColumns()
getList()
</script>

<template>
  <div v-loading="loading">
    <TableBox
      :total="roleState.total"
      :current="roleState.listSearch.current"
      :size="roleState.listSearch.size"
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
          v-auth="['role:save']"
          type="success"
          @click="openRoleDialog({ type: 'add' })"
          >新增角色</el-button
        >
      </template>
      <el-table
        border
        row-key="id"
        lazy
        :data="roleState.tableData"
        :max-height="roleState.maxHeight"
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
              v-auth="[row.butPcPerm, PERM.assign_menu_pc]"
              link
              type="primary"
              @click="openAssignMenuDialog({ type: 'pc', row: row })"
            >
              分配PC端菜单
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.assign_menu_app]"
              link
              type="danger"
              @click="openAssignMenuDialog({ type: 'app', row: row })"
            >
              分配App端菜单
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openRoleDialog({ id: row.id, type: 'edit' })"
            >
              编辑角色
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.choice_user]"
              link
              type="primary"
              @click="openChooseMemberDialog(row.id, row.roleName)"
            >
              选择成员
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

    <!-- 新增&&编辑 角色 -->
    <RoleDialog
      v-if="roleDialogState.visible"
      :id="roleDialogState.id"
      :type="roleDialogState.type"
    />

    <!-- 分配菜单 -->
    <AssignMenuDialog
      v-if="assignMenuState.visible"
      :id="assignMenuState.id"
      :type="assignMenuState.type"
    />

    <!-- 选择成员 -->
    <ChooseMemberDialog
      v-if="chooseMemberState.visible"
      :id="chooseMemberState.id"
    />
  </div>
</template>

<style lang="scss" scoped></style>
