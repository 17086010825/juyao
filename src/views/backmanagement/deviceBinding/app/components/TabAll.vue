<!--
 * @Description: app设备审核-Tab全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-14 13:30:24
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 17:54:29
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useList from '@/views/backmanagement/deviceBinding/app/hook/useList'
import RejectDialog from '@/components/Reject/RejectDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
// 审核状态:
const CHECK_STATUS = null
const {
  init,
  refresh,
  tabState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleDelete,
  handleVerifySuccess,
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
      <el-table-column label="状态" prop="checkStatusName" min-width="100">
        <template #default="{ row }">
          <PopoverPanel
            v-if="row.checkStatus === 5"
            :list="[
              {
                statusName: row.checkStateName,
                userName: row.checkUserName,
                date: row.checkDate,
                deptName: row.checkUserDeptName,
                remark: row.checkReason,
              },
            ]"
          >
            <template #title>
              <el-button link type="primary">{{
                row.checkStateName
              }}</el-button></template
            >
          </PopoverPanel>
          <div v-else>{{ row.checkStateName }}</div>
        </template>
      </el-table-column>
      <el-table-column label="审核人" prop="checkUserName" min-width="100" />
      <el-table-column label="审核时间" prop="checkDate" min-width="160" />
      <el-table-column
        label="操作"
        min-width="200"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            link
            v-auth="[row.butPcPerm, PERM.flow_adopt]"
            type="primary"
            @click="handleVerifySuccess(row)"
            >通过</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_reject]"
            link
            type="primary"
            @click="openDialog('RejectDialog', row)"
            >驳回</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.delete]"
            link
            type="primary"
            @click="handleDelete(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 审核驳回 -->
    <RejectDialog
      v-if="dialog['RejectDialog']"
      fetch-fn="bindingReject"
      field="checkReason"
      :params="{
        id: dialog.row.id,
        checkReason: '',
        version: dialog.row.version,
      }"
      :text-required="true"
      @close="closeDialog('RejectDialog')"
      @submit="closeDialog('RejectDialog'), refresh()"
    />
  </TableBox>
</template>

<style scoped></style>
