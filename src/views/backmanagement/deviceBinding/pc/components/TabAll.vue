<!--
 * @Description: pc设备审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-13 20:57:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 17:55:47
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useList from '@/views/backmanagement/deviceBinding/pc/hook/useList'
import VerifyPassDialog from '@/views/backmanagement/deviceBinding/pc/dialog/VerifyPassDialog.vue'
import RejectDialog from '@/components/Reject/RejectDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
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
} = useList(null)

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
          <QueryItem label="Mac地址">
            <el-input
              v-model="tabState.search.registerMac"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="所在部门">
            <DeptSearch
              has-format
              check-strictly
              v-model="tabState.search.macDeptIdList"
              placeholder="请选择所在部门"
              @format="(res) => (tabState.search.macDeptId = res.id)"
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
      <el-table-column label="IP" prop="registerIp" min-width="100" />
      <el-table-column label="Mac" prop="registerMac" min-width="120" />
      <el-table-column
        label="设备类型"
        prop="registerTypeName"
        min-width="100"
      />
      <el-table-column
        label="设备所在部门"
        prop="macDeptName"
        min-width="130"
      />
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
            @click="openDialog('VerifyPassDialog', row)"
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

    <!-- 审核通过 -->
    <VerifyPassDialog
      v-if="dialog[`VerifyPassDialog`]"
      :id="dialog.row.id"
      :version="dialog.row.version"
      @close="closeDialog('VerifyPassDialog')"
      @submit="closeDialog('VerifyPassDialog'), refresh()"
    />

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
