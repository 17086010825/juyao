<!--
 * @Author: bowen
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 21:08:14
 * @Description: file content
-->
<script setup lang="ts">
import { useLogStore } from '@/views/trade/financeTrade/detail/store/useLogStore'
const logStore = useLogStore()
logStore.getList()
</script>

<template>
  <div style="padding: 24px">
    <el-table :data="logStore.list">
      <el-table-column label="序号" type="index" width="100" />
      <el-table-column prop="operationTime" label="时间" />
      <el-table-column prop="operationType" label="类型" />
      <el-table-column prop="operationUser" label="操作人" />
      <el-table-column prop="operationDept" label="操作人部门" />
      <el-table-column prop="content" label="操作内容" />
    </el-table>
  </div>
</template>

<style lang="scss" scoped></style>
