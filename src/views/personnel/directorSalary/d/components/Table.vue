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
    <el-table-column label="总监姓名" />
    <el-table-column label="战区名称" />
    <el-table-column label="实发工资" />
    <el-table-column label="发放状态" />
    <el-table-column label="发放时间" />
    <el-table-column label="开户行" />
    <el-table-column label="银行卡号" />
    <el-table-column label="持卡人" />
    <el-table-column label="付款账户" />
    <el-table-column label="付款卡号" />
    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary">回执</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
