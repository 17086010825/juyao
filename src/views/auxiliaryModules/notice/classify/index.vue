<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 18:07:11
 * @Description: 通知公告分类
-->
<script setup lang="ts">
import TableVue from '@/views/auxiliaryModules/notice/classify/components/Table.vue'
import CreateOrEditModalVue from '@/views/auxiliaryModules/notice/classify/components/CreateOrEditModal/index.vue'
import { useListStore } from '@/views/auxiliaryModules/notice/classify/store/useListStore'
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
    title: '新增分类',
    data: {},
  })
}

const handleEdit = (row) => {
  openDialog('CreateOrEditModal', {
    type: 'edit',
    title: '编辑分类',
    data: row,
  })
}
listStore.getList()
</script>

<template>
  <div>
    <TableBox
      :loading="listStore.listLoadingStatus"
      show-toolbar
      :has-footer="false"
      :show-setting="false"
    >
      <template #toolbarRight>
        <el-button type="primary" @click="onAdd">新增</el-button>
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
