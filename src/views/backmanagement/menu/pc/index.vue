<!--
 * @Description: 菜单管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-13 10:56:45
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:29:01
-->
<script setup lang="ts">
import { ElButton, TableV2FixedDir } from 'element-plus'
import TableBox from '@/components/TableBox/index.vue'
import MenuDialog from '@/views/backmanagement/menu/pc/dialog/MenuDialog.vue'
import { useMenuStore } from '@/views/backmanagement/menu/pc/store/menuStore'
import { isLoading as loading } from '@/utils/http'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'

const {
  menuState,
  menuDialogState,
  setMaxHeight,
  getData,
  openMenuDialog,
  handleDelete,
} = useMenuStore()

const columns = [
  {
    key: 'title',
    dataKey: 'title',
    title: '菜单名称',
    width: 150,
    fixed: TableV2FixedDir.LEFT,
  },
  {
    key: 'menuTypeName',
    dataKey: 'menuTypeName',
    title: '类型',
    width: 100,
    fixed: TableV2FixedDir.LEFT,
  },
  {
    key: 'name',
    dataKey: 'name',
    title: '路由名称',
    width: 220,
  },
  {
    key: 'path',
    dataKey: 'path',
    title: '路由地址',
    width: 200,
  },
  {
    key: 'component',
    dataKey: 'component',
    title: '组件路径',
    width: 250,
  },
  {
    key: 'redirect',
    dataKey: 'redirect',
    title: '菜单默认跳转',
    width: 250,
  },
  {
    key: 'icon',
    dataKey: 'icon',
    title: '图标',
    width: 100,
  },
  {
    key: 'ord',
    dataKey: 'ord',
    title: '排序',
    width: 80,
  },
  {
    key: 'perm',
    dataKey: 'perm',
    title: '权限标识',
    width: 150,
  },
  {
    key: 'flagHandle',
    dataKey: 'flagHandle',
    title: '按钮权限',
    width: 150,
  },
  {
    key: 'flagDataPerm',
    dataKey: 'flagDataPerm',
    title: '具备数据权限',
    width: 120,
    cellRenderer: ({ cellData: flagDataPerm }) =>
      h('div', flagDataPerm === 1 ? '具备' : '不具备'),
  },
  {
    key: 'operate',
    dataKey: 'operate',
    title: '操作',
    width: 150,
    fixed: TableV2FixedDir.RIGHT,
    cellRenderer: (row) =>
      h('div', { class: 'aaa' }, [
        h(ElButton, {
          type: 'success',
          circle: true,
          onClick: () =>
            openMenuDialog({ id: row?.rowData?.id, type: 'add-child' }),
          icon: useRenderIcon('plus'),
        }),
        h(ElButton, {
          type: 'primary',
          circle: true,
          onClick: () => openMenuDialog({ id: row?.rowData?.id, type: 'edit' }),
          icon: useRenderIcon('edit'),
        }),
        h(ElButton, {
          type: 'danger',
          circle: true,
          onClick: () => handleDelete(row?.rowData?.id, row?.rowData?.version),
          icon: useRenderIcon('minus'),
        }),
      ]),
  },
]

const expandColumnKey = 'title'
onMounted(() => {
  getData()
})
</script>
<template>
  <div v-loading="loading">
    <TableBox
      :pagination="false"
      :show-setting="false"
      show-toolbar
      @ready="setMaxHeight"
    >
      <template #toolbarRight>
        <el-button type="success" @click="openMenuDialog({ type: 'add' })"
          >新增菜单</el-button
        >
      </template>
      <div class="el-table-v2-box">
        <el-auto-resizer>
          <template #default="{ height, width }">
            <el-table-v2
              :columns="columns"
              :data="menuState.tableData"
              :width="width"
              :height="height"
              fixed
              :expand-column-key="expandColumnKey"
            />
          </template>
        </el-auto-resizer>
      </div>
    </TableBox>

    <!-- 新增&&修改 -->
    <MenuDialog
      v-if="menuDialogState.visible"
      :id="menuDialogState.id"
      :type="menuDialogState.type"
    />
  </div>
</template>

<style lang="scss" scoped>
.el-table-v2-box {
  height: calc(100vh - 200px);
}
</style>
