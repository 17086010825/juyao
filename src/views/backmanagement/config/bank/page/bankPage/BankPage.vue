<!--
 * @Description: 银行列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:08:15
-->
<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { bankDelete, bankList } from '@/api/backmanagement'
import Edit from '@/views/backmanagement/config/bank/page/bankPage/components/Edit.vue'
import { useBankStore } from '@/views/backmanagement/config/bank/store/usePageStore'
import { storeToRefs } from 'pinia'
import { PERM } from '@/directives/permission/Perm'
const { openDialog, closeDialog, dialog } = useDialog()
const listQuery = reactive({})
const { list, onSearch } = useList(bankList, listQuery)

function openAdd() {
  openDialog('new')
}
function openEdit(row) {
  openDialog('edit', row)
}
function closeAdd() {
  closeDialog('new')
}
function closeEdit() {
  closeDialog('edit')
  onSearch()
}
function addComplete() {
  closeAdd()
  onSearch()
}
function editComplete() {
  onSearch()
  closeEdit()
}
function onDelete(row) {
  ElMessageBox.confirm('确定要删除吗？', {
    type: 'error',
  })
    .then(async () => {
      await bankDelete(row)
      onSearch()
      successMessage('删除成功')
    })
    .catch(() => ({}))
}
function tableClick(row) {
  const { bankId } = storeToRefs(useBankStore())
  bankId.value = row.id
}
onSearch()
</script>
<template>
  <div>
    <TableBox :pagination="false" :show-setting="false">
      <template #header>
        <el-button v-auth="['bankManages:save']" type="success" @click="openAdd"
          >新增银行</el-button
        >
      </template>
      <template #default>
        <el-table
          max-height="700px"
          class="mt-20px"
          :data="list"
          @cell-click="tableClick"
        >
          <el-table-column label="银行" prop="bankName" />
          <el-table-column label="银行编码" prop="bankCode" />
          <el-table-column label="操作" fixed="right" width="120px">
            <template #default="{ row }">
              <el-button
                v-auth="[row.butPcPerm, PERM.edit]"
                link
                type="primary"
                @click="openEdit(row)"
                >编辑</el-button
              >
              <el-button
                v-auth="[row.butPcPerm, PERM.delete]"
                link
                type="danger"
                @click="onDelete(row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <Edit v-if="dialog['new']" @close="closeAdd" @complete="addComplete" />
    <Edit
      v-if="dialog['edit']"
      :row="dialog['row']"
      :dialog-type="'edit'"
      @close="closeEdit"
      @complete="editComplete"
    />
  </div>
</template>

<style lang="scss" scoped></style>
