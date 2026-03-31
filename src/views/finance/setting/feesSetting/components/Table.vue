<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 10:43:48
 * @Description: 表格组件
-->
<script setup lang="ts">
import { fontListCost } from '@/api/cost'
import { PERM } from '@/directives/permission/Perm'
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})

const emits = defineEmits(['refresh', 'handleEdit', 'handleDelete'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="debitNumber" label="费用编码" width="180" />
    <el-table-column prop="name" label="费用名称" width="180" />
    <el-table-column prop="typeName" label="费用类型" />
    <el-table-column prop="accountTitle" label="会计科目" />
    <el-table-column prop="name" label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-button v-auth="[row.butPcPerm, PERM.edit]" type="primary" link @click="emits('handleEdit', row)"
            >修改</el-button
          >
          <el-button v-auth="[row.butPcPerm, PERM.delete]" link type="danger" @click="emits('handleDelete', row)"
            >删除</el-button
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
