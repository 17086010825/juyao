<!--
 * @Author: bowen
 * @Date: 2022-11-14 08:57:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-14 09:06:18
 * @Description: file content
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
const emits = defineEmits([
  'refresh',
  'handleEdit',
  'handleDelete',
  'handleDetail',
  'handlePay',
  'handleReject',
  'handlePassed',
])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column label="报备楼盘" width="150px">
      <template #default="{ row }">
        <el-link type="primary" @click="emits('handleDetail', row)">{{ row.villageName }}</el-link>
      </template>
    </el-table-column>
    <el-table-column prop="regionAreaName" label="客源" width="150px">
      <template #default="{ row }"> {{ row.regionAreaName }}</template>
    </el-table-column>
    <el-table-column prop="createByName" label="看房人" width="160px">
      <template #default="{ row }">{{ row.createByName }} - {{ row.createByDeptName }}</template>
    </el-table-column>
    <el-table-column prop="createTime" label="看房人电话" width="160px" />
    <el-table-column prop="checkTime" label="报备经纪人" width="160px" />
    <el-table-column prop="shelfStatusName" label="报备时间" />

    <el-table-column prop="updateContent" label="受理结果" width="100px" show-overflow-tooltip />

    <el-table-column prop="name" label="操作" min-width="120" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="emits('handlePassed', row)">去受理</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
