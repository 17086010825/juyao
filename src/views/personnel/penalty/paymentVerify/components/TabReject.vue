<!--
 * @Description: 交款审核 Tab对账失败
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 15:54:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 20:47:32
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useTabReject from '@/views/personnel/penalty/paymentVerify/hook/useTabReject'

const { dialog, openDialog, closeDialog } = useDialog()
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
          <QueryItem label="交款编号">
            <el-input
              v-model="tabState.search.paymentCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="交款人">
            <PeopleSearch
              has-format
              v-model="tabState.search.userIdList"
              placeholder="请选择交款人"
              @format="(res) => (tabState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="交款人部门">
            <DeptSearch
              has-format
              v-model="tabState.search.deptIdList"
              placeholder="请选择交款人部门"
              @format="(res) => (tabState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="状态">
            <el-select
              v-model="tabState.search.reconciliationState"
              placeholder="请选择状态"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageFineReconciliationStateEnum']"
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
          <QueryItem label="对账人">
            <PeopleSearch
              has-format
              v-model="tabState.search.reconciliationUserIdList"
              placeholder="请选择对账人"
              @format="
                (res) => {
                  tabState.search.reconciliationUserId = res.id
                }
              "
            />
          </QueryItem>
          <QueryItem label="对账时间">
            <el-date-picker
              v-model="tabState.search.reconciliationDateList"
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
      <el-table-column label="交款编号" prop="paymentCode" min-width="100" />
      <el-table-column label="罚款编号" prop="fineCode" min-width="100" />
      <el-table-column label="交款人" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="120" />
      <el-table-column label="身份证号" prop="idCard" min-width="100" />
      <el-table-column label="罚款原因" prop="fineItemName" min-width="100" />
      <el-table-column label="罚款金额" prop="fineSum" min-width="100" />
      <el-table-column label="交款时间" prop="paymentTime" min-width="100" />
      <el-table-column label="交款方式" prop="paymentWayName" min-width="100" />
      <el-table-column
        label="流水号/工资条批次号"
        prop="paymentNumber"
        min-width="160"
      />
      <el-table-column
        label="交款银行"
        prop="paymentBankName"
        min-width="100"
      />
      <el-table-column label="金蝶是否记账" min-width="110">
        <template #default="{ row }">{{
          row.flagKingdeeTally === 1 ? '是' : '否'
        }}</template>
      </el-table-column>
      <el-table-column
        label="金蝶记账时间"
        prop="kingdeeTallyTime"
        min-width="110"
      />
      <el-table-column label="备注" prop="paymentRemark" min-width="100" />
      <el-table-column label="状态" prop="paymentTypeName" min-width="100" />
      <el-table-column
        label="对账人"
        prop="reconciliationUserName"
        min-width="100"
      />
      <el-table-column
        label="对账时间"
        prop="reconciliationTime"
        min-width="100"
      />
    </el-table>
  </TableBox>
</template>

<style scoped></style>
