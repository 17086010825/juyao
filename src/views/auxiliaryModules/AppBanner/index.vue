<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 10:49:59
 * @Description: App轮播图
-->
<script setup lang="ts">
import TableVue from '@/views/auxiliaryModules/AppBanner/components/Table.vue'
import CreateOrEditModalVue from '@/views/auxiliaryModules/AppBanner/components/CreateOrEditModal/index.vue'
import { useListStore } from '@/views/auxiliaryModules/AppBanner/store/useListStore'
import useDialog from '@/hook/useDialog'

const listStore = useListStore()
const { dialog, openDialog, closeDialog } = useDialog()

/**
 * @description: 新增
 * @return {*}
 */
const onAdd = () => {
  openDialog('CreateOrEditModal', {
    type: 'add',
    title: '新增App轮播图',
    data: {},
  })
}

/**
 * @description:当前页发生变化
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  listStore.listParams.current = current
  listStore.getList()
}

/**
 * @description: 当前页数量发生变化
 * @param {*} size
 * @return {*}
 */
const handleSizeChange = (size) => {
  listStore.listParams.size = size
  listStore.getList()
}

const handleEdit = (row) => {
  openDialog('CreateOrEditModal', {
    type: 'edit',
    title: '编辑App轮播图',
    data: row,
  })
}
listStore.getList()
</script>

<template>
  <div>
    <TableBox
      :loading="listStore.listLoadingStatus"
      :current="listStore.listParams.current"
      :size="listStore.listParams.size"
      :total="listStore.listTotal"
      show-toolbar
      :show-setting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #toolbarRight>
        <el-button type="primary" @click="onAdd">新增轮播图</el-button>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="listStore.list"
          :max-height="maxHeight"
          @edit="handleEdit"
          @refresh="listStore.getList()"
        />
      </template>
    </TableBox>
    <CreateOrEditModalVue
      :visible="dialog['CreateOrEditModal']"
      :row="dialog.row"
      @close="closeDialog('CreateOrEditModal')"
      @refresh="listStore.getList()"
    />
  </div>
</template>

<style scoped></style>
