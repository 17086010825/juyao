<!--
 * @Description: 消息列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 16:35:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 10:10:50
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useList from '@/views/backmanagement/notify/hook/useList'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  refresh,
  listState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleNoticeRead,
  handleLink,
} = useList()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="listState.total"
    :current="listState.search.current"
    :size="listState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox
        has-add
        add-name="全部标记为已读"
        add-perm-name="unlimited"
        :has-more="false"
        @add="handleNoticeRead"
        @search="handleSearch"
        @reset="handleReset"
      >
        <template #show>
          <QueryItem label="消息内容">
            <el-input
              v-model="listState.search.messageContent"
              placeholder="内容或备注关键字"
            />
          </QueryItem>
          <QueryItem label="时间选择">
            <el-date-picker
              v-model="listState.search.queryData"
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
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="listState.tableData"
      :max-height="listState.maxHeight"
    >
      <el-table-column label="消息内容" prop="messageContent" min-width="300" />
      <el-table-column label="是否已读" prop="flagRead" min-width="100">
        <template #default="{ row }">{{
          row.flagRead === 1 ? '已读' : '未读'
        }}</template>
      </el-table-column>
      <el-table-column label="时间" prop="sendDate" min-width="160" />
      <el-table-column
        label="操作"
        min-width="100"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button link type="primary" @click="handleLink(row)"
            >查看详情</el-button
          >
        </template>
      </el-table-column>
    </el-table>
  </TableBox>
</template>

<style scoped></style>
