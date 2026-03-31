<!--
 * @Description: 罚款审核 Tab已驳回
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 14:59:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 20:48:03
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useTabReject from '@/views/personnel/penalty/penaltyVerify/hook/useTabReject'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  tabState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
} = useTabReject()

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
          <QueryItem label="罚款编号">
            <el-input
              v-model="tabState.search.fineCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="被罚款人">
            <PeopleSearch
              has-format
              v-model="tabState.search.userIdList"
              placeholder="请选择被罚款人"
              @format="(res) => (tabState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="被罚款人部门">
            <DeptSearch
              has-format
              check-strictly
              v-model="tabState.search.deptIdList"
              placeholder="请选择被罚款人部门"
              @format="(res) => (tabState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="交款状态">
            <el-select
              v-model="tabState.search.paymentType"
              placeholder="请选择交款状态"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageFinePaymentStateEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="交款方式">
            <el-select
              v-model="tabState.search.paymentWay"
              placeholder="请选择交款方式"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageFinePaymentWayEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="录入方式">
            <el-select
              v-model="tabState.search.makeWay"
              placeholder="请选择录入方式"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageMakeWayEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="录入人">
            <PeopleSearch
              has-format
              v-model="tabState.search.makeUserIdList"
              placeholder="请选择录入人"
              @format="(res) => (tabState.search.makeUserId = res.id)"
            />
          </QueryItem>

          <QueryItem label="录入日期">
            <el-date-picker
              v-model="tabState.search.makeDateList"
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

          <QueryItem label="审核时间">
            <el-date-picker
              v-model="tabState.search.checkDateList"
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
      <el-table-column label="罚款编号" prop="fineCode" min-width="130" />
      <el-table-column label="被罚款人" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="120" />
      <el-table-column label="身份证号" prop="idCard" min-width="170" />
      <el-table-column label="罚款原因" prop="fineItemName" min-width="100" />
      <el-table-column label="罚款金额" prop="fineSum" min-width="100" />
      <el-table-column label="交款方式" prop="paymentWayName" min-width="100" />
      <el-table-column label="录入人" prop="makeUserName" min-width="100" />
      <el-table-column label="录入时间" prop="makeTime" min-width="160" />
      <el-table-column label="录入方式" prop="makeWayName" min-width="100" />
      <el-table-column label="备注" prop="paymentRemark" min-width="100" />
      <el-table-column label="驳回原因" prop="rejectReason" min-width="100" />
      <el-table-column label="审核人" prop="checkUserName" min-width="100" />
      <el-table-column label="审核时间" prop="checkTime" min-width="160" />
    </el-table>
  </TableBox>
</template>

<style scoped></style>
