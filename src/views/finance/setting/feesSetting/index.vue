<!--
 * @Author: bowen
 * @Date: 2022-09-28 10:41:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-03 13:20:28
 * @Description: 费用配置
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useTable } from './hooks'
import TableVue from './components/Table.vue'
import AddAndEditModal from './components/AddAndEditModal/index.vue'
import { deleteListCost } from '@/api/cost'
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: {},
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
  modal.title = '新增配置'
  modal.data = {}
}
/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑配置'
  modal.data = row
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = ({ id, version }) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return deleteListCost(id, version) //  方法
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
    <el-button v-auth="['costVoucherConfig:save']" type="primary" @click="handleAdd">新增</el-button>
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

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>
