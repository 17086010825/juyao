<!--
 * @Description: 部门管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-16 15:02:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 13:18:54
-->
<script setup lang="ts">
import * as api from '@/api/backmanagement'
import TableBox from '@/components/TableBox/index.vue'
import QueryBox from '@/components/QueryBox/index.vue'
import QueryItem from '@/components/QueryBox/QueryItem.vue'
import { isLoading as loading } from '@/utils/http'
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import DeptDialog from '@/views/backmanagement/department/dialog/DeptDialog.vue'
import ChooseMemberDialog from '@/views/backmanagement/department/dialog/ChooseMemberDialog.vue'
import DeptMoveDialog from '@/views/backmanagement/department/dialog/DeptMoveDialog.vue'
import DeptCloseDialog from '@/views/backmanagement/department/dialog/DeptCloseDialog.vue'
import DeptRestartDialog from '@/views/backmanagement/department/dialog/DeptRestartDialog.vue'
import DeptVillageDialog from '@/views/backmanagement/department/dialog/DeptVillageDialog.vue'
import DeptHistoryDialog from '@/views/backmanagement/department/dialog/DeptHistoryDialog.vue'
import { PERM } from '@/directives/permission/Perm'
import Business from '@/views/backmanagement/department/dialog/Business.vue'

const tableRef = ref(null)
const {
  deptState,
  deptDialogState,
  deptRestartState,
  deptVillageState,
  enumMap,
  columnList,
  moveDialogState,
  chooseMemberDialogState,
  deptHistoryState,
  businessState,
  deptCloseDialogState,
  setMaxHeight,
  initEnums,
  initColumns,
  getList,
  handleSearch,
  handleReset,
  openDeptDialog,
  openHistoryDialog,
  handleChangeDate,
  openChooseMemberDialog,
  handleSelect,
  openMoveDialog,
  handleDelete,
  openDeptCloseDialog,
  handleRestart,
  openVillageDialog,
  openDialog,
  requestColumnsChange,
} = useDepartmentStore()

const loadTree = (row, treeNode, resolve) => {
  // treeNode.loading = true
  setTimeout(async () => {
    deptState.listSearch.id = row.id
    const res: any = await api.getDeptTreeList(deptState.listSearch)
    const nodes = (res.data || []).map((v) => {
      return {
        ...v,
        hasChildren: v.isLeaf === 0,
      }
    })
    resolve(nodes)
  }, 0)
}

// 初始化tableRef,用于动态刷新懒加载表格
function initRefState() {
  deptState.tableRef = tableRef
}

onMounted(() => {
  initRefState()
})

initEnums()
initColumns()
getList()
</script>

<template>
  <div v-loading="loading" class="department-container">
    <TableBox
      :pagination="false"
      :columns="columnList"
      show-toolbar
      @ready="setMaxHeight"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox
          add-perm-name="adminDepartment:save"
          has-add
          add-name="新增部门"
          @search="handleSearch"
          @reset="handleReset"
          @add="openDeptDialog({ type: 'add' })"
        >
          <template #show>
            <QueryItem label="部门名称">
              <el-input
                v-model.trim="deptState.listSearch.deptName"
                placeholder="请输入"
                clearable
              />
            </QueryItem>
            <QueryItem label="部门类型">
              <el-select
                v-model="deptState.listSearch.deptType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['DeptTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="开业时间">
              <el-date-picker
                v-model="deptState.listSearch.deptDate"
                type="daterange"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="启始日期"
                end-placeholder="结束日期"
                @change="handleChangeDate"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <el-button
          type="primary"
          add-perm-name="department:move"
          plain
          round
          size="small"
          @click="openMoveDialog({ type: 'batch' })"
          >批量移动
        </el-button>
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        lazy
        :data="deptState.tableData"
        :max-height="deptState.maxHeight"
        :load="loadTree"
        :tree-props="{ hasChildren: 'hasChildren' }"
        :default-expand-all="false"
        @select="handleSelect"
      >
        <el-table-column label="序号" type="selection" width="70" />
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <template
            v-if="item.fieldName === 'deptStoreStatus'"
            #default="{ row }"
            >{{ row.deptStoreStatus === 1 ? '闭店' : '开店' }}</template
          >
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="540"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.add_sub]"
              link
              type="primary"
              @click="
                openDeptDialog({ id: row.id, type: 'add-child', row: row })
              "
              >新增下级
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.move]"
              link
              type="primary"
              @click="openMoveDialog({ ids: row.id, type: 'single', row: row })"
              >移动</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.choice_user]"
              link
              type="primary"
              @click="
                openChooseMemberDialog({ id: row.id, deptName: row.deptName })
              "
              >选择成员
            </el-button>
            <el-button
              link
              type="primary"
              @click="openDialog({ row: row }, businessState)"
              >主营商圈</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openDeptDialog({ id: row.id, type: 'edit', row: row })"
              >编辑
            </el-button>
            <el-button
              v-auth="[row.butPcPerm, PERM.history]"
              link
              type="primary"
              @click="openHistoryDialog(row.id)"
              >历史</el-button
            >
            <el-button
              v-if="row.deptStoreStatus === 0"
              v-auth="[row.butPcPerm, PERM.close_shop]"
              link
              type="primary"
              @click="openDeptCloseDialog(row)"
              >闭店</el-button
            >
            <el-button
              v-if="row.deptStoreStatus === 1"
              v-auth="[row.butPcPerm, PERM.reopen]"
              link
              type="primary"
              @click="handleRestart(row)"
              >复开</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.genomics]"
              link
              type="primary"
              @click="openVillageDialog(row)"
              >精耕小区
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

    <!-- 新增&&编辑 -->
    <DeptDialog
      v-if="deptDialogState.visible"
      :id="deptDialogState.id"
      :type="deptDialogState.type"
      :row="deptDialogState.row"
    />

    <!-- 选择成员 -->
    <ChooseMemberDialog
      v-if="chooseMemberDialogState.visible"
      :id="chooseMemberDialogState.id"
      :title="chooseMemberDialogState.deptName"
    />

    <!-- 部门移动 -->
    <DeptMoveDialog
      v-if="moveDialogState.visible"
      :ids="moveDialogState.ids"
      :type="moveDialogState.type"
    />

    <!-- 闭店 -->
    <DeptCloseDialog
      v-if="deptCloseDialogState.visible"
      :row="deptCloseDialogState.row"
    />

    <!-- 复开 -->
    <DeptRestartDialog
      v-if="deptRestartState.visible"
      :row="deptRestartState.row"
    />

    <!-- 精耕小区 -->
    <DeptVillageDialog
      v-if="deptVillageState.visible"
      :id="deptVillageState.id"
      :row="deptVillageState.row"
    />

    <!-- 历史记录 -->
    <DeptHistoryDialog
      v-if="deptHistoryState.visible"
      :id="deptHistoryState.id"
    />

    <!-- 主营商圈 -->
    <Business v-if="businessState.visible" :row="businessState.row" />
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-table__header .el-checkbox__input) {
  display: none;
}
.department-container {
  pointer-events: auto !important;
  user-select: auto !important;
}
</style>
