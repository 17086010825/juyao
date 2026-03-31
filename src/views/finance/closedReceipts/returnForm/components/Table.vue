<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 15:09:59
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
const emits = defineEmits(['refresh', 'handleEdit', 'handleDelete', 'handleReverse', 'handleCheck'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column label="单据日期" min-width="150">
      <template #default="scope">
        {{ scope.row.returnDate || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="收款单编号" min-width="190">
      <template #default="scope">
        {{ scope.row.sealCode || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="返还单编号" min-width="190">
      <template #default="scope">
        {{ scope.row.returnCode || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="房源名称" min-width="180">
      <template #default="scope">
        {{ scope.row.houseName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="房源编号" min-width="180">
      <template #default="scope">
        {{ scope.row.houseCode || '-' }}
      </template>
    </el-table-column>
    <!-- <el-table-column label="封盘编号" min-width="180">
          <template #default="scope">
            {{ scope.row.sealUserName || "-" }}
          </template>
        </el-table-column> -->
    <el-table-column label="封盘人" min-width="180">
      <template #default="scope">
        {{ scope.row.sealUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="封盘人部门" min-width="190">
      <template #default="scope">
        {{ scope.row.sealDept || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="封盘金额(元)" min-width="180">
      <template #default="scope">
        {{ scope.row.sealAmount || '-' }}
      </template>
    </el-table-column>

    <el-table-column label="返还金额(元)" min-width="180">
      <template #default="scope">
        {{ scope.row.returnAmount || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="返还人名称" min-width="180">
      <template #default="scope">
        {{ scope.row.returnUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="返还人部门" min-width="190">
      <template #default="scope">
        {{ scope.row.returnDept || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="返还类型" min-width="180">
      <template #default="scope">
        {{ scope.row.returnTypeName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="返还方式" min-width="180">
      <template #default="scope">
        {{ scope.row.returnModeName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="取消类型" min-width="180">
      <template #default="scope">
        {{ scope.row.cancelTypeName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核状态" min-width="180">
      <template #default="scope">
        {{ scope.row.checkStatusName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核人名称" min-width="180">
      <template #default="scope">
        {{ scope.row.checkUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核人部门" min-width="190">
      <template #default="scope">
        {{ scope.row.checkDept || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核时间" min-width="180">
      <template #default="scope">
        {{ scope.row.checkDate || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="记账时间" min-width="180">
      <template #default="scope">
        {{ scope.row.account || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="备注" min-width="180">
      <template #default="scope">
        {{ scope.row.remark || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="name" label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="emits('handleEdit', row)">修改</el-link>
          <el-link type="primary" @click="emits('handleDelete', row.id)">作废</el-link>
          <el-link type="primary" @click="emits('handleCheck', row.id)">审核</el-link>

          <el-link type="primary" @click="emits('handleReverse', row)">反审核</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
