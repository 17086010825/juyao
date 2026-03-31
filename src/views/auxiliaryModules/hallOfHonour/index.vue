<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 13:49:49
 * @Description: 荣誉殿堂
-->
<script setup lang="ts">
import TableVue from '@/views/auxiliaryModules/hallOfHonour/components/Table.vue'
import CreateOrEditModalVue from '@/views/auxiliaryModules/hallOfHonour/components/CreateOrEditModal/index.vue'
import { useListStore } from '@/views/auxiliaryModules/hallOfHonour/store/useListStore'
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
    title: '新增荣誉殿堂',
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
    title: '编辑荣誉殿堂',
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
            <QueryItem label="标题">
              <el-input
                v-model="listStore.listParams.title"
                placeholder="请输入标题"
              />
            </QueryItem>
            <QueryItem label="统计时间">
              <el-input
                v-model="listStore.listParams.statisticsTime"
                placeholder="请输入统计时间"
              />
            </QueryItem>
            <QueryItem label="是否投放">
              <el-select
                v-model="listStore.listParams.isThrow"
                placeholder="请选择是否投放"
              >
                <el-option :value="1" label="是" />
                <el-option :value="0" label="否" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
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
