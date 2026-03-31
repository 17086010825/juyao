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
    <el-table-column label="战区名称" />
    <el-table-column label="应发工资" />
    <el-table-column label="本人五险一金" />
    <el-table-column label="上月结转的负工资" />
    <el-table-column label="总监本月店长工资" />
    <el-table-column label="个人经纪人业绩" />
    <el-table-column label="公司扣款" />
    <el-table-column label="实发工资" />
    <el-table-column label="审核状态" />
    <el-table-column label="发放状态" />
    <el-table-column label="发放时间" />
    <el-table-column label="开户行" />
    <el-table-column label="银行卡号" />
    <el-table-column label="持卡人" />
    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary">修改</el-link>
          <el-link type="primary">转卡申请</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
