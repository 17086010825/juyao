<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 14:47:30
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
    <el-table-column label="单据编号" min-width="200">
      <template #default="scope">
        {{ scope.row.sealCode || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="单据日期" min-width="150">
      <template #default="scope">
        {{ scope.row.sealDate || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="封盘人名称" min-width="130">
      <template #default="scope">
        {{ scope.row.sealUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="封盘人部门" min-width="190">
      <template #default="scope">
        {{ scope.row.sealDept || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="流水编号" min-width="180">
      <template #default="scope">
        {{ scope.row.sealWater || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="房源编号" min-width="180">
      <template #default="scope">
        {{ scope.row.houseCode || '-' }}
      </template>
    </el-table-column>

    <el-table-column label="房源名称" min-width="180">
      <template #default="scope">
        {{ scope.row.houseName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="封盘金额(元)" min-width="180">
      <template #default="scope">
        {{ scope.row.sealAmount || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="银行卡信息" min-width="180">
      <template #default="scope">
        {{ scope.row.bankInfo || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核状态" min-width="130">
      <template #default="scope">
        <dot-status :status="scope.row.checkStatus">{{ scope.row.checkStatusName }}</dot-status>
        <!-- {{ scope.row.checkStatusName }} -->
      </template>
    </el-table-column>
    <el-table-column label="审核日期" min-width="190">
      <template #default="scope">
        {{ scope.row.checkDate || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核人名称" min-width="130">
      <template #default="scope">
        {{ scope.row.checkUserName || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="审核人部门" min-width="190">
      <template #default="scope">
        {{ scope.row.checkDept || '-' }}
      </template>
    </el-table-column>
    <el-table-column label="收款方式" min-width="130">
      <template #default="scope">
        {{ scope.row.collectionModeName || '-' }}
      </template>
    </el-table-column>
    <!--  == 0 ? "是" : "否" || "-") -->
    <el-table-column label="是否返还" min-width="130">
      <template #default="scope">
        {{ scope.row.checkReturn == 0 ? '否' : '是' }}
      </template>
    </el-table-column>

    <el-table-column label="记账信息" min-width="180">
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
        <div v-if="row.checkReturn != 1 || row.account != null" class="jy-table-operator-box">
          <el-link v-if="row.checkStatus == 2" type="primary" @click="emits('handleEdit', row)">修改</el-link>
          <el-link v-if="row.checkStatus == 2" type="primary" @click="emits('handleDelete', row.id)">作废</el-link>
          <el-link v-if="row.checkStatus == 2" type="primary" @click="emits('handleCheck', row)">审核</el-link>
          <!-- 隔月(隔天)不能反审， otherDay = true, 可以反审 -->
          <el-link v-if="row.checkStatus === 3 && row.otherDay" type="primary" @click="emits('handleReverse', row)"
            >反审核</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
