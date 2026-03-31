<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-19 10:05:18
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 09:07:48
 * @FilePath: \juyao-platform\src\views\port\recon\components\Detail.vue
 * @Description: 每日对账-详情
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import { useState, useStatistics, useTable } from '../hooks'
import { detailStatus } from '@/api/port'
import RejectVue from '../dialog/Reject.vue'
import ImportData from '../dialog/ImportData.vue'
import Adopt from '../dialog/Adopt.vue'

const { searchParams, dialogParams } = useState()
const { tableData, tableTotal, isLoading, getTableList, listParams } = useTable()
const { getPortSupplier, enumMap } = useStatistics()
getPortSupplier()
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

// 端口信息不通过
const detailCheck = (row) => {
  ElMessageBox.confirm(`确定不通过该条端口信息?`, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      const params = {
        id: row.id,
        verifyStatus: 0,
        version: row.version,
      }
      return detailStatus(params)
    })
    .then((res) => {
      if (res.code === 200) {
        ElMessage.success(`状态变更成功！`)
        getTableList()
      }
    })
    .catch()
}
// 端口信息通过
const adoptCheck = (row) => {
  dialogParams.adoptDialog = true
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
      :show-add="false"
      :show-toolbar="true"
      :show-export-all="true"
      :loading="isLoading"
      :total="tableTotal"
      :show-setting="false"
      :current="listParams.current"
      :size="listParams.size"
      @size-change="sizeChange"
      @currentChange="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="true" :has-a-d-d="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="申请编号">
              <el-input v-model="searchParams.applyCode" class="w150 mb10" type="text" placeholder="申请编号"
            /></QueryItem>
            <QueryItem label="收费编号">
              <el-input v-model="searchParams.chargeNo" class="w150 mb10" type="text" placeholder="收费编号"
            /></QueryItem>
          </template>
          <template #hide>
            <QueryItem label="申请时间">
              <el-date-picker
                v-model="searchParams.startQueryDate"
                style="width: 30%"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="开始时间"
              />
              <span style="margin: 5px">-</span>
              <el-date-picker
                v-model="searchParams.endQueryDate"
                style="width: 30%"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="结束时间"
              />
            </QueryItem>
            <QueryItem label="审核时间">
              <el-date-picker
                v-model="searchParams.startCheckStatusDate"
                style="width: 30%"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="开始时间"
              />
              <span style="margin: 5px">-</span>
              <el-date-picker
                v-model="searchParams.endCheckStatusDate"
                style="width: 30%"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="结束时间"
              />
            </QueryItem>
            <QueryItem label="对账时间">
              <el-date-picker
                v-model="searchParams.startVerifyDate"
                style="width: 30%"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="开始时间"
              />
              <span style="margin: 5px">-</span>
              <el-date-picker
                v-model="searchParams.endVerifyDate"
                style="width: 30%"
                type="date"
                clearable
                value-format="YYYY-MM-DD"
                placeholder="结束时间"
              />
            </QueryItem>
            <QueryItem label="端口名称">
              <el-select v-model="searchParams.portSupplier" class="w150" placeholder="供应商" clearable>
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                /> </el-select
            ></QueryItem>
            <QueryItem label="商品名称"
              ><el-select v-model="searchParams.portSupplier" class="w150" placeholder="供应商" clearable
                ><el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                /> </el-select
            ></QueryItem>

            <QueryItem label="扣款类型">
              <el-select v-model="searchParams.deductionType" class="w150" placeholder="扣款类型" clearable>
                <el-option label="现金" :value="0" />
                <el-option label="扣工资" :value="1" />
                <el-option label="其他人" :value="2" />
              </el-select>
            </QueryItem>
            <QueryItem label="状态选择">
              <el-select v-model="searchParams.portSupplier" class="w150" placeholder="状态选择" clearable>
                <el-option label="开启" :value="1" />
                <el-option label="关闭" :value="0" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <!-- TODO:没有接口 -->
      <template #toolbarRight>
        <el-button @click="dialogParams.importData = true">导入数据</el-button>
      </template>
      <!-- <template #tableHeader>
        <el-button type="primary" dark>导出全部</el-button>
      </template> -->
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column prop="applyCode" label="申请编号" min-width="150" fixed="left" />
          <el-table-column prop="chargeNo" label="收费编号" min-width="150" fixed="left" />
          <el-table-column prop="applyVerifyDate" label="申请日期" min-width="170" />
          <el-table-column prop="checkDate" label="审核日期" min-width="170" />
          <el-table-column label="申请金额(元)" align="right" width="120">
            <template #default="scope">
              {{ Number(scope.row.portAmount).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column prop="portBind" label="绑定账号" min-width="130" />
          <el-table-column prop="portName" label="端口名称" min-width="200" show-overflow-tooltip />
          <el-table-column prop="portCode" label="端口代码" min-width="100" />
          <el-table-column prop="portSupplierName" label="供应商" min-width="100" />
          <el-table-column prop="deductionTypeName" label="扣款类型" min-width="100" />
          <el-table-column prop="souFunId" label="搜房id" min-width="100" show-overflow-tooltip>
            <template #default="{ row }">{{ row.souFunId || '-' }}</template>
          </el-table-column>
          <el-table-column prop="userName" label="用户姓名" min-width="120" />
          <el-table-column prop="userIdCard" label="身份证号" min-width="170" />
          <el-table-column prop="userIdCard" label="身份证号" min-width="170" />
          <el-table-column prop="userDept" label="58人员ID" min-width="150" show-overflow-tooltip />

          <el-table-column label="是否结账" min-width="100">
            <template #default="scope">
              {{ scope.row.verifyCheck ? '是' : '否' }}
            </template>
          </el-table-column>
          <el-table-column label="对账日期" min-width="190">
            <template #default="scope">
              {{ scope.row.verifyTime || '-' }}
            </template>
          </el-table-column>
          <el-table-column label="状态" min-width="150">
            <template #default="scope">
              <dot-status
                v-if="scope.row.verifyStatusName"
                :options="{ 0: 'wait', 2: 'wait', 1: 'complete' }"
                :status="scope.row.verifyStatus"
                >{{ scope.row.verifyStatusName || '-' }}</dot-status
              >
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column label="不通过原因" min-width="150">
            <template #default="scope">
              {{ scope.row.statusReason || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="name" align="left" label="操作" min-width="140" fixed="right">
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-link v-auth="[row.butPcPerm, PERM.flow_adopt]" type="primary" @click="adoptCheck(row)"
                  >通过</el-link
                >
                <el-link v-auth="[row.butPcPerm, PERM.flow_reject]" type="primary" @click="detailCheck(row)"
                  >不通过</el-link
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 驳回 -->
    <RejectVue
      v-if="dialogParams.rejectVisible"
      :reject-id="dialogParams.rejectId"
      @on-cancel="dialogParams.rejectVisible = false"
      @get-list="getTableList()"
    />
    <!-- 导出 -->
    <ImportData v-if="dialogParams.importData" @on-cancel="dialogParams.importData = false" />
    <!-- 通过 -->
    <Adopt v-if="dialogParams.adoptDialog" @on-cancel="dialogParams.adoptDialog = false" />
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
