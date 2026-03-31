<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-03 14:31:47
 * @Description: 表格组件
-->
<script setup lang="ts">
import DotStatusVue from '@/components/DotStatus/index.vue'
import TimeLineVue from '@/components/TimeLine/TimeLine.vue'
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
const emits = defineEmits(['refresh', 'handlePass', 'handleReject'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="userNick" label="员工名称" />
    <el-table-column prop="checkStatusName" label="审批状态">
      <template #default="{ row }">
        <!-- <DotStatusVue
                      :status="row.checkStatus"
                      :options="{
                        0: 'wait',
                        1: 'complete',
                        2: 'fail',
                      }"
                      >{{ row.checkStatusName }}</DotStatusVue
                    > -->
        <el-popover effect="dark" trigger="hover" placement="bottom" width="auto">
          <template #default>
            <TimeLineVue :data="row.checkStatuss" />
          </template>
          <template #reference>
            <DotStatusVue :options="{
              0: 'wait',
              1: 'complete',
              2: 'fail',
            }" :status="row.checkStatus" style="cursor: pointer">{{ row.checkStatusName }}</DotStatusVue>
          </template>
        </el-popover>
      </template>
    </el-table-column>
    <el-table-column prop="changeType" label="变动类型">
      <template #default="{ row }">
        {{ enumMap['UserChangeTypeEnum']?.find((i) => row.changeType === i.code).label }}
      </template>
    </el-table-column>
    <el-table-column prop="changeReason" label="变动原因" />
    <el-table-column prop="createTime" label="申请时间" min-width="120" />
    <el-table-column v-slot="{ row }" prop="introducerName" label="入/复职介绍">{{
      row.introducerName || '-'
    }}</el-table-column>
    <el-table-column v-slot="{ row }" prop="changeFrontStr" label="变更前" min-width="140" show-overflow-tooltip>{{
      row.changeFrontStr || '-'
    }}</el-table-column>
    <el-table-column v-slot="{ row }" prop="changeAfterStr" label="变更后" min-width="140" show-overflow-tooltip>{{
      row.changeAfterStr || '-'
    }}</el-table-column>

    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link v-auth="[row.butPcPerm, PERM.flow_adopt]" type="primary" @click="emits('handlePass', row)">
            通过
          </el-link>

          <el-link v-auth="[row.butPcPerm, PERM.flow_reject]" type="primary" @click="emits('handleReject', row)">
            驳回
          </el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
