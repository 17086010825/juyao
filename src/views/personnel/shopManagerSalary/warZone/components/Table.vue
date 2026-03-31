<!--
 * @Author: bowen
 * @Date: 2023-04-21 15:11:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 15:22:22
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
    <el-table-column type="selection" width="50" reserve-selection />
    <el-table-column label="战区名称" />
    <el-table-column label="门店名称" />
    <el-table-column label="所属部门" />
    <el-table-column label="部门负责人" />

    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary">删除</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
