<!--
 * @Author: bowen
 * @Date: 2022-10-17 09:25:58
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-11 11:29:21
 * @Description: 平台配置
-->
<script setup lang="ts">
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'
import AddModalVue from './components/AddModal/index.vue'
import useMessage from '@/hook/useMessage'
import { deleteConfig } from '@/api/house/newHouse/platformConfiguration'
const modal = reactive({
  title: '',
  visible: false,
})
const { searchParams } = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
const { messageBox } = useMessage()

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
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}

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
  modal.title = '新增'
}

/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (row) => {
  isLoading.value = true
  messageBox('删除', () => deleteConfig(row), 'warning')
    .then(() => {
      getTableList()
    })
    .catch(() => {
      isLoading.value = false
    })
}

getTableList()
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-perm-name="houseNewsPlatformConfiguration:save"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="平台名称">
              <el-input
                v-model="searchParams.configurationName"
                placeholder="请输入"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="tableData"
          :max-height="maxHeight"
          @handle-delete="handleDelete"
        />
      </template>
    </TableBox>
    <AddModalVue
      :visible="modal.visible"
      title="新增"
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
