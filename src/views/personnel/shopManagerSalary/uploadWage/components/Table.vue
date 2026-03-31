<!--
 * @Author: bowen
 * @Date: 2023-04-21 14:05:45
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 14:15:42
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
    <el-table-column label="部门缩写" />
    <el-table-column label="部门名称" />
    <el-table-column label="后勤人员的工资" />
    <el-table-column label="办公用品费" />
    <el-table-column label="门店房租" />
    <el-table-column label="兑费" />
    <el-table-column label="装修费" />
    <el-table-column label="五险一金(%)" />
    <el-table-column label="本月份PK扣款经纪人未交扣店长" />
    <el-table-column label="经纪人调店管理业绩提成" />
    <el-table-column label="公司扣除" />

    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary">修改</el-link>
          <el-link type="primary">删除</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
