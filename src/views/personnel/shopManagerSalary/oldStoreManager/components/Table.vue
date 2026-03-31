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
    <el-table-column label="门店编码" />
    <el-table-column label="门店名称" />
    <el-table-column label="店长姓名" />
    <el-table-column label="老店长编码" />
    <el-table-column label="老店长姓名" />
    <el-table-column label="提成比例(%)" />
    <el-table-column label="审核状态" />
    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary">新增</el-link>
          <el-link type="primary">修改</el-link>
          <el-link type="primary">删除</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
