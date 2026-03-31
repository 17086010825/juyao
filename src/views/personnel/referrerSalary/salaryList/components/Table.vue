<!--
 * @Author: bowen
 * @Date: 2023-04-21 15:11:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 13:43:52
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
const emits = defineEmits(['detail'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="a" label="介绍人编码" />
    <el-table-column label="介绍人" />
    <el-table-column label="被介绍人" />
    <el-table-column label="满足条件" />
    <el-table-column label="已经处理" />
    <el-table-column label="付款状态" />
    <el-table-column label="付款时间" />
    <el-table-column label="介绍人工资(元)" />
    <el-table-column label="工资确认" />
    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="emits('detail', row)">详情</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
