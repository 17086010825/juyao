<!--
 * @Author: bowen
 * @Date: 2023-04-21 10:23:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 10:34:25
 * @Description: file content
-->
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
    <el-table-column label="提点人" />
    <el-table-column label="门店" />
    <el-table-column label="业绩时间" />
    <el-table-column label="实收业绩" />
    <el-table-column label="经纪人实收工资" />
    <el-table-column label="老店长提成" />
    <el-table-column label="总监提成" />
    <el-table-column label="提成比例" />
    <el-table-column label="提成金额" />
  </el-table>
</template>

<style scoped></style>
