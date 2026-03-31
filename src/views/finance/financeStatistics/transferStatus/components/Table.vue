<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 10:45:00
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
const emits = defineEmits([
  'refresh',
  'handleEdit',
  'handleDelete',
  'handleDetail',
  'handlePay',
  'handleReverse',
  'handleCheck',
])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="dealCode" min-width="190" label="合同编号">
      <template #default="scope">
        <el-link type="primary" @click="emits('handleDetail', scope.row)">{{ scope.row.dealCode }}</el-link>
      </template>
    </el-table-column>
    <el-table-column prop="signDate" min-width="190" label="合同日期" />
    <el-table-column prop="payMode" min-width="130" label="付款方式" />
    <el-table-column prop="transferStatusName" min-width="120" label="过户状态" />
    <el-table-column prop="transferNodeName" min-width="190" label="进度名称" />
    <el-table-column prop="operator" min-width="140" label="操作人" />
    <el-table-column prop="planDate" min-width="140" label="计划时间" />
    <el-table-column prop="operateDate" min-width="190" label="完成时间" />
    <el-table-column min-width="130" label="评估">
      <template #default="scope">
        <template v-if="scope.row.operateDate">
          <div v-if="scope.row.estimate > 0" style="color: red">超期{{ scope.row.estimate }}天</div>
          <div v-else-if="scope.row.estimate == 0" style="color: green">按时完成</div>
          <div v-else style="color: green">提前{{ Math.abs(scope.row.estimate) }}天</div>
        </template>
        <template v-else>
          <div v-if="scope.row.estimate > 0" style="color: red">已超期{{ scope.row.estimate }}天</div>
          <div v-else style="color: #ff8023">剩余{{ Math.abs(scope.row.estimate) }}天</div>
        </template>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
