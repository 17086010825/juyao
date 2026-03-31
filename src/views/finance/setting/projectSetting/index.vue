<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useTable } from './hooks'
import TableVue from './components/Table.vue'
import AddAndEditModal from './components/AddAndEditModal/index.vue'
import { menuDelete } from '@/api/cost'
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: new Map(),
})
const { tableData, tableTotal, listParams, isLoading, getTableList } = useTable()
getTableList()

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}

/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.status = 'add'
  modal.title = '新增'
  modal.data.clear()
}
/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑'
  for (const key in row) {
    if (Object.prototype.hasOwnProperty.call(row, key)) {
      const element = row[key]
      modal.data.set(key, element)
    }
  }
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (row) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return menuDelete(row.id, row.version) //  方法
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '删除失败!',
      })
    })
}
</script>

<template>
  <div>
    <el-button v-auth="['costVoucherConfigOther:save']" type="primary" @click="handleAdd">新增</el-button>
    <TableBox :show-setting="false" :loading="isLoading" :total="tableTotal" @current-change="handleCurrentChange">
      <template #default="{ maxHeight }">
        <TableVue :data="tableData" :max-height="maxHeight" @handle-edit="handleEdit" @handle-delete="handleDelete" />
      </template>
    </TableBox>
    <AddAndEditModal
      :visible="modal.visible"
      :title="modal.title"
      :type="modal.status"
      :data="modal.data"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
          getTableList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped></style>
