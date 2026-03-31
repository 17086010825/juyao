<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-06 14:19:44
 * @Description: 表格组件
-->
<script setup lang="ts">
import DotStatusVue from '@/components/DotStatus/index.vue'
import useEnum from '@/hook/useEnum'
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
  'handleApplication',
  'handleWithdrawalOfApplication',
  'handleDelete',
  'handleDetail',
])

const { enumMap, initEnum } = useEnum()
initEnum()
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="villageName" label="申请楼盘">
      <template #default="{ row }">
        <el-link type="primary" @click="emits('handleDetail', row)">{{ row.villageName }}</el-link>
      </template>
    </el-table-column>
    <el-table-column prop="areaName" label="所在区域" />
    <el-table-column prop="createTime" label="申请时间" />
    <el-table-column prop="checkStatus" label="状态">
      <template #default="{ row }">
        <DotStatusVue
          :status="row.checkStatus"
          :options="{
            3: 'complete',
            4: 'fail',
            5: 'info',
            6: 'wait',
          }"
        >
          {{ (enumMap['HouseNewCheckEnum'] || []).filter((i) => i.code === row.checkStatus)[0]?.label }}
        </DotStatusVue>
      </template>
    </el-table-column>
    <el-table-column prop="rejectReason" label="驳回原因" />
    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link v-auth="[row.butPcPerm, PERM.submit]" type="primary" @click="emits('handleApplication', row)"
            >提交申请</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.flow_revoke]"
            type="primary"
            @click="emits('handleWithdrawalOfApplication', row)"
            >撤销申请</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.delete]" type="primary" @click="emits('handleDelete', row)"
            >删除</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
