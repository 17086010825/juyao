<!--
 * @Author: bowen
 * @Date: 2022-11-04 11:30:40
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-24 09:06:55
 * @Description: file content
-->
<script setup lang="ts">
import AddAndEditModalVue from '@/views/personnel/setting/supportingMaterialType/components/AddAndEditModal/index.vue'
import { PERM } from '@/directives/permission/Perm'

const modal = reactive({
  visible: false,
  title: '',
  status: '',
  data: {},
})

/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.status = 'add'
  modal.title = '新增证明材料类型'
}

/**
 * @description: 编辑
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑证明材料类型'
  modal.data = row
}

/**
 * @description: 启用 / 禁用
 * @return {*}
 */
const handleChange = (row) => {
  console.log(row)
}

/**
 * @description: 删除
 * @return {*}
 */
const handleDelete = (row) => {
  console.log(row)
}
</script>

<template>
  <div>
    <div class="jy-justify-end">
      <el-button @click="handleAdd">新增证明材料类型</el-button>
    </div>
    <div class="table_block">
      <el-table :data="[{}]">
        <el-table-column label="类型名称" />
        <el-table-column label="是否加入提成条件" />
        <el-table-column label="创建时间" />
        <el-table-column label="排序" />
        <el-table-column label="状态" />

        <el-table-column label="操作">
          <template #default="{ row }">
            <div class="jy-table-operator-box">
              <el-button v-auth="[row.butPcPerm, PERM.disable]" link type="primary" @click="handleChange(row)">
                禁用
              </el-button>
              <el-button v-auth="[row.butPcPerm, PERM.edit]" link type="primary" @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button v-auth="[row.butPcPerm, PERM.delete]" link type="primary" @click="handleDelete(row)">
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <AddAndEditModalVue
      :visible="modal.visible"
      :title="modal.title"
      :data="modal.data"
      :type="modal.status"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped>
.table_block {
  margin-top: 8px;
}
</style>
