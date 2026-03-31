<!--
 * @Author: bowen
 * @Date: 2022-09-14 16:25:15
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-13 08:43:58
 * @Description: 表格
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
defineProps({
  tableData: {
    type: Object,
    default: () => {
      return []
    },
  },
  maxHeight: Number,
  isCheckPage: Boolean, // 是否是端口审核页面
})
const emits = defineEmits([
  'handleEdit',
  'handleDelete',
  'handleDetails',
  'handleCheck',
  'handleReverse',
  'handleReject',
])
</script>

<template>
  <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
    <el-table-column fixed prop="userName" label="用户姓名" min-width="120" />
    <el-table-column fixed prop="userDeptName" label="用户部门" min-width="150" show-overflow-tooltip />
    <el-table-column prop="applyVerifyDate" label="申请日期" min-width="170" />
    <el-table-column prop="deductionTypeName" label="扣款类型" min-width="110">
      <template #default="{ row }">
        <template v-if="row.warrantUserName && row.deductionType === 1">
          <span>{{ row.deductionTypeName }} <strong class="warrant-text">[担保]</strong></span>
        </template>
        <span v-else>{{ row.deductionTypeName }}</span>
      </template>
    </el-table-column>
    <el-table-column label="扣款人" min-width="120">
      <template #default="{ row }">
        {{ row.deductionType === 0 ? '-' : row.deductionUserName }}
      </template>
    </el-table-column>
    <el-table-column label="扣款人部门" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">{{ row.deductionType === 0 ? '-' : row.deductionUserDept }}</template>
    </el-table-column>
    <el-table-column label="审核状态" min-width="100">
      <template #header>
        <div class="pl10">审核状态</div>
      </template>
      <template #default="scope">
        <DotStatus
          :options="{
            1: 'wait',
            2: 'wait',
            3: 'complete',
            4: 'fail',
            5: 'fail',
          }"
          :status="scope.row.checkStatus"
          >{{ scope.row.checkStatusName }}</DotStatus
        >
      </template>
    </el-table-column>
    <el-table-column prop="applyCode" label="申请编号" min-width="150" />
    <el-table-column prop="userIdCard" label="身份证号" min-width="170" show-overflow-tooltip />
    <el-table-column prop="portName" label="端口名称" min-width="300" show-overflow-tooltip />
    <el-table-column prop="portCode" label="端口代码" min-width="90" />
    <el-table-column label="单价(元)" align="right" width="100">
      <template #default="scope">
        {{ scope.row.portAmount }}
      </template>
    </el-table-column>
    <el-table-column prop="portSupplierName" label="供应商" min-width="90" show-overflow-tooltip />
    <el-table-column label="搜房id" min-width="100" show-overflow-tooltip>
      <template #default="{ row }">
        {{ row.souFunId || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="portBind" label="绑定账号" min-width="120" show-overflow-tooltip />
    <el-table-column prop="portPhone" label="绑定手机号" min-width="120" show-overflow-tooltip />
    <el-table-column prop="applyVerifyCheck" label="是否交款" min-width="100">
      <template #default="{ row }">
        <DotStatus :options="{ 0: 'fail', 1: 'complete' }" :status="row.applyVerifyCheck">
          {{ row.applyVerifyCheck === 0 ? '未交款' : '已交款' }}
        </DotStatus>
      </template>
    </el-table-column>
    <el-table-column v-if="isCheckPage" prop="fractureRemind" label="是否折单" min-width="100">
      <template #default="{ row }">
        <DotStatus :options="{ 0: 'fail', 1: 'complete' }" :status="row.fractureRemind">
          {{ row.fractureRemind === 0 ? '否' : '是' }}
        </DotStatus>
      </template>
    </el-table-column>

    <el-table-column label="驳回原因" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">
        {{ row.examineReasons || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="checkUserName" label="审核人" min-width="90" show-overflow-tooltip>
      <template #default="{ row }">
        {{ row.checkUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="checkDept" label="审核部门" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">
        {{ row.checkDept || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="checkDate" label="审核日期" min-width="170">
      <template #default="{ row }">
        {{ row.checkDate || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="remarks" label="备注" min-width="150" show-overflow-tooltip>
      <template #default="{ row }">{{ row.remarks || '-' }}</template>
    </el-table-column>
    <el-table-column label="确认人" min-width="90">
      <template #default="{ row }">
        {{ row.warrantUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column min-width="100">
      <template #header>
        <span style="padding-left: 10px">确认状态</span>
      </template>
      <template #default="{ row }">
        <DotStatus
          :options="{
            1: 'wait',
            2: 'complete',
            3: 'fail',
            4: 'complete',
          }"
          :status="row.warrantExamineStatus"
        >
          {{ row.warrantExamineStatusName }}
        </DotStatus>
      </template>
    </el-table-column>
    <el-table-column label="确认时间" min-width="160">
      <template #default="{ row }">
        {{ row.warrantExamineDate || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="name" align="left" label="操作" min-width="200" fixed="right">
      <template #default="{ row }">
        <div class="btn-text-box">
          <template v-if="!isCheckPage && [2, 5].includes(row.checkStatus)">
            <el-button v-auth="[row.butPcPerm, PERM.edit]" link type="primary" @click="emits('handleEdit', row)"
              >修改</el-button
            >
            <el-button link type="primary" @click="emits('handleDelete', row)">作废</el-button>
          </template>
          <template v-if="isCheckPage">
            <el-button v-auth="[row.butPcPerm, PERM.flow_adopt]" link @click="emits('handleCheck', row.id)"
              >审核</el-button
            >
            <el-button v-auth="[row.butPcPerm, PERM.flow_reject]" link @click="emits('handleReject', row.id)"
              >驳回</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.flow_no_check]"
              link
              type="primary"
              @click="emits('handleReverse', row.id)"
              >反审核</el-button
            >
          </template>
          <el-button type="primary" link @click="emits('handleDetails', row.id)">详情</el-button>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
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
