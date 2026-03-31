<!--
 * @Description: app设备审核-Tba已驳回
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-14 14:39:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 09:44:00
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import { shortcuts } from '@/utils/utils'
import useList from '@/views/backmanagement/deviceBinding/app/hook/useList'

// 审核状态:已驳回
const CHECK_STATUS = 4
const {
  init,
  tabState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
} = useList(CHECK_STATUS)

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="tabState.total"
    :current="tabState.search.current"
    :size="tabState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="申请人">
            <PeopleSearch
              has-format
              v-model="tabState.search.registerUserIdList"
              placeholder="请选择申请人"
              @format="(res) => (tabState.search.registerUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="所属部门">
            <DeptSearch
              has-format
              check-strictly
              v-model="tabState.search.registerDeptIdList"
              placeholder="请选择所属部门"
              @format="(res) => (tabState.search.registerDeptId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="登录账号">
            <el-input
              v-model="tabState.search.registerUserName"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="手机号码">
            <el-input
              v-model="tabState.search.appPhone"
              placeholder="请输入绑定手机号"
            />
          </QueryItem>
          <QueryItem label="设备码">
            <el-input
              v-model="tabState.search.appDeviceCode"
              placeholder="请输入设备码"
            />
          </QueryItem>
          <QueryItem label="申请时间">
            <el-date-picker
              v-model="tabState.search.registerDate"
              type="daterange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :shortcuts="shortcuts"
              size="default"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
            />
          </QueryItem>
          <QueryItem label="审核时间">
            <el-date-picker
              v-model="tabState.search.checkDate"
              type="daterange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :shortcuts="shortcuts"
              size="default"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
            />
          </QueryItem>
          <QueryItem label="审核人">
            <PeopleSearch
              has-format
              v-model="tabState.search.checkUserIdList"
              placeholder="请选择审核人"
              @format="(res) => (tabState.search.checkUserId = res.id)"
            />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="tabState.tableData"
      :max-height="tabState.maxHeight"
    >
      <el-table-column label="申请人" prop="registerUserName" min-width="100" />
      <el-table-column
        label="所属部门"
        prop="registerDeptName"
        min-width="130"
      />
      <el-table-column
        label="登录账号"
        prop="registerUserName"
        min-width="100"
      />
      <el-table-column label="绑定手机号" prop="appPhone" min-width="100" />
      <el-table-column label="设备码" prop="appDeviceCode" min-width="100" />
      <el-table-column label="设备型号" prop="appDeviceModel" min-width="120" />
      <el-table-column label="申请时间" prop="registerDate" min-width="160" />
      <el-table-column label="审核人" prop="checkUserName" min-width="100" />
      <el-table-column label="审核时间" prop="checkDate" min-width="160" />
      <el-table-column label="驳回原因" prop="checkReason" min-width="120" />
    </el-table>
  </TableBox>
</template>

<style scoped></style>
