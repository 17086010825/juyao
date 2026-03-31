<!--
 * @Description: APP-菜单管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-27 09:50:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-24 16:30:14
-->
<script setup lang="ts">
import TableBox from '@/components/TableBox/index.vue'
import MenuDialog from '@/views/backmanagement/menu/app/dialog/MenuDialog.vue'
import { useMenuStore } from '@/views/backmanagement/menu/app/store/menuStore'
import { isLoading as loading } from '@/utils/http'
const { menuState, menuDialogState, setMaxHeight, getTree, openMenuDialog, handleDelete } = useMenuStore()

getTree()
</script>

<template>
  <div v-loading="loading">
    <TableBox :pagination="false" :show-setting="false" show-toolbar @ready="setMaxHeight">
      <template #toolbarRight>
        <el-button type="success" @click="openMenuDialog({ type: 'add' })">新增菜单</el-button>
      </template>
      <el-table border row-key="id" :data="menuState.tableData" :max-height="menuState.maxHeight">
        <el-table-column prop="title" label="菜单名称" min-width="140" />
        <el-table-column prop="menuTypeName" label="类型" min-width="80" />
        <el-table-column prop="permissionCode" label="菜单编码" min-width="80" />
        <el-table-column prop="icon" label="图标" min-width="100" />
        <el-table-column prop="perm" label="权限标识" min-width="80" />
        <el-table-column prop="flagHandle" label="按钮权限" min-width="100" />
        <el-table-column prop="flagDataPerm" label="具备数据权限" min-width="110">
          <template #default="{ row }">{{
            row.menuType === 1 ? '-' : row.flagDataPerm === 1 ? '具备' : '不具备'
          }}</template>
        </el-table-column>
        <el-table-column label="操作" min-width="140" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="success" circle @click="openMenuDialog({ id: row.id, type: 'add-child' })"
              ><IconifyIconOffline icon="plus" />
            </el-button>
            <el-button type="primary" circle @click="openMenuDialog({ id: row.id, type: 'edit' })"
              ><IconifyIconOffline icon="edit"
            /></el-button>
            <el-button type="danger" circle @click="handleDelete(row.id, row.version)"
              ><IconifyIconOffline icon="minus"
            /></el-button>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 新增&&修改 -->
    <MenuDialog v-if="menuDialogState.visible" :id="menuDialogState.id" :type="menuDialogState.type" />
  </div>
</template>

<style lang="scss" scoped></style>
