<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/auxiliaryModules/appBanner'

defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['refresh'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column label="工资周期" />
    <el-table-column label="总监姓名" />
    <el-table-column label="门店名称" />
    <el-table-column label="业绩时间" />
    <el-table-column label="实收业绩" />
    <el-table-column label="经纪人实收工资" />
    <el-table-column label="累积扣项" />
    <el-table-column label="提成比例" />
    <el-table-column label="提成金额" />
  </el-table>
</template>

<style scoped></style>
