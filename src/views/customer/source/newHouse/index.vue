<!--
 * @Description: 新房业务记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 11:23:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-29 16:35:59
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import ReportRuleDialog from '@/views/customer/source/management/dialog/ReportRuleDialog.vue'
import ReportDialog from '@/views/customer/source/management/dialog/ReportDialog.vue'
import HistoryDetailDialog from '@/views/customer/source/newHouse/dialog/HistoryDetailDialog.vue'
import ConfirmVisitDialog from '@/views/customer/source/newHouse/dialog/ConfirmVisitDialog.vue'
import SubscribeDialog from '@/views/customer/source/newHouse/dialog/SubscribeDialog.vue'
import { useHistoryStore } from '@/views/customer/source/newHouse/store/useHistoryStore'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import { shortcuts } from '@/utils/utils'
import useLocation from '@/hook/useLocation'

const { params } = useLocation()
const { dialog, openDialog, closeDialog } = useDialog()
const { jumpQuery } = useJump()
const emits = defineEmits(['close'])

const {
  enumMap,
  columnList,
  historyState,
  initEnums,
  initColumns,
  setMaxHeight,
  getList,
  requestColumnsChange,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  handleRevoke,
  handleDelete,
  handleWaive,
  handleSortChange,
} = useHistoryStore()

const handleEdit = (row: CustomerType.TableRow) => {
  switch (row.auditStatus) {
    // 编辑报备信息
    case 1:
    case 2:
    case 3:
    case 5:
    case 6:
    case 7:
      openDialog('reportDialog', { ...row, type: 'edit' })
      break
    // 编辑到访
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
    case 13:
    case 14:
      openDialog('confirmVisitDialog', { ...row, type: 'edit' })
      break
    // 编辑认购
    case 15:
    case 16:
    case 17:
    case 18:
    case 19:
      openDialog('subscribeDialog', { ...row, type: 'edit' })
      break
    // 成交
    case 20:
      openDialog('reportDialog', row)
      break
  }
}

const handleConfirmVisitSubmit = () => {
  closeDialog('confirmVisitDialog')
  getList()
}

const handleSubmitReportDialog = () => {
  closeDialog('reportDialog')
  getList()
}

const handleSubmitSubscribeDialog = () => {
  closeDialog('subscribeDialog')
  getList()
}

const init = () => {
  initEnums()
  initColumns()

  console.log('params.demandId::::::::::', params.demandId)
  console.log(
    `%c historyState.search:`,
    `background: #222; color: #bada55`,
    historyState.search,
  )

  // // 需求id
  // if (params.demandId) {
  //   historyState.search.demandId = params.demandId
  // }
  historyState.search.demandId = params.demandId || null
  getList()
}
init()

watch(
  () => historyState.search.reportBrokerIds,
  (nVal) => {
    historyState.search.reportBrokerId =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)
</script>

<template>
  <div class="new-house-history-container">
    <TableBox
      :total="historyState.total"
      :current="historyState.search.current"
      :size="historyState.search.size"
      :columns="columnList"
      content-padding="0"
      add-btn-name="新增"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="楼盘">
              <el-input
                v-model.trim="historyState.search.houseName"
                placeholder="楼盘名称模糊搜索"
              />
            </QueryItem>
            <QueryItem label="客源">
              <el-input
                v-model.trim="historyState.search.guestInfo"
                placeholder="客源名称或电话模糊搜索"
              />
            </QueryItem>
            <QueryItem label="看房人">
              <el-input
                v-model.trim="historyState.search.watcherInfo"
                placeholder="看房人或电话模糊搜索"
              />
            </QueryItem>
            <QueryItem label="经纪人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="historyState.search.reportBrokerIds"
                multiple
              />
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                v-model="historyState.search.auditStatus"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['AuditStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="时间">
              <div class="date-select-wrap">
                <el-select
                  v-model="historyState.search.workStatus"
                  style="width: 150px"
                >
                  <el-option label="报备时间" :value="1" />
                  <el-option label="到访时间" :value="2" />
                  <el-option label="认购时间" :value="3" />
                </el-select>
                <el-date-picker
                  v-model="historyState.search.workTime"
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
              </div>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="historyState.tableData"
        :max-height="historyState.maxHeight"
        @sort-change="handleSortChange"
      >
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
          :sortable="item.flagSort ? 'custom' : false"
          :fixed="item.fixed !== 'none' ? item.fixed : false"
          :align="item.position"
        >
          <!-- 报备楼盘 -->
          <template v-if="item.fieldName === 'houseName'" #default="{ row }">
            <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('newHouseDetail', { id: row.workHouseId })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 客源详情 -->
          <template
            v-else-if="item.fieldName === 'guestName'"
            #default="{ row }"
          >
            <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('customerDetail', { guestId: row.guestId })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="100"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.list_detail]"
              link
              type="primary"
              @click="openDialog('historyDetailDialog', row)"
              >查看详情</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.see_rules]"
              link
              type="primary"
              @click="openDialog('reportRuleDialog', row)"
              >查看规则</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.recall]"
              link
              type="primary"
              @click="handleRevoke(row)"
              >撤回</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="handleEdit(row)"
              >编辑</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.delete]"
              link
              type="primary"
              @click="handleDelete(row)"
              >删除</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.visit]"
              link
              type="primary"
              @click="
                openDialog('confirmVisitDialog', { ...row, type: 'confirm' })
              "
              >确认到访</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.give_up_visit]"
              link
              type="primary"
              @click="handleWaive(row)"
              >放弃到访</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.subscription]"
              link
              type="primary"
              @click="openDialog('subscribeDialog', { ...row, type: 'add' })"
              >认购</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 查看详情 -->
    <HistoryDetailDialog
      v-if="dialog[`historyDetailDialog`]"
      :id="dialog.row.id"
      @close="closeDialog('historyDetailDialog')"
    />

    <!-- 查看报备规则 -->
    <ReportRuleDialog
      v-if="dialog[`reportRuleDialog`]"
      :record-id="dialog.row.id"
      @close="closeDialog('reportRuleDialog')"
    />

    <!-- 编辑报备 -->
    <ReportDialog
      v-if="dialog[`reportDialog`]"
      type="new-house-edit"
      :list-id="dialog.row.id"
      :house-id="dialog.row.workHouseId"
      @close="closeDialog('reportDialog')"
      @submit="handleSubmitReportDialog"
    />

    <!-- 确认到访&编辑到访 -->
    <ConfirmVisitDialog
      v-if="dialog[`confirmVisitDialog`]"
      :task-id="dialog.row.id"
      :house-name="dialog.row.houseName"
      :type="dialog.row.type"
      :report-time="dialog.row.workTime"
      @close="closeDialog('confirmVisitDialog')"
      @submit="handleConfirmVisitSubmit"
    />

    <!-- 认购 -->
    <SubscribeDialog
      v-if="dialog[`subscribeDialog`]"
      :task-id="dialog.row.id"
      :house-id="dialog.row.workHouseId"
      :type="dialog.row.type"
      @close="closeDialog('subscribeDialog')"
      @submit="handleSubmitSubscribeDialog"
    />
  </div>
</template>

<style lang="scss" scoped>
.new-house-history-container {
  .date-select-wrap {
    display: flex;
    justify-content: flex-start;
    align-content: center;
  }
}
</style>
