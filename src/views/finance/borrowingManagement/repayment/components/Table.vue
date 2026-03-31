<!--
 * @Author: bowen
 * @Date: 2022-09-26 09:40:21
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 13:48:18
 * @Description: 表格
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'

defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits([
  'refresh',
  'handleEdit',
  'handleDelete',
  'handleDetail',
  'handlePay',
  'handleReverse',
  'handleCheck',
])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column
      prop="loanNo"
      label="借条编号"
      min-width="150"
      show-overflow-tooltip
    />
    <el-table-column
      prop="loanUserName"
      label="借款人姓名"
      min-width="100"
      show-overflow-tooltip
    />
    <el-table-column
      prop="loanUserIdCard"
      label="借款人身份证号"
      min-width="170"
      show-overflow-tooltip
    />
    <el-table-column
      prop="loanDept"
      label="借款人部门"
      min-width="150"
      show-overflow-tooltip
    />
    <el-table-column
      prop="repaymentNo"
      label="还款编号"
      min-width="150"
      show-overflow-tooltip
    />
    <el-table-column prop="repaymentDate" label="还款日期" min-width="180" />
    <el-table-column label="还款(元)" align="right" min-width="100">
      <template #default="scope">
        {{ Number(scope.row.repaymentAmount).toFixed(2) }}
      </template>
    </el-table-column>
    <el-table-column
      prop="paymentMethodName"
      label="还款方式"
      min-width="110"
    />
    <el-table-column label="审核状态" min-width="120">
      <template #header>
        <div class="pl10">审核状态</div>
      </template>
      <template #default="scope">
        <dot-status :status="scope.row.checkStatus">{{
          scope.row.checkStatusName
        }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column
      prop="bankMsg"
      label="收款银行"
      min-width="180"
      show-overflow-tooltip
    />
    <el-table-column
      prop="checkUserName"
      label="审核人"
      min-width="120"
      show-overflow-tooltip
    />
    <el-table-column
      prop="checkDept"
      label="审核部门"
      min-width="150"
      show-overflow-tooltip
    />
    <el-table-column prop="checkDate" label="审核时间" min-width="120" />
    <el-table-column prop="name" label="操作" min-width="180" fixed="right">
      <template #default="{ row }">
        <el-button
          v-auth="[row.butPcPerm, PERM.list_detail]"
          link
          type="primary"
          @click="emits('handleDetail', row)"
          >详情</el-button
        >
        <el-button
          v-auth="[row.butPcPerm, PERM.edit]"
          link
          type="primary"
          @click="emits('handleEdit', row)"
          >修改</el-button
        >
        <el-button
          v-auth="[row.butPcPerm, PERM.delete]"
          link
          type="danger"
          @click="emits('handleDelete', row)"
          >删除</el-button
        >
        <el-button
          v-auth="[row.butPcPerm, PERM.flow_adopt]"
          link
          type="success"
          @click="emits('handleCheck', row)"
          >审核</el-button
        >
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
