<!--
 * @Author: bowen
 * @Date: 2023-04-21 15:11:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 14:32:20
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/auxiliaryModules/appBanner'
import useMessage from '@/hook/useMessage'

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

const { messageBox } = useMessage()

const handlePass = (row) => {
  messageBox('通过', () => {}, 'warning')
}
const handleReject = (row) => {
  messageBox('驳回', () => {}, 'warning')
}
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column label="被介绍人" />
    <el-table-column label="战区" />
    <el-table-column label="分摊工资(元)" />
    <el-table-column label="付款状态" />
    <el-table-column label="确认状态" />
    <el-table-column label="确认人" />
    <el-table-column label="确认时间" />
    <el-table-column label="生成时间" />
    <el-table-column label="付款银行" />
    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="handlePass(row)">通过</el-link>
          <el-link type="primary" @click="handleReject(row)">驳回</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
