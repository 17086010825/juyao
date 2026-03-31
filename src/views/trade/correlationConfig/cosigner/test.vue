<template>
  <TableBox
    :show-setting="true"
    :show-toolbar="true"
    :total="total"
    :current="pageQuery.current"
    :size="pageQuery.size"
    @current-change="currentChange"
    @size-change="sizeChange"
  >
    <template #header>
      <QueryBox
        :has-more="false"
        add-perm-name=""
        :has-add="false"
        @search="onSearch"
        @reset="onReset"
        @add="openAdd"
      />
    </template>
    <template #default>
      <el-table :data="list">
        <el-table-column min-width="100px" label="陪签人姓名" prop="signName" />
        <el-table-column label="操作" fixed="right" width="200px">
          <template #default="{ row }">
            <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
            <el-button link type="success" @click="onEnable(row)">启用</el-button>
            <el-button link type="danger" @click="onDisable(row)">禁用</el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
  </TableBox>
  <Edit v-if="dialog['new']" @close="closeAdd" @complete="addComplete" />
  <Edit v-if="dialog['edit']" dialog-type="edit" :row="dialog['row']" @close="closeEdit" @complete="editComplete" />
</template>
<script setup lang="ts">
import { useList } from '@/hook/useTable/useList'
import useDialog from '@/hook/useDialog'

const listQuery = reactive({ phone: '', accompanySignType: '', signName: '', brokerCard: '' })
const { total, pageQuery, currentChange, sizeChange, list, onSearch, onReset } = useList(
  () => Promise.resolve([]),
  listQuery
)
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
  onSearch()
}

function editComplete() {
  onSearch()
  closeEdit()
}
</script>
