<!--
 * @Author: bowen
 * @Date: 2022-09-27 15:01:06
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 13:39:24
 * @Description: 银行卡
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'
import AddAndEditModal from './components/AddAndEditModal/index.vue'
import { bankDeptDelete } from '@/api/financial'

const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: {},
})

const createBy = ref(false)
const clearUserId = ref(false)

const { defaultParams, searchParams } = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
getTableList(searchParams)

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  createBy.value = !createBy.value
  clearUserId.value = !clearUserId.value

  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = defaultParams()[key]
    }
  }
  getTableList(searchParams)
}

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList(searchParams)
}

/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.status = 'add'
  modal.title = '新增银行卡'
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
  modal.title = '编辑银行卡'
  modal.data = row
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (id, version) => {
  ElMessageBox.confirm('此操作将永久删除该银行卡信息, 是否继续?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return bankDeptDelete(id, version) //  方法
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        getTableList(searchParams)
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
    <TableBox
      :show-setting="false"
      :loading="isLoading"
      :total="tableTotal"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="true"
          add-perm-name="bankDept:save"
          @add="handleAdd"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="录入日期">
              <div class="hz-date-box">
                <el-date-picker
                  v-model="searchParams.createDate"
                  type="daterange"
                  range-separator="-"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                />
              </div>
            </QueryItem>
            <QueryItem label="编号">
              <el-input
                v-model="searchParams.cardCode"
                placeholder="请输入编号"
              />
            </QueryItem>
            <QueryItem label="银行卡信息">
              <el-input
                v-model="searchParams.bankInfo"
                placeholder="请输入银行卡信息"
              />
            </QueryItem>
            <QueryItem label="执照全称">
              <el-input
                v-model="searchParams.licenseFullName"
                placeholder="请输入银行卡信息"
              />
            </QueryItem>

            <QueryItem label="银行卡号">
              <el-input
                v-model="searchParams.cardNum"
                placeholder="请输入银行卡号"
              />
            </QueryItem>
            <QueryItem label="启用状态">
              <el-select
                v-model="searchParams.flagValid"
                placeholder="启用状态"
                class="w-full"
              >
                <el-option label="启用" :value="1" />
                <el-option label="未启用" :value="0" />
              </el-select>
            </QueryItem>

            <QueryItem label="录入人">
              <PeopleSearch
                v-model="searchParams.creatorIdList"
                class="w-full"
              />
            </QueryItem>
            <QueryItem label="所属人">
              <PeopleSearch v-model="searchParams.userIdList" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="tableData"
          :max-height="maxHeight"
          @handle-edit="handleEdit"
          @handle-delete="handleDelete"
        />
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
          getTableList(searchParams)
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
