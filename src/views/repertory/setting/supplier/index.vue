<!--
 * @Description: 供应商
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-8-10 08:12:33
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 14:51:02
-->

<template>
  <div v-loading="loading" class="supplier-container">
    <!-- 表格 -->
    <TableBox :columns="columnList" show-toolbar>
      <template #header>
        <QueryBox
          class="search-form"
          add-perm-name="inventorySupplier:save"
          :has-add="true"
          :has-more="false"
          @search="onSearch"
          @reset="onReset"
          @add="
            (data) => {
              dialogClick('add', data)
            }
          "
        >
          <template #show>
            <QueryItem label="供应商代码">
              <el-input
                v-model="search.supplierCode"
                placeholder="请输入供应商代码"
              />
            </QueryItem>
            <QueryItem label="供应商名称">
              <el-input
                v-model="search.supplierName"
                placeholder="请输入供应商名称"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table
            class="hz-house-table"
            :data="tableData"
            :max-height="maxHeight"
          >
            <el-table-column label="供应商代码" min-width="140">
              <template #default="scope">{{
                scope.row.supplierCode || '-'
              }}</template>
            </el-table-column>
            <el-table-column label="供应商名称" min-width="160">
              <template #default="scope">{{
                scope.row.supplierName || '-'
              }}</template>
            </el-table-column>
            <el-table-column label="联系姓名" min-width="100">
              <template #default="scope">{{
                scope.row.supplierUser || '-'
              }}</template>
            </el-table-column>
            <el-table-column label="电话号码" min-width="120">
              <template #default="scope">{{
                scope.row.supplierPhone || '-'
              }}</template>
            </el-table-column>
            <el-table-column label="供应商地址" min-width="160">
              <template #default="scope">{{
                scope.row.supplierAddress || '-'
              }}</template>
            </el-table-column>
            <el-table-column
              prop="operation"
              label="操作"
              align="center"
              min-width="140"
              fixed="right"
            >
              <template #default="scope">
                <div class="btn-text-box">
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.list_detail]"
                    type="primary"
                    size="small"
                    @click="dialogClick('see', scope.row)"
                    >查看</el-link
                  >
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.edit]"
                    type="primary"
                    size="small"
                    @click="dialogClick('edit', scope.row)"
                    >修改</el-link
                  >
                  <el-link
                    v-auth="[scope.row.butPcPerm, PERM.delete]"
                    type="primary"
                    size="small"
                    @click="clickDelete(scope.row, onSearch)"
                    >删除</el-link
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>

    <!-- 新增&&修改&&查看 -->
    <SupplierDialog
      v-if="supplierDialog"
      :data="dialogData"
      :type="dialogType"
      @determine=";(supplierDialog = false), onSearch()"
      @cancel="supplierDialog = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { isLoading as loading } from '../../../../utils/http'
import SupplierDialog from '../../dialog/SupplierDialog.vue'

import { useList } from '@/views/repertory/setting/supplier/hooks/useList'
import { useDialog } from '@/views/repertory/setting/supplier/hooks/useDialog'
import { useTableColumns } from '@/hook'
import useEnum from '@/hook/useEnum'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const { search, tableData, onSearch, onReset } = useList()
const { dialogClick, clickDelete, dialogData, dialogType, supplierDialog } =
  useDialog()
initEnum()
initTableColumns('inventory_supplier')
const PERM = inject('PERM')
onMounted(() => {
  onSearch()
})
</script>

<style lang="scss" scoped>
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    border-right: 1px solid #eef0f5;
    line-height: 12px;

    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>
