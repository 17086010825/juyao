<!--
 * @Description: 到访审核-已拒绝Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-04 15:34:21
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 13:56:52
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import useTabRejected from '@/views/house/newHouse/visitAudit/hook/useTabRejected'
import NewHouseReportDetailDialog from '@/views/house/newHouse/reportAcceptance/modal/NewHouseReportDetailDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const { tabRejectedState, setMaxHeight, getList, handleSearch, handleReset, handleCurrentChange, handleSizeChange } =
  useTabRejected()

// 经纪人
watch(
  () => tabRejectedState.search.brokerIds,
  (nVal) => {
    tabRejectedState.search.brokerId = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)

// 部门
watch(
  () => tabRejectedState.search.deptIds,
  (nVal) => {
    tabRejectedState.search.deptId = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)

const handleSubmitReportDialog = () => {
  closeDialog('newHouseReportDetailDialog')
  getList()
}

const init = () => {
  getList()
}

init()
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="tabRejectedState.total"
    :current="tabRejectedState.search.current"
    :size="tabRejectedState.search.size"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="报备楼盘">
            <el-input v-model.trim="tabRejectedState.search.houseName" placeholder="楼盘名称模糊查询" />
          </QueryItem>
          <QueryItem label="看房人">
            <el-input v-model.trim="tabRejectedState.search.watcherInfo" placeholder="客看房人姓名或电话" />
          </QueryItem>
          <QueryItem label="到访经纪人">
            <PeopleSearch ref="peopleSearchRef" v-model="tabRejectedState.search.brokerIds" multiple />
          </QueryItem>
          <QueryItem label="到访部门">
            <DeptSearch ref="deptSearchRef" v-model="tabRejectedState.search.deptIds" multiple />
          </QueryItem>
          <QueryItem label="到访时间">
            <el-date-picker
              v-model="tabRejectedState.search.workTime"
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
          <QueryItem label="审核时间">
            <el-date-picker
              v-model="tabRejectedState.search.checkTime"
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
      :data="tabRejectedState.tableData"
      :max-height="tabRejectedState.maxHeight"
    >
      <el-table-column label="报备楼盘" width="150px">
        <template #default="{ row }">
          <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
            <el-button link type="primary" @click="jumpQuery('newHouseDetail', { id: row.id })">{{
              row.houseName
            }}</el-button>
          </template>
          <template v-else>{{ row.houseName }}</template>
        </template>
      </el-table-column>
      <el-table-column prop="watcherName" label="看房人" min-width="100px" />
      <el-table-column prop="watcherTel" label="看房人电话" min-width="120px" />
      <el-table-column prop="brokerInfo" label="报备经纪人" min-width="100px" />
      <el-table-column prop="visitTime" label="到访时间" />
      <el-table-column prop="checkTime" label="审核时间" />
      <el-table-column prop="checkStatusName" label="审核状态" min-width="100px" show-overflow-tooltip />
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
      title="新房业务信息"
      type="visitVerify"
      :version="dialog.row.version"
      :has-operator="dialog.row.hasOperator"
      @close="closeDialog('newHouseReportDetailDialog')"
      @submit="handleSubmitReportDialog"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>
