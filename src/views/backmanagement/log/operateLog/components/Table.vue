<!--
 * @Author: bowen
 * @Date: 2023-03-03 15:07:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 13:55:59
 * @Description: file content
-->

<script setup lang="ts">
defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
    default: [],
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="operationType" label="类型" />
    <el-table-column prop="logModuleAName" label="模块" />
    <el-table-column prop="logModuleBName" label="二级模块" />
    <el-table-column prop="logModuleCName" label="三级模块" />
    <el-table-column prop="content" label="操作内容" />
    <el-table-column prop="operationTime" label="操作时间" />
    <el-table-column prop="operationUser" label="操作人" />
    <el-table-column prop="operationDept" label="部门" />
  </el-table>
</template>

<style lang="scss" scoped></style>
