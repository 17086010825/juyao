<!--
 * @Author: bowen
 * @Date: 2023-01-18 11:04:17
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:02:14
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'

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
const emits = defineEmits(['handleConfiguration'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="moduleName" label="模块" />
    <el-table-column prop="formName" label="表单名称" />
    <el-table-column prop="updateByName" label="操作人" />
    <el-table-column prop="updateTime" label="操作时间" />

    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.configure]"
            type="primary"
            @click="emits('handleConfiguration', row)"
            >配置</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
