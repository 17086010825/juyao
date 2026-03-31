<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-02 14:32:07
 * @Description: 表格组件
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
  enumMap: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['refresh', 'handleWithdrawn'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="userName" label="员工名称" />
    <el-table-column prop="checkStatusName" label="审批状态" />
    <el-table-column prop="changeType" label="变动类型">
      <template #default="{ row }">
        {{ enumMap['UserChangeTypeEnum']?.find((i) => row.changeType === i.code).label }}
      </template>
    </el-table-column>
    <el-table-column prop="changeReason" label="变动原因" />
    <el-table-column prop="changeDate" label="申请时间" />
    <el-table-column prop="introducerName" label="入/复职介绍" />
    <el-table-column prop="changeFrontStr" label="变更前" />
    <el-table-column prop="changeAfterStr" label="变更后" />

    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link v-auth="[row.butPcPerm, PERM.flow_revoke]" type="primary" @click="emits('handleWithdrawn', row)">
            撤回
          </el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
