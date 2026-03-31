<!--
 * @Description: 业务审批table
 * @Date: 2023-02-11 15:34:37
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-13 13:05:59
 * @FilePath: \juyao-business\src\views\house\process\components\Table.vue
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import useJump from '@/hook/useJump'
import useEnum from '@/hook/useEnum'
import RejectDialog from '@/components/Reject/RejectDialog.vue'
import { useProcessStore } from '@/views/house/process/store/useProcessStore'
const { adoptReject, processState, onReject, page } = useProcessStore()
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
const { jumpQuery } = useJump()
const { initEnum, enumMap } = useEnum()

initEnum()
</script>
<template>
  <div>
    <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
      <el-table-column
        prop="codeDeal"
        label="房源编号"
        min-width="150"
        fixed="left"
      >
        <template #default="{ row }">
          <el-button
            link
            type="primary"
            @click="jumpQuery('secondHandDetail', { id: row.houseId })"
            >{{ row.codeDeal }}</el-button
          >
        </template>
      </el-table-column>
      <el-table-column
        prop="houseTypeName"
        label="房源类型"
        min-width="150"
        fixed="left"
      />
      <el-table-column
        prop="approvalTypeName"
        label="业务类型"
        min-width="90"
      />
      <el-table-column
        prop="applicantUserName"
        label="申请人"
        min-width="170"
      />
      <el-table-column prop="applicantTime" label="申请时间" min-width="180" />
      <el-table-column
        prop="applicantReason"
        label="申请内容"
        min-width="200"
        show-overflow-tooltip
      />
      <el-table-column
        label="审核人"
        align="right"
        prop="auditUserName"
        width="110"
      />
      <el-table-column min-width="180" prop="auditTime" label="审核时间" />
      <el-table-column label="审核状态" prop="auditState" min-width="90">
        <template #default="{ row }">
          <!-- {{ enumMap['HouseAuditExamineEnum'] }} -->
          <DotStatus
            :options="{
              1: 'wait',
              2: 'wait',
              3: 'complete',
              4: 'fail',
              5: 'fail',
            }"
            :status="row.auditState"
          >
            {{
              enumMap['HouseAuditExamineEnum']?.find(
                (i) => i.code === row.auditState,
              ).label
            }}
          </DotStatus>
        </template>
      </el-table-column>
      <el-table-column
        label="驳回原因"
        prop="rejectReason"
        min-width="160"
        show-overflow-tooltip
      />

      <el-table-column
        prop="name"
        align="left"
        label="操作"
        min-width="220"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_adopt]"
            link
            type="primary"
            @click="adoptReject('adopt', row)"
            >通过</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_reject]"
            link
            type="primary"
            @click="adoptReject('reject', row)"
            >驳回</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <!-- 驳回原因,公用 -->
    <RejectDialog
      :transfer="false"
      v-if="processState.rejectDialog"
      @close="processState.rejectDialog = false"
      @submit="onReject"
    />
  </div>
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
