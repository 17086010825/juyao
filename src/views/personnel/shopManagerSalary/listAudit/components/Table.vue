<!--
 * @Author: bowen
 * @Date: 2023-04-21 14:05:45
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 14:18:36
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
    <el-table-column label="序号" />
    <el-table-column label="清单月份" />
    <el-table-column label="清单类型" />
    <el-table-column label="门店编码" />
    <el-table-column label="门店名称" />
    <el-table-column label="店长名称" />
    <el-table-column label="是否大股东" />
    <el-table-column label="分摊总部费用" />
    <el-table-column label="提成比例(%)" />
    <el-table-column label="二代比例(%)" />
    <el-table-column label="三代比例(%)" />
    <el-table-column label="备注" />

    <el-table-column label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary">通过</el-link>
          <el-link type="primary">驳回</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
