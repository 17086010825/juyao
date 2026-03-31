<!--
 * @Description: 选项配置
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2022-12-07 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 14:46:51
-->
<template>
  <div>
    <TableBox
      :total="total"
      :current="listQuery.current"
      :size="listQuery.size"
      :show-setting="false"
      @size-change="sizeChange"
      @current-change="currentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-name="初始化"
          add-perm-name="unlimited"
          @add="onInit"
          @reset="onReset"
          @search="onSearch"
        >
          <template #show>
            <QueryItem label="模块">
              <el-select v-model="listQuery.module" style="width: 100%">
                <el-option
                  v-for="item in enumMap['ConfigModuleEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="关键字">
              <el-input v-model="listQuery.content" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="list" :max-height="maxHeight">
          <el-table-column prop="module" label="模块" />
          <el-table-column prop="content" label="配置内容" />
          <el-table-column prop="createByName" label="操作人" />
          <el-table-column prop="createTime" label="操作时间" />
          <el-table-column label="操作">
            <template #default="{ row }">
              <el-link :underline="false" type="primary" @click="onConfig(row)"
                >配 置</el-link
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <EditDialogBox
      v-if="dialog['config']"
      :has-footer="false"
      title="选项配置-客户来源"
      :visible="dialog['config']"
      @close="onClose"
    >
      <OptionConfigDialog :row="currentRow" @refresh="onRefresh" />
    </EditDialogBox>
  </div>
</template>

<script lang="ts" setup>
import OptionConfigDialog from './components/Config.vue'
import EditDialogBox from '@/components/EditDialogBox/index.vue'
import { systemOptionInit, systemOptionPage } from '@/api/backstage'
import { successMessage } from '@/utils/message'
import useDialog from '@/hook/useDialog'
import { useList } from '@/hook/useTable/useList'
import useEnum from '@/hook/useEnum'

const listQuery = reactive({
  content: '',
  module: '',
})
const { onSearch, currentChange, sizeChange, onReset, total, list } = useList(
  systemOptionPage,
  listQuery,
)
const { dialog, openDialog, closeDialog } = useDialog()
const { enumMap, initEnum } = useEnum()

const currentRow = ref({})

const onConfig = async (row) => {
  currentRow.value = row
  openDialog('config')
}
const onClose = () => {
  closeDialog('config')
}

const onInit = async () => {
  await systemOptionInit()
  successMessage('初始化成功')
}
const onRefresh = async () => {
  await onSearch()
  const row = list.value.find((e) => e.id === currentRow.value.id) || {}
  onConfig(row)
}

const onCreated = () => {
  onSearch()
  initEnum()
}
onCreated()
</script>

<style lang="scss" scoped></style>
