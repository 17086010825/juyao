<!--
 * @Author: bowen
 * @Date: 2022-09-21 10:00:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 20:01:09
 * @Description: 表格
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { deleteBond, verifyBondExpends } from '@/api/bond'
import DotStatus from '@/components/DotStatus/index.vue'
import { PERM } from '@/directives/permission/Perm'

defineProps({
  maxHeight: {
    // 表格最大高度
    type: Number,
    default: 0,
  },
  data: {
    // 表格数据
    type: Object,
    required: true,
    default() {
      return []
    },
  },
})

const payOptions = {
  null: 'wait',
  1: 'wait',
  2: 'complete',
}

/**
 * @refresh 刷新表格数据
 */
const emits = defineEmits([
  'refresh',
  'handleEdit',
  'handleDetail',
  'handlePay',
])

/**
 * @description: 查看
 * @param {*} row
 * @return {*}
 */
const showModal = (row) => {
  emits('handleDetail', row)
}

/**
 * @description: 审核
 * @param {*} id
 * @return {*}
 */
const handleCheck = (id) => {
  ElMessageBox.confirm('是否确认审核该数据？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    const res: any = await verifyBondExpends(id)
    if (res.code === 200) {
      ElMessage({ message: '审核成功！', type: 'success' })
      emits('refresh')
    }
  })
}

/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  emits('handleEdit', row)
}

/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (id, version) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return deleteBond(id, version)
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        emits('refresh')
      }
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '删除失败!',
      })
    })
}
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column label="单据编号" min-width="150">
      <template #default="scope">
        <el-link type="primary" @click="showModal(scope.row)">{{
          scope.row.bondCode
        }}</el-link>
      </template>
    </el-table-column>
    <el-table-column label="录入时间" min-width="120" prop="payTime" />
    <el-table-column label="用户编码" min-width="120" prop="userName" />
    <el-table-column label="用户姓名" min-width="100" prop="userRealName" />
    <el-table-column label="付款银行" min-width="150" prop="bankInfo" />
    <el-table-column label="区域" min-width="90" prop="depParentName" />
    <el-table-column
      label="门店"
      min-width="120"
      show-overflow-tooltip
      prop="departmentName"
    />
    <el-table-column
      label="保证金金额(元)"
      min-width="120"
      prop="bondDetailedBond"
      align="left"
    >
      <template #default="scope">{{ scope.row.bondDetailedBond }}</template>
    </el-table-column>
    <el-table-column
      label="储备金金额(元)"
      min-width="120"
      show-overflow-tooltip
      prop="bondReserveBond"
    >
      <template #default="scope">{{ scope.row.bondReserveBond }}</template>
    </el-table-column>
    <el-table-column
      label="理由"
      min-width="120"
      prop="reason"
      show-overflow-tooltip
    />
    <el-table-column label="审核状态" min-width="100" prop="checkStatus">
      <template #default="scope">
        <dot-status :status="scope.row.checkStatus">
          {{ scope.row.checkStatusName }}
        </dot-status>
      </template>
    </el-table-column>
    <el-table-column label="审核人" min-width="100" prop="checkUserName" />
    <el-table-column label="审核时间" min-width="160" prop="checkDate" />
    <el-table-column label="付款状态" min-width="100" prop="payStatusName">
      <template #default="scope">
        <dot-status :options="payOptions" :status="scope.row.payStatus">
          {{ scope.row.payStatusName || '待付款' }}
        </dot-status>
      </template>
    </el-table-column>
    <el-table-column label="付款时间" min-width="190" prop="payDate" />
    <el-table-column prop="name" label="操作" min-width="150" fixed="right">
      <template #default="{ row }">
        <div class="btn-text-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.flow_adopt]"
            type="primary"
            @click="handleCheck(row.id)"
            >审核</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.edit]"
            type="primary"
            @click="handleEdit(row)"
            >修改</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.delete]"
            type="primary"
            @click="handleDelete(row.id, row.version)"
            >删除</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.payment]"
            type="primary"
            @click="emits('handlePay', row.id)"
            >支付</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
  display: flex;
  flex-wrap: wrap;

  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>
