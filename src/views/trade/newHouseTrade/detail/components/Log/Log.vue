<!--
 * @Author: bowen
 * @Date: 2023-02-20 10:20:35
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 21:07:44
 * @Description: 日志
-->
<script setup lang="ts">
import { useLogStore } from '@/views/trade/newHouseTrade/detail/store/useLogStore'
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
