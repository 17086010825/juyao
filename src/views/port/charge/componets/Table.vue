<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-20 10:27:20
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-05 10:36:32
 * @FilePath: \juyao-business\src\views\port\charge\componets\Table.vue
 * @Description: 收费管理-table
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import { useState, useTable } from '../hooks'
const props = defineProps({
  maxHeight: Number,
  tableData: Array,
  chargeTypeList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['chargeClick', 'onReject', 'changeStatus', 'handleCurrentChange'])
watchEffect(() => {
  console.log('🚀 ~ file: Table.vue:26 ~ watchEffect ~ chargeTypeList', props.chargeTypeList)
})
</script>
<template>
  <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="applyCode" label="申请编号" min-width="150" fixed="left" />
    <el-table-column prop="chargeNo" label="收费编号" min-width="150" fixed="left" />
    <el-table-column prop="deductionUserName" label="扣款人" min-width="90" show-overflow-tooltip />
    <el-table-column prop="deductionUserIdCard" label="身份证号" min-width="170" />
    <el-table-column prop="deductionDeptName" label="扣款人部门" min-width="150" show-overflow-tooltip />
    <el-table-column prop="applyVerifyDate" label="申请续费时间" min-width="160" />
    <el-table-column label="申请金额(元)" align="right" width="110">
      <template #default="scope">
        {{ scope.row.applyVerifyAmount ? scope.row.applyVerifyAmount : 0.0 }}
      </template>
    </el-table-column>
    <el-table-column min-width="100" label="是否收款">
      <template #default="{ row }">
        <dot-status :options="{ 1: 'complete', 0: 'fail' }" :status="row.chargeCheck">{{
          row.chargeCheck ? '已收款' : '未收款 '
        }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column label="收款银行" min-width="160" show-overflow-tooltip>
      <template #default="{ row }">{{ row.bankInfo || '-' }}</template>
    </el-table-column>
    <el-table-column label="收费时间" min-width="100">
      <template #default="{ row }">{{ row.chargeDate || '-' }}</template>
    </el-table-column>
    <el-table-column prop="chargeType" label="收费类型" min-width="100">
      <template #default="{ row }">
        {{ chargeTypeList?.find((e) => e.code === row.chargeType)?.label }}
      </template>
    </el-table-column>
    <el-table-column min-width="100" label="审核状态">
      <template #default="{ row }">
        <dot-status :status="row.checkStatus">{{ row.checkStatusName }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column label="审核人" min-width="90">
      <template #default="{ row }">{{ row.checkUserName || '-' }}</template>
    </el-table-column>
    <el-table-column label="审核部门" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">{{ row.checkDept || '-' }}</template>
    </el-table-column>
    <el-table-column label="审核时间" min-width="170">
      <template #default="{ row }">{{ row.checkDate || '-' }}</template>
    </el-table-column>
    <el-table-column prop="portBind" label="绑定账号" min-width="130" />
    <el-table-column prop="souFunId" label="搜房id" min-width="130">
      <template #default="{ row }">
        {{ row.souFunId || row.souFunid || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="portCode" label="端口代码" min-width="100" />
    <el-table-column prop="portName" label="端口名称" min-width="180" show-overflow-tooltip />
    <el-table-column prop="portSupplierName" label="供应商" min-width="100" />
    <el-table-column prop="remarks" label="备注" min-width="170" show-overflow-tooltip>
      <template #default="{ row }">{{ row.remarks || '-' }}</template>
    </el-table-column>
    <el-table-column prop="name" align="left" label="操作" min-width="220" fixed="right">
      <template #default="{ row }">
        <!-- 只有收费类型是'现金'的才有收费、审核、反审核 -->
        <div v-if="row.chargeType === 0" class="btn-text-box">
          <el-link v-auth="[row.butPcPerm, PERM.flow_reject]" type="primary" @click="emit('onReject', row)">驳回</el-link>
          <el-link v-auth="[row.butPcPerm, PERM.flow_reject]" type="primary"
            @click="emit('chargeClick', row)">收费</el-link>
          <el-link v-auth="[row.butPcPerm, PERM.flow_adopt]" type="primary"
            @click="emit('changeStatus', row, 'check')">审核</el-link>
          <el-link v-auth="[row.butPcPerm, PERM.flow_no_check]" type="primary"
            @click="emit('changeStatus', row, 'reverse')">反审核</el-link>
        </div>
        <div v-else>-</div>
      </template>
    </el-table-column>
  </el-table>
</template>
<style lang="scss" scoped>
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
