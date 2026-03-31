<!--
 * @Description: 工资收回审核-Tab已通过
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 19:09:29
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 16:13:27
-->
<script setup lang="ts">
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useTabList from '@/views/personnel/salary/retrieveVerify/hook/useTabList'

const { dialog, openDialog, closeDialog } = useDialog()
const CHECK_STATE = 5
const {
  init,
  enumMap,
  tabState,
  setMaxHeight,
  refresh,
  handleSearch,
  handleReset,
  handleCurrentChange,
  handleSizeChange,
} = useTabList(CHECK_STATE)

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
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="单据编号">
            <el-input
              v-model.trim="tabState.search.code"
              placeholder="请输入单据编号"
            />
          </QueryItem>
          <QueryItem label="人员">
            <PeopleSearch
              has-format
              v-model="tabState.search.userIdList"
              @format="(res) => (tabState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="部门">
            <DeptSearch
              has-format
              v-model="tabState.search.deptIdList"
              :check-strictly="true"
              @format="(res) => (tabState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="制单人">
            <PeopleSearch
              has-format
              v-model="tabState.search.makeUserIdList"
              @format="(res) => (tabState.search.makeUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="单据日期">
            <el-date-picker
              v-model="tabState.search.makeTimes"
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
          <QueryItem label="在职状态">
            <el-select
              v-model="tabState.search.flagDimission"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option label="不限" value="" />
              <el-option label="在职" :value="1" />
              <el-option label="离职" :value="2" />
            </el-select>
          </QueryItem>
          <QueryItem label="审核人">
            <PeopleSearch
              has-format
              v-model="tabState.search.checkUserIdList"
              @format="(res) => (tabState.search.checkUserId = res.id)"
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
      <el-table-column label="单据编号" prop="code" min-width="140" />
      <el-table-column label="人员姓名" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="140" />
      <el-table-column label="身份证号" prop="idCard" min-width="200" />
      <el-table-column label="交款金额" prop="paySum" min-width="100" />
      <el-table-column label="职务" prop="postName" min-width="100" />
      <el-table-column
        label="是否在职"
        prop="flagDimissionName"
        min-width="100"
      />
      <el-table-column
        label="结算方式"
        prop="settleModesName"
        min-width="100"
      />
      <el-table-column label="银行信息" prop="bankMsg" min-width="140" />
      <el-table-column label="流水号" prop="serialNumber" min-width="140" />
      <el-table-column label="备注" prop="remark" min-width="120" />
      <el-table-column label="制单人" prop="makeUserIdName" min-width="120" />
      <el-table-column label="单据时间" prop="makeTime" min-width="160" />
      <el-table-column label="审核人" prop="checkUserName" min-width="120" />
      <el-table-column label="审核时间" prop="checkTime" min-width="160" />
      <el-table-column label="驳回原因" prop="rejectReason" min-width="160" />
    </el-table>
  </TableBox>
</template>

<style lang="scss" scoped></style>
