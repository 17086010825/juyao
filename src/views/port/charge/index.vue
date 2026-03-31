<!-- 收费管理 -->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { chargeNoStatus, portChargeReject, portChargeStatus } from '@/api/port'
import ChargDialog from './dialog/chargDialog.vue'
import AllBtn from '@/components/ExportBtn/AllBtn.vue'
import TableVue from './componets/Table.vue'
import { useState, useTable } from './hooks'

const { enumMap, searchParams, pay, getPortSupplierList } = useState()
const { tableData, tableTotal, isLoading, getTableList, listParams } = useTable()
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
 * @description: 收费按钮点击
 * @param {*} id
 * @return {*}
 */
const chargeClick = (row) => {
  pay.visible = true
  pay.id = row.id
  pay.version = row.version
}

/**
 * @description: 驳回
 * @param {*} id
 * @return {*}
 */
const onReject = (row) => {
  ElMessageBox.confirm('是否确认驳回该数据?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return portChargeReject(row.id, row.version)
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '操作成功!',
        })
        getTableList()
      }
    })
    .catch()
}
/**
 * @description: 改变状态
 * @param {*} id
 * @return {*}
 */
const changeStatus = (row, method) => {
  ElMessageBox.confirm('确定审核此条？', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      const func = method === 'check' ? portChargeStatus : chargeNoStatus
      return func(row.id, row.version)
    })
    .then((res) => {
      if (res.code === 200) {
        const text = method === 'check' ? `审核成功！` : '反审核成功'
        ElMessage.success(text)
        getTableList()
      }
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
  <div>
    <TableBox
      :show-setting="false"
      :loading="isLoading"
      :show-add="false"
      :total="tableTotal"
      :current="listParams.current"
      :size="listParams.size"
      @size-change="sizeChange"
      @currentChange="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="审核状态">
              <el-select v-model="searchParams.checkStatus" style="width: 98%" placeholder="请选择" clearable>
                <el-option label="待审核" :value="2" />
                <el-option label="已审核" :value="3" />
                <el-option label="驳回" :value="5" /> </el-select
            ></QueryItem>
            <QueryItem label="是否收款">
              <el-select v-model="searchParams.chargeCheck" style="width: 96%" placeholder="请选择" clearable>
                <el-option label="未收款" :value="0" />
                <el-option label="已收款" :value="1" /> </el-select
            ></QueryItem>
          </template>
          <template #hide>
            <QueryItem label="扣款人">
              <el-input v-model="searchParams.deductionUserName" type="text" placeholder="请输入"
            /></QueryItem>
            <QueryItem label="申请编号">
              <el-input v-model="searchParams.applyCode" type="text" placeholder="请输入"
            /></QueryItem>
            <QueryItem label="收费编号">
              <el-input v-model="searchParams.chargeNo" type="text" placeholder="请输入"
            /></QueryItem>
            <QueryItem label="端口名称">
              <el-input v-model="searchParams.portName" type="text" placeholder="请输入"
            /></QueryItem>
            <QueryItem label="端口代码">
              <el-input v-model="searchParams.portCode" type="text" placeholder="请输入"
            /></QueryItem>
            <QueryItem label="供应商">
              <el-select v-model="searchParams.portSupplier" style="width: 98%" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                /> </el-select
            ></QueryItem>
            <QueryItem label="收费类型">
              <el-select v-model="searchParams.chargeType" style="width: 98%" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['PortDeductionEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="收费时间">
              <el-date-picker
                v-model="searchParams.startDate"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="开始日期"
                class="w160" />
              <span class="search-line">-</span>
              <el-date-picker
                v-model="searchParams.endDate"
                class="w160"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="结束日期"
            /></QueryItem>
            <QueryItem label="审核日期">
              <el-date-picker
                v-model="searchParams.checkDateStart"
                class="w160"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="开始日期" />
              <span class="search-line">-</span>
              <el-date-picker
                v-model="searchParams.checkDateEnd"
                class="w160"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="结束日期"
            /></QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #tableHeader>
        <AllBtn file-name="端口收费管理" type="portChargeExport" :search="searchParams" />
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :charge-type-list="enumMap['PortDeductionEnum']"
          :max-height="maxHeight"
          :table-data="tableData"
          @chargeClick="chargeClick"
          @onReject="onReject"
          @changeStatus="changeStatus"
        />
      </template>
    </TableBox>
    <ChargDialog
      v-if="pay.visible"
      :id="pay.id"
      :visible="pay.visible"
      dialog-title="收费"
      label-text="收费账户"
      @cancel="pay.visible = false"
      @getList="getTableList"
    />
  </div>
</template>

<style lang="scss" scoped>
.w160 {
  width: 160px;
}
.search-line {
  margin: 0 5px;
}
</style>
