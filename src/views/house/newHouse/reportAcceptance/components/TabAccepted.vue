<!--
 * @Description: 已受理Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-02 13:01:35
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 13:49:45
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useTabAccepted from '@/views/house/newHouse/reportAcceptance/hook/useTabAccepted'
import NewHouseReportDetailDialog from '@/views/house/newHouse/reportAcceptance/modal/NewHouseReportDetailDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const { tabAcceptedState, setMaxHeight, getList, handleSearch, handleReset, handleCurrentChange, handleSizeChange } =
  useTabAccepted()

const handleSubmitReportDialog = () => {
  closeDialog('newHouseReportDetailDialog')
  getList()
}

const init = () => {
  getList()
}

init()

watch(
  () => tabAcceptedState.search.brokerIds,
  (nVal) => {
    tabAcceptedState.search.brokerId = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)
watch(
  () => tabAcceptedState.search.deptIds,
  (nVal) => {
    tabAcceptedState.search.deptId = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="tabAcceptedState.total"
    :current="tabAcceptedState.search.current"
    :size="tabAcceptedState.search.size"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="报备楼盘">
            <el-input v-model.trim="tabAcceptedState.search.houseName" placeholder="楼盘名称模糊查询" />
          </QueryItem>
          <QueryItem label="看房人">
            <el-input v-model.trim="tabAcceptedState.search.watcherInfo" placeholder="客看房人姓名或电话" />
          </QueryItem>
          <QueryItem label="报备经纪人">
            <PeopleSearch ref="peopleSearchRef" v-model="tabAcceptedState.search.brokerIds" multiple />
          </QueryItem>
          <QueryItem label="报备部门">
            <DeptSearch ref="deptSearchRef" v-model="tabAcceptedState.search.deptIds" input-width="410px" multiple />
          </QueryItem>
          <QueryItem label="报备时间">
            <el-date-picker
              v-model="tabAcceptedState.search.workTime"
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
        <template #hide>
          <QueryItem label="受理时间">
            <el-date-picker
              v-model="tabAcceptedState.search.checkTime"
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
      :data="tabAcceptedState.tableData"
      :max-height="tabAcceptedState.maxHeight"
    >
      <el-table-column type="selection" width="50" />
      <el-table-column label="报备楼盘" width="150px">
        <template #default="{ row }">
          <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
            <el-button link type="primary" @click="jumpQuery('newHouseDetail', { id: row.houseId })">{{
              row.houseName
            }}</el-button>
          </template>
          <template v-else>{{ row.houseName }}</template>
        </template>
      </el-table-column>
      <el-table-column prop="watcherName" label="看房人" min-width="100px" />
      <el-table-column prop="watcherTel" label="看房人电话" min-width="120px" />
      <el-table-column prop="brokerInfo" label="报备经纪" min-width="100px" />
      <el-table-column prop="workTime" label="报备时间" />
      <el-table-column prop="checkTime" label="受理时间" />
      <el-table-column prop="acceptStatusName" label="受理结果" min-width="100px" show-overflow-tooltip />
      <el-table-column label="操作" min-width="120" align="center" fixed="right">
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.list_detail]"
            link
            type="primary"
            @click="openDialog('newHouseReportDetailDialog', { ...row, hasOperator: false })"
            >查看详情</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 报备、到访、认购详情 -->
    <NewHouseReportDetailDialog
      v-if="dialog[`newHouseReportDetailDialog`]"
      :id="dialog.row.id"
      title="新房报备受理"
      :version="dialog.row.version"
      type="reportAccept"
      :has-operator="dialog.row.hasOperator"
      @close="closeDialog('newHouseReportDetailDialog')"
      @submit="handleSubmitReportDialog"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>
