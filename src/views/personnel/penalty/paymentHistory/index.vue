<!--
 * @Description: 交款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 15:54:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 14:29:54
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import usePaymentHistory from '@/views/personnel/penalty/paymentHistory/hook/usePaymentHistory'
import EditPaymentDialog from '@/views/personnel/penalty/paymentHistory/dialog/EditPaymentDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  refresh,
  paymentState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleRecall,
  handleDelete,
} = usePaymentHistory()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="paymentState.total"
    :current="paymentState.search.current"
    :size="paymentState.search.size"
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
              v-model="paymentState.search.paymentCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="交款人">
            <PeopleSearch
              has-format
              v-model="paymentState.search.userIdList"
              placeholder="请选择交款人"
              @format="(res) => (paymentState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="交款人部门">
            <DeptSearch
              has-format
              v-model="paymentState.search.deptIdList"
              placeholder="请选择被罚款人部门"
              @format="(res) => (paymentState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="状态">
            <el-select
              v-model="paymentState.search.reconciliationState"
              placeholder="请选择交款状态"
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
              v-model="paymentState.search.paymentType"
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
          <QueryItem label="录入人">
            <PeopleSearch
              has-format
              v-model="paymentState.search.makeUserIdList"
              placeholder="请选择录入人"
              @format="(res) => (paymentState.search.makeUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="录入日期">
            <el-date-picker
              v-model="paymentState.search.makeDateList"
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
      :data="paymentState.tableData"
      :max-height="paymentState.maxHeight"
    >
      <el-table-column label="交款编号" prop="paymentCode" min-width="130" />
      <el-table-column label="罚款编号" prop="fineCode" min-width="130" />
      <el-table-column label="交款人" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="120" />
      <el-table-column label="身份证号" prop="idCard" min-width="170" />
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
        min-width="140"
      />
      <el-table-column
        label="金蝶是否记账"
        prop="flagKingdeeTally"
        min-width="110"
      >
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
      <el-table-column
        label="状态"
        prop="flagKingdeeTallyName"
        min-width="100"
      />
      <el-table-column
        label="操作"
        min-width="200"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_revoke]"
            link
            type="primary"
            @click="handleRecall(row)"
            >撤回</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.edit]"
            link
            type="primary"
            @click="openDialog('EditPaymentDialog', row)"
            >修改</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.delete]"
            link
            type="primary"
            @click="handleDelete(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 编辑交款 -->
    <EditPaymentDialog
      v-if="dialog[`EditPaymentDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog(`EditPaymentDialog`)"
      @submit="closeDialog(`EditPaymentDialog`), refresh()"
    />
  </TableBox>
</template>

<style scoped></style>
