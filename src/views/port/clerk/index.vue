<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-07 09:45:32
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-09 11:13:09
 * @FilePath: \juyao-platform\src\views\port\clerk\BillsConfig.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import CherkDialogVue from './dialog/CherkDialog.vue'
import { delectClerk } from '@/api/port'

import { useState, useTable } from './hooks'
const { getPortSupplierList } = useState()
const { tableData, isLoading, getTableList, dialogInfo } = useTable()

getPortSupplierList()
getTableList()

/**
 * @description: 新增/编辑
 * @return {*}
 */
const openCherkDialog = (type, dialogVisible, row = {}) => {
  dialogInfo.dialogType = type
  dialogInfo[dialogVisible] = true
  if (type === 'update') dialogInfo.dialogData = row
}

/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (id) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return delectClerk(id)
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
    .catch()
}
</script>

<template>
  <div>
    <TableBox :loading="isLoading" :pagination="false" @on-add="openCherkDialog('add', 'cherkDialog')">
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column label="用户姓名" prop="userName" min-width="200" />
          <el-table-column label="门店数量" min-width="200" prop="deptNumber" />
          <el-table-column prop="name" align="right" label="操作" min-width="140" fixed="right">
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-link type="primary" @click="openCherkDialog('update', 'cherkDialog', row)">编辑门店</el-link>
                <el-link type="primary" @click="handleDelete(row.setClerkPortId)">删除</el-link>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <CherkDialogVue
      v-if="dialogInfo.cherkDialog"
      :type="dialogInfo.dialogType"
      :data="dialogInfo.dialogData"
      @cancel="dialogInfo.cherkDialog = false"
      @determine=";(dialogInfo.cherkDialog = false), getTableList()"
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
