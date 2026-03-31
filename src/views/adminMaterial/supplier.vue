<!--
 * @Description: 装修-供应商
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 16:04:33
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-10-11 15:12:33
-->
<template>
  <div v-loading="loading">
    <TableBox
      :total="total"
      :size="listQuery.size"
      :current="listQuery.current"
      @current-change="pageChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox class="search-form" :has-more="false" @search="onSearch" @reset="onReset">
          <template #addBtn>
            <el-button type="success" @click="onAdd">新增</el-button>
          </template>
          <template #show>
            <QueryItem label="供应商编号">
              <el-input v-model.trim="listQuery.code" placeholder="供应商编号" />
            </QueryItem>
            <QueryItem label="供应商名称">
              <el-input v-model.trim="listQuery.name" placeholder="供应商名称" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <div id="table-id" ref="tableRef">
          <el-table id="xls-table" :data="tableData" :max-height="maxHeight">
            <el-table-column type="index" label="序号" min-width="100" align="center" />
            <el-table-column prop="code" label="供应商编号" min-width="100" />
            <el-table-column prop="name" label="供应商名称" min-width="100" />
            <el-table-column prop="contactWay" label="联系方式" min-width="120" />
            <el-table-column prop="card" label="银行卡号" min-width="150" />
            <el-table-column prop="bankName" label="所属银行" min-width="150">
              <template #default="{ row }">
                {{ row.bankName || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" label="备注信息" min-width="120" />
            <el-table-column prop="flagValid" label="状态" min-width="80">
              <template #default="scope">
                <template v-if="isExportCurrentPage">
                  {{ scope.row.flagValid === 1 ? '启用' : '禁用' }}
                </template>
                <template v-else>
                  <!-- 同修改权限 -->
                  <!-- TODO: 权限? v-if="validateAuth(scope.row.buttonType, 256)" -->
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#FF3838"
                    :width="55"
                    :model-value="scope.row.flagValid === 1"
                    :active-text="scope.row.flagValid === 1 ? '启用' : '禁用'"
                    @change="onChangeEnable(scope.row)"
                  />
                </template>
              </template>
            </el-table-column>
            <el-table-column v-if="!isExportCurrentPage" prop="code" label="操作" min-width="100" align="center">
              <template #default="{ row }">
                <div class="hz-btn-text-box">
                  <!-- TODO:权限? -->
                  <el-link type="primary" @click="onEdit(row)">修改</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
      <template #footerLeft>
        <div class="export-groups">
          <!-- <SingleBtn
            button-type="default"
            table-name="装修-供应商"
            :len="7"
            @changeFixed="isExportCurrentPage = !isExportCurrentPage"
          />
          <AllBtn
            file-name="装修-供应商"
            button-type="default"
            type="supplierMaterialExport"
            :search="listQuery"
          /> -->
        </div>
      </template>
    </TableBox>

    <!-- 供应商 新增&修改 -->
    <SupplierDialogVue
      v-if="supplierDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(supplierDialog = false), getList()"
      @cancel="supplierDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { getMaterialSupplier, setSupplierEnabled } from '@/api/renovation'
import { getHexAuth } from '@/utils/material/utils'
import { successMessage } from '@/utils/message'
import SupplierDialogVue from './dialog/SupplierDialog.vue'

const state = reactive({
  isExportCurrentPage: false, // 正在导出当前页
  listQuery: {
    current: 1,
    size: 20,
    code: '',
    name: '',
  },
  total: 0,
  tableData: [],
  supplierDialog: false,
  dialogType: '',
  dialogData: {},
})

const { isExportCurrentPage, listQuery, total, tableData, supplierDialog, dialogType, dialogData } = toRefs(state)

async function getList() {
  const res: any = await getMaterialSupplier(state.listQuery)
  if (res.code === 200) {
    const { records = [], total = 0 } = res.data
    state.tableData = records
    state.total = total
  }
}
// 启用&禁用
async function onChangeEnable(row: any = {}) {
  const params: any = { id: row.id, flagValid: row.flagValid === 1 ? 0 : 1 }
  const res: any = await setSupplierEnabled(params)
  if (res.code === 200) {
    successMessage('操作成功')
    getList()
  }
}
function onAdd() {
  state.dialogType = 'add'
  state.dialogData = {}
  state.supplierDialog = true
}
function onEdit(row) {
  state.dialogType = 'edit'
  state.dialogData = row
  state.supplierDialog = true
}
function onSearch() {
  state.listQuery.current = 1
  getList()
}
function onReset() {
  state.listQuery = {
    current: 1,
    size: 20,
    code: '',
    name: '',
  }
}
function pageChange(data) {
  state.listQuery.current = data
  getList()
}
function sizeChange(data) {
  state.listQuery.size = data
  getList()
}
function validateAuth(type, auth) {
  return getHexAuth(type, auth)
}

getList()
</script>

<style lang="scss" scoped>
.export-groups {
  display: flex;
}
:deep() {
  .el-form-item {
    &.last {
      grid-column-start: span 2;
    }
    .el-input {
      width: 100%;
    }
  }
  .el-switch__label * {
    font-size: 12px !important;
  }
  .el-switch__label.is-active {
    margin-left: 0;
    position: relative;
    left: -46px;
    color: #fff;
  }
  .el-switch__label--right {
    margin-left: 0;
    position: relative;
    left: -33px;
    color: #fff;
    height: 22px;
  }
  .export-groups .el-button {
    border-left: none;
    border-top: none;
    border-bottom: none;
    margin-left: 0;
    &:hover {
      border-right-color: #ccc !important;
      color: #3370ff !important;
    }
  }
  .table-box {
    .footer {
      padding-right: 20px;
      line-height: 24px;
    }
  }
}
</style>
