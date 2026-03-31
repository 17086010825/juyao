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
    <el-table-column label="员工部门" />
    <el-table-column label="员工姓名" />
    <el-table-column label="身份证号" />
    <el-table-column label="工资条批次" />
    <el-table-column label="实发工资" />
    <el-table-column label="发放状态" />
    <el-table-column label="发放时间" />
    <el-table-column label="职务名称" />
    <el-table-column label="是否在职" />
    <el-table-column label="持卡人" />
    <el-table-column label="开户行" />
    <el-table-column label="银行卡号" />
    <el-table-column label="付款账户" />
    <el-table-column label="付款卡号" />
  </el-table>
</template>

<style scoped></style>
