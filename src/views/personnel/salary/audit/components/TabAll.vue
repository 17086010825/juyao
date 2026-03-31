<!--
 * @Description:业绩工资-工资处理审核-全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 13:21:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 11:31:59
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useTabList from '@/views/personnel/salary/audit/hook/useTabList'
import RejectDialog from '@/components/Reject/RejectDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const DEAL_TYPE = null
const {
  init,
  enumMap,
  refresh,
  tabState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handlePass,
} = useTabList(DEAL_TYPE)

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="tabState.total"
    :current="tabState.search.current"
    :size="tabState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="申请人">
            <PeopleSearch
              has-format
              v-model="tabState.search.applyUserIdList"
              placeholder="请选择申请人"
              @format="(res) => (tabState.search.applyUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="申请类型">
            <el-select
              v-model="tabState.search.applyType"
              placeholder="请选择申请类型"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageApplyTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="申请单号">
            <el-input
              v-model="tabState.search.applyCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="申请日期">
            <el-date-picker
              v-model="tabState.search.applyTimes"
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
          <QueryItem label="审核日期">
            <el-date-picker
              v-model="tabState.search.checkDates"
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
          <QueryItem label="审核人">
            <PeopleSearch
              has-format
              v-model="tabState.search.checkUserIdList"
              placeholder="请选择审核人"
              @format="(res) => (tabState.search.checkUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="交易编号">
            <el-input
              v-model="tabState.search.dealCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="业务项目单">
            <el-input
              v-model="tabState.search.businessVoucherCode"
              placeholder="模糊查询"
            />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="tabState.tableData"
      :max-height="tabState.maxHeight"
    >
      <el-table-column label="申请单号" prop="applyCode" min-width="140" />
      <el-table-column label="申请人" prop="applyUserName" min-width="100" />
      <el-table-column
        label="申请人部门"
        prop="applyDeptName"
        min-width="100"
      />
      <el-table-column label="操作金额(元)" prop="operateSum" min-width="110" />
      <el-table-column label="申请类型" prop="applyTypeName" min-width="100" />
      <el-table-column label="申请原因" prop="applyCause" min-width="100" />
      <el-table-column
        label="互转接收人"
        prop="acceptUserName"
        min-width="110"
      />
      <el-table-column
        label="接收人部门"
        prop="acceptDeptName"
        min-width="140"
      />
      <el-table-column
        label="业绩批次号"
        prop="periodPNumber"
        min-width="100"
      />
      <el-table-column label="交易编号" min-width="140">
        <!-- TODO:加跳转 -->
        <template #default="{ row }">
          <el-button link type="primary">{{ row.dealCode }}</el-button>
        </template>
      </el-table-column>
      <el-table-column
        label="业务项目单编号"
        prop="businessVoucherCode"
        min-width="150"
      />
      <el-table-column
        label="工资类型"
        prop="projectTypeName"
        min-width="100"
      />
      <el-table-column label="申请时间" prop="checkTime" min-width="160" />
      <el-table-column label="状态" prop="checkStateName" min-width="100" />
      <el-table-column label="审核人" prop="checkUserName" min-width="100" />
      <el-table-column label="审核时间" prop="checkTime" min-width="160" />
      <el-table-column
        label="操作"
        min-width="150"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_adopt]"
            link
            type="primary"
            @click="handlePass(row)"
            >通过</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_reject]"
            link
            type="primary"
            @click="openDialog('RejectDialog', row)"
            >驳回</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 工资申请审核驳回 -->
    <RejectDialog
      v-if="dialog['RejectDialog']"
      fetch-fn="auditSalaryReject"
      field="rejectMsg"
      :params="{
        recordId: dialog.row.id,
        rejectMsg: '',
        version: dialog.row.version,
      }"
      :text-required="true"
      @close="closeDialog('RejectDialog')"
      @submit="closeDialog('RejectDialog'), refresh()"
    />
  </TableBox>
</template>

<style scoped></style>
