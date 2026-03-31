<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 09:00:14
 * @Description: file content
-->
<script setup lang="ts">
import { useListStore } from '@/views/auxiliaryModules/notice/list/store/useListStore'
import CreateOrEditModalVue from '@/views/auxiliaryModules/notice/list/components/CreateOrEditModal/index.vue'
import ListVue from '@/views/auxiliaryModules/notice/list/components/List.vue'
import { shortcuts } from '@/utils/utils'

import useDialog from '@/hook/useDialog'

const listStore = useListStore()
const { dialog, openDialog, closeDialog } = useDialog()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  listStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  listStore.listParamsReset()
  listStore.getList()
}

/**
 * @description: 新增
 * @return {*}
 */
const onAdd = () => {
  openDialog('CreateOrEditModal', {
    type: 'add',
    title: '新增通知公告',
    data: {},
  })
}
const handleEdit = (row) => {
  openDialog('CreateOrEditModal', {
    type: 'edit',
    title: '编辑通知公告',
    data: row,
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
listStore.getList()
</script>

<template>
  <div>
    <TableBox
      :loading="listStore.listLoadingStatus"
      :current="listStore.listParams.current"
      :size="listStore.listParams.size"
      :total="listStore.listTotal"
      :show-setting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-perm-name="noPerm"
          @search="onSearch"
          @reset="onReset"
          @add="onAdd"
        >
          <template #show>
            <QueryItem label="统计日期">
              <el-date-picker
                v-model="listStore.listParams.noticeDates"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :shortcuts="shortcuts"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="分类">
              <el-select
                v-model="listStore.listParams.type"
                placeholder="请选择分类"
              >
                <el-option
                  v-for="item in listStore.classifyList"
                  :key="item.id"
                  :value="item.type"
                  :label="item.typeName"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="是否投放">
              <el-select
                v-model="listStore.listParams.isPush"
                placeholder="请选择是否投放"
              >
                <el-option :value="1" label="是" />
                <el-option :value="0" label="否" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <ListVue
          :data="listStore.list"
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
