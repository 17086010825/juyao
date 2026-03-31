<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 15:54:16
 * @Description: 新闻播报
-->
<script setup lang="ts">
import TableVue from '@/views/auxiliaryModules/pressReleases/components/Table.vue'
import CreateOrEditModalVue from '@/views/auxiliaryModules/pressReleases/components/CreateOrEditModal/index.vue'
import { shortcuts } from '@/utils/utils'
import { useListStore } from '@/views/auxiliaryModules/pressReleases/store/useListStore'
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
    title: '新增新闻播报',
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
    title: '编辑新闻播报',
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
            <QueryItem label="创建日期">
              <el-date-picker
                v-model="listStore.listParams.creatorTimes"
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

            <QueryItem label="标题">
              <el-input
                v-model="listStore.listParams.title"
                placeholder="请输入标题"
              />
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
