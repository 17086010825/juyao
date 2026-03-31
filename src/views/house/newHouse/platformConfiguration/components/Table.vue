<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-11 13:05:50
 * @Description: 表格组件
-->
<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['handleDelete'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="configurationName" label="平台名称" />
    <el-table-column prop="remark" label="备注" />
    <el-table-column label="操作" min-width="140">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="emits('handleDelete', row)">删除</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
