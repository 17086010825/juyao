<!-- 结算统计 -->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDialog, useState, useTable } from './hooks'
import { PERM } from '@/directives/permission/Perm'
import { createBill, portBillAccount, portBillExport, portBillQueryById } from '@/api/port'
import SettlementDialogVue from './dialog/SettlementDialog.vue'
const { portSupplierList, enumMap, searchParams, getPortSupplierList, portSupplier } = useState()
const { tableData, tableTotal, isLoading, getTableList, tableSelect, listParams } = useTable()
const { stateDialog } = useDialog()
const loading = ref(false)

getPortSupplierList()
getTableList()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}
/**
 * @description: 结算
 * @param {*} row
 * @return {*}
 */
const openDetail = (row) => {
  ElMessageBox.confirm('确定结算?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return portBillAccount(row.id, row.version)
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '结算成功!',
        })
        getTableList()
      }
    })
    .catch()
}

// 生成账单
const createBillFun = () => {
  if (!searchParams.queryDate) {
    ElMessage.error('请选择月份')
    return
  }
  ElMessageBox.confirm('确定生成账单?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return createBill({
        queryDate: searchParams.queryDate,
        supplier: searchParams.portSupplier,
      })
    })
    .then((res) => {
      if (res.code === 200) {
        ElMessage.success('账单生成成功!')
        getTableList()
      }
    })
    .catch()
}
/**
 * @description: 详情
 * @param {*} id
 * @return {*}
 */
const openView = (row) => {
  stateDialog.dialogVue = true
  const list = enumMap.value as EnumType
  if (!list['post_supplier'].length) {
    getPortSupplierList()
  }
  portBillQueryById(row.id).then((res) => {
    if (res.code === 200) {
      console.log(res.data)
      Object.assign(stateDialog.viewObj, res.data)
    }
  })
}
const handleSelectionChange = (val) => {
  tableSelect.multipleSelection = val
}

// 导出按钮点击
const exportClick = () => {
  if (!tableSelect.multipleSelection.length) {
    return ElMessage.error('请勾选要导出的数据！')
  }
  ElMessageBox.confirm('即将导出勾选的数据, 是否继续?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      loading.value = true
      ElMessage('正在导出，请稍后...')
      const ids = []
      tableSelect.multipleSelection.forEach((item) => {
        ids.push(item.id)
      })
      portBillExport({ ids })
        .then((res) => {
          const blob = new Blob([res])
          const url = window.URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = '结算统计详情.xls'
          link.href = url
          link.click()
          loading.value = false
        })
        .catch(() => {
          loading.value = false
        })
    })
    .catch()
}
/**
 * @description: 分页
 * @param {*}
 * @return {*}
 */
const handleCurrentChange = (current: number) => {
  listParams.current = current
  getTableList()
}
const sizeChange = (size: number) => {
  listParams.size = size
  getTableList()
}
</script>

<template>
  <div v-loading="loading">
    <TableBox
      :show-setting="false"
      :show-toolbar="true"
      :loading="isLoading"
      :total="tableTotal"
      :current="listParams.current"
      :size="listParams.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" :has-add="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="月份选择">
              <el-date-picker
                v-model="searchParams.queryDate"
                type="month"
                placeholder="请选择"
                value-format="YYYY-MM"
                class="w160"
            /></QueryItem>
            <QueryItem label="供应商">
              <el-select v-model="searchParams.portSupplier" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                /> </el-select
            ></QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <el-button @click="exportClick">导出</el-button>
        <el-button type="primary" dark @click="createBillFun">生成账单</el-button>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column prop="portSupplierName" label="供应商" min-width="150" />
          <el-table-column prop="startDate" label="开始日期" min-width="150" />
          <el-table-column prop="endDate" label="结束日期" min-width="150" />
          <el-table-column label="上月余额(元)" align="right" width="150">
            <template #default="scope">
              {{ Number(scope.row.lastMonthBalance).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column label="本月消耗(元)" align="right" width="150">
            <template #default="scope">
              {{ Number(scope.row.thisMonthConsume).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column label="本月续费(元)" align="right" width="150">
            <template #default="scope">
              {{ Number(scope.row.thiaMonthRenewal).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column label="本月余额(元)" align="right" width="150">
            <template #default="scope">
              {{ Number(scope.row.thisMonthBalance).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column prop="userName" label="结算人" min-width="130" />
          <el-table-column label="是否结算" min-width="130">
            <template #default="scope">{{ scope.row.billIsAccounts ? '是' : '否' }}</template>
          </el-table-column>
          <el-table-column prop="name" align="left" label="操作" min-width="140" fixed="right">
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-link type="primary" @click="openDetail(row)">结算</el-link>
                <el-link type="primary" @click="openView(row)">详情</el-link>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!--详情  -->
    <SettlementDialogVue
      v-if="stateDialog.dialogVue"
      :view-obj="stateDialog.viewObj"
      @onCancel="stateDialog.dialogVue = false"
    />
  </div>
</template>

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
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
