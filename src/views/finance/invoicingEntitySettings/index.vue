<script setup lang="ts">
import { useList } from '@/hook/useTable/useList'
import Edit from './Edit.vue'
import useDialog from '@/hook/useDialog'
import {
  dealNewsInvoiceSubjectsDelete,
  dealNewsInvoiceSubjectsDisable,
  dealNewsInvoiceSubjectsEnable,
  dealNewsInvoiceSubjectsPage,
} from '@/api/finance/dealNewsInvoiceSubjects'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { PERM } from '@/directives/permission/Perm'
import useBank from '@/hook/useBank'
const { bankCardInfo, getBankCardInfo, getBankList } = useBank()
const listQuery = reactive({
  status: '',
  subjectType: 0,
  subjectName: '',
  bankId: '',
})
const { total, pageQuery, currentChange, sizeChange, list, onSearch, onReset } =
  useList(dealNewsInvoiceSubjectsPage, listQuery)
const { openDialog, closeDialog, dialog } = useDialog()

function openAdd() {
  openDialog('new')
}
function closeAdd() {
  closeDialog('new')
}
function addComplete() {
  onSearch()
  closeAdd()
}

function openEdit(row) {
  openDialog('edit', row)
}
function closeEdit() {
  closeDialog('edit')
}
function editComplete() {
  onSearch()
  closeEdit()
}

async function onDelete(row) {
  ElMessageBox.confirm('确定删除吗').then(async () => {
    await dealNewsInvoiceSubjectsDelete(row)
    successMessage('删除成功')
    onSearch()
  })
}

async function onDisable(row) {
  await dealNewsInvoiceSubjectsEnable(row)
  onSearch()
  successMessage('禁用成功')
}

async function onEnable(row) {
  await dealNewsInvoiceSubjectsDisable(row)
  successMessage('启用成功')
  onSearch()
}
onSearch()
getBankCardInfo()
getBankList()
</script>

<template>
  <TableBox
    :show-setting="false"
    :show-toolbar="true"
    :total="total"
    :current="pageQuery.current"
    :size="pageQuery.size"
    @current-change="currentChange"
    @size-change="sizeChange"
  >
    <template #toolbarLeft>
      <el-radio-group v-model="listQuery.subjectType" @change="onSearch">
        <el-radio-button :label="0">全部</el-radio-button>
        <el-radio-button :label="1">对方主体</el-radio-button>
        <el-radio-button :label="2">我方主体</el-radio-button>
      </el-radio-group>
    </template>
    <template #header>
      <QueryBox
        :has-more="false"
        add-perm-name="adminDepartment:save"
        :has-add="true"
        @search="onSearch"
        @reset="onReset"
        @add="openAdd"
      >
        <template #show>
          <QueryItem label="主体名称">
            <el-input
              v-model="listQuery.subjectName"
              placeholder="请填写主体名称"
            />
          </QueryItem>

          <QueryItem label="银行">
            <el-select class="w-full" v-model="listQuery.bankId">
              <el-option
                v-for="item in bankCardInfo"
                :key="item.id"
                :label="item.bankMsg"
                :value="item.id"
              />
            </el-select>
          </QueryItem>
        </template>
      </QueryBox>
    </template>

    <template #default>
      <el-table :data="list">
        <el-table-column type="index" label="序号" width="70" />
        <el-table-column
          min-width="100px"
          label="主体名称"
          prop="subjectName"
        />
        <el-table-column
          min-width="100px"
          label="主体编码"
          prop="codeSubject"
        />
        <el-table-column min-width="100px" label="开票主体" prop="subjectType">
          <template #default="{ row }">
            {{ row.subjectType === 0 ? '-' : '' }}
            {{ row.subjectType === 1 ? '我方主体' : '' }}
            {{ row.subjectType === 2 ? '对方主体' : '' }}
          </template>
        </el-table-column>
        <el-table-column min-width="100px" label="银行" prop="bankInfo" />
        <el-table-column min-width="100px" label="状态" prop="status">
          <template #default="{ row }">
            <DotStatus
              :options="{ 0: 'fail', 1: 'complete' }"
              :status="row.status"
            >
              {{ row.status === 0 ? '禁用' : '启用' }}
            </DotStatus>
          </template>
        </el-table-column>

        <el-table-column label="操作" fixed="right" width="200px">
          <template #default="{ row }">
            <el-button
              link
              type="primary"
              @click="openEdit(row)"
              v-auth="[row.butPcPerm, PERM.edit]"
              >编辑</el-button
            >
            <el-button
              link
              type="danger"
              @click="onDelete(row)"
              v-auth="[row.butPcPerm, PERM.delete]"
              >删除</el-button
            >
            <el-button
              link
              type="success"
              @click="onEnable(row)"
              v-auth="[row.butPcPerm, PERM.enable]"
              >启用</el-button
            >
            <el-button
              link
              type="warning"
              @click="onDisable(row)"
              v-auth="[row.butPcPerm, PERM.disable]"
              >禁用</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </template>
  </TableBox>

  <Edit
    type="new"
    v-if="dialog['new']"
    @close="closeAdd"
    @complete="addComplete"
  />

  <Edit
    type="edit"
    v-if="dialog['edit']"
    dialog-type="edit"
    :row="dialog['row']"
    @close="closeEdit"
    @complete="editComplete"
  />
</template>
