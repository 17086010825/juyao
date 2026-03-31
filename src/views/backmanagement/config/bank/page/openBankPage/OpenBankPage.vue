<!--
 * @Description: 开户行管理
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:07:36
-->
<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { successMessage } from '@/utils/message'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { ElMessageBox } from 'element-plus'
import { bankBranchDelete, bankBranchPage } from '@/api/backmanagement'
import Edit from '@/views/backmanagement/config/bank/page/openBankPage/components/Edit.vue'
import { storeToRefs } from 'pinia'
import { useBankStore } from '@/views/backmanagement/config/bank/store/usePageStore'
import { PERM } from '@/directives/permission/Perm'
const { openDialog, closeDialog, dialog } = useDialog()
const { bankId } = storeToRefs(useBankStore())

const listQuery = reactive({
  bankId,
})
watch(bankId, () => onSearch())
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(bankBranchPage, listQuery)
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
  onSearch()
  closeAdd()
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
      await bankBranchDelete(row)
      onSearch()
      successMessage('删除成功')
    })
    .catch(() => ({}))
}
onSearch()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <el-button
          v-auth="['bankBranchManages:save']"
          type="success"
          @click="openAdd"
          >新增开户行</el-button
        >
      </template>
      <template #default>
        <el-table
          max-height="700px"
          class="mt-20px"
          :data="list"
          @click="onSearch"
        >
          <el-table-column label="开户银行" prop="bankName" />
          <el-table-column label="开户行编码" prop="bankCode" />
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
