<!--
 * @Author: bowen
 * @Date: 2022-09-21 10:00:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 19:44:55
 * @Description: 表格
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { extractRevocation, relationDelete, stateNew } from '@/api/relation'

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
  page: {
    // 引用的页面
    type: String,
    required: true,
  },
})

/**
 * @refresh 刷新表格数据
 */
const emits = defineEmits(['refresh', 'handleEdit', 'handleDetail'])

const tableLoading = ref(false)

/**
 * @description: 撤销
 * @param {*} row
 * @return {*}
 */
const handleReject = (row) => {
  tableLoading.value = true
  ElMessageBox.confirm('是否撤销该数据？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    const res = await extractRevocation({ id: row.id })
    if (res.code === 200) {
      ElMessage({ message: '驳回成功！', type: 'success' })
      emits('refresh')
    }
  })
  tableLoading.value = false
}

/**
 * @description: 审核
 * @param {*} id
 * @return {*}
 */
const handleCheck = (id) => {
  tableLoading.value = true
  ElMessageBox.confirm('是否确认审核该数据？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    const res = await stateNew(id)
    if (res.code === 200) {
      ElMessage({ message: '审核成功！', type: 'success' })
      emits('refresh')
    }
  })

  tableLoading.value = false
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
const handleDelete = (id) => {
  tableLoading.value = true
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return relationDelete(id)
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
  tableLoading.value = false
}
</script>

<template>
  <el-table
    v-loading="tableLoading"
    :data="data"
    :style="{ height: maxHeight + 'px' }"
  >
    <el-table-column label="单据编号" min-width="150" prop="bondCode" />
    <el-table-column label="发生时间" min-width="100  " prop="happenDate" />
    <el-table-column label="合同编号" min-width="130" prop="relationCode" />
    <el-table-column label="用户编号" min-width="110" prop="happenUserName" />
    <el-table-column
      label="用户姓名"
      min-width="80"
      prop="happenUserRealName"
    />
    <el-table-column
      label="金额(元)"
      align="right"
      min-width="90"
      prop="happenBond"
    >
      <template #default="scope">
        <span>{{ scope.row.happenBond?.toFixed(2) }}</span>
      </template>
    </el-table-column>
    <el-table-column label="提取退还类型" min-width="90">
      <template #default="scope">
        <div>{{ scope.row.bondType === 1 ? '从保证金扣' : '从储备金扣' }}</div>
      </template>
    </el-table-column>
    <el-table-column label="审核状态" min-width="90" prop="checkStatus">
      <template #default="scope">
        <dot-status :status="scope.row.checkStatus">
          {{ scope.row.checkStatusName }}
        </dot-status>
      </template>
    </el-table-column>
    <el-table-column label="审核人" min-width="70" prop="checkUserRealName" />
    <el-table-column label="审核时间" min-width="160" prop="checkDate" />
    <el-table-column prop="name" label="操作" min-width="220">
      <template #default="{ row }">
        <div class="btn-text-box">
          <el-link
            v-if="row.flagRevocation"
            type="primary"
            @click="handleReject(row.id)"
            >撤销
          </el-link>
          <template v-if="row.checkStatus === 2">
            <el-link type="primary" @click="handleCheck(row.id)">审核</el-link>
            <el-link type="primary" @click="handleEdit(row)">修改</el-link>
            <el-link type="primary" @click="handleDelete(row.id)"
              >删除</el-link
            ></template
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
