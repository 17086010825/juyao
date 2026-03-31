<!--
 * @Author: bowen
 * @Date: 2022-09-26 09:40:21
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 13:47:47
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
  selected: {
    type: Boolean,
    default: false,
  },
})
const emits = defineEmits([
  'handleDestroy',
  'refresh',
  'handleEdit',
  'handleDelete',
  'handleDetail',
  'handlePay',
  'handleReverse',
  'handleCheck',
  'handleRowClick',
])
</script>

<template>
  <el-table
    :data="data"
    :style="{ height: maxHeight + 'px' }"
    :highlight-current-row="selected"
    @current-change="(v) => emits('handleRowClick', v)"
  >
    <el-table-column prop="loanNo" label="借条编号" min-width="150" show-overflow-tooltip />
    <el-table-column prop="loanUserName" label="姓名" min-width="100" show-overflow-tooltip />
    <el-table-column prop="loanUserCardId" label="身份证号" min-width="170" show-overflow-tooltip />
    <el-table-column prop="loanDate" label="借款日期" min-width="120" />
    <el-table-column prop="loanDeptName" label="门店名称" min-width="150" show-overflow-tooltip />
    <el-table-column label="审核状态" min-width="110">
      <template #header>
        <div class="pl10">审核状态</div>
      </template>
      <template #default="scope">
        <dot-status :status="scope.row.checkStatus">{{ scope.row.checkStatusName }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column label="借款(元)" align="right" min-width="120">
      <template #default="scope">
        {{ scope.row.loanAmount }}
      </template>
    </el-table-column>
    <el-table-column label="已还款(元)" align="right" min-width="120">
      <template #default="scope">
        {{ scope.row.paymentAmount }}
      </template>
    </el-table-column>
    <el-table-column label="欠款金额(元)" align="right" min-width="130">
      <template #default="scope">
        {{ scope.row.owedAmount }}
      </template>
    </el-table-column>
    <el-table-column prop="paymentMethodName" label="还款方式" min-width="130" align="center" />
    <el-table-column min-width="120">
      <template #header>
        <div class="pl10">还款状态</div>
      </template>
      <template #default="scope">
        <dot-status :options="{ 1: 'wait', 2: 'wait', 3: 'complete' }" :status="scope.row.paymentStatus">{{
          scope.row.paymentStatusName
        }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column prop="checkUserName" label="审核人" min-width="100" show-overflow-tooltip />
    <el-table-column prop="checkDept" label="审核部门" min-width="150" show-overflow-tooltip />
    <el-table-column prop="checkDate" label="审核时间" min-width="120" />
    <el-table-column min-width="120">
      <template #header>
        <div class="pl10">付款状态</div>
      </template>
      <template #default="scope">
        <dot-status :options="{ 1: 'wait', 2: 'complete' }" :status="scope.row.payStatus">{{
          scope.row.payStatusName
        }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column label="付款人" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">
        <template v-if="row.payParee">{{ row.payDept }}-{{ row.payParee }}</template>
        <template v-else>-</template>
      </template>
    </el-table-column>
    <el-table-column label="制单人" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">
        <template v-if="row.createByName">{{ row.createDept }}-{{ row.createByName }}</template>
        <template v-else>-</template>
      </template>
    </el-table-column>
    <el-table-column prop="bankInfo" label="银行信息" min-width="160" show-overflow-tooltip />
    <el-table-column v-if="!selected" prop="name" align="center" label="操作" min-width="330" fixed="right">
      <template #default="{ row }">
        <el-button v-auth="[row.butPcPerm, PERM.edit]" link type="primary" @click="emits('handleEdit', row)"
          >修改</el-button
        >
        <el-button v-auth="[row.butPcPerm, PERM.delete]" link type="danger" @click="emits('handleDelete', row)"
          >删除</el-button
        >
        <el-button v-auth="[row.butPcPerm, PERM.destroy]" link type="danger" @click="emits('handleDestroy', row)"
          >作废</el-button
        >
        <el-button v-auth="[row.butPcPerm, PERM.flow_adopt]" link type="success" @click="emits('handleCheck', row)"
          >审核</el-button
        >
        <el-button v-auth="[row.butPcPerm, PERM.flow_no_check]" link type="warning" @click="emits('handleReverse', row)"
          >反审核</el-button
        >
        <el-button v-auth="[row.butPcPerm, PERM.pay]" link type="success" @click="emits('handlePay', row)"
          >付款</el-button
        >
        <el-button v-auth="[row.butPcPerm, PERM.list_detail]" link type="primary" @click="emits('handleDetail', row)"
          >详情</el-button
        >
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>
