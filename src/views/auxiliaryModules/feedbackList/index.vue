<!--

 * @Author: bowen
 * @Date: 2023-04-16 08:23:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 13:05:52
 * @Description: 荣誉殿堂
-->
<script setup lang="ts">
import TableVue from '@/views/auxiliaryModules/feedbackList/components/Table.vue'
import DetailModalVue from '@/views/auxiliaryModules/feedbackList/components/DetailModal/index.vue'
import { shortcuts } from '@/utils/utils'
import { useListStore } from '@/views/auxiliaryModules/feedbackList/store/useListStore'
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
      :showSetting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="反馈内容">
              <el-input
                v-model="listStore.listParams.content"
                placeholder="关键字"
              />
            </QueryItem>
            <QueryItem label="是否回复">
              <el-select v-model="listStore.listParams.flagReply">
                <el-option :value="0" label="否" />
                <el-option :value="1" label="是" />
              </el-select>
            </QueryItem>
            <QueryItem label="反馈时间">
              <el-date-picker
                v-model="listStore.listParams.replyDates"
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
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="listStore.list"
          :max-height="maxHeight"
          @preview="
            (row) =>
              openDialog('DetailModal', {
                title: '反馈详情',
                data: row,
              })
          "
        />
      </template>
    </TableBox>
    <DetailModalVue
      :visible="dialog['DetailModal']"
      :row="dialog.row"
      @close="closeDialog('DetailModal')"
    />
  </div>
</template>

<style scoped></style>
