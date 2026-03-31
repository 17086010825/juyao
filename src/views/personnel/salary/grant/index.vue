<!--
 * @Description: 工资发放
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 20:07:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 21:55:19
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useList from '@/views/personnel/salary/grant/hook/useList'
import UploadExcelDialog from '@/dialog/UploadExcelDialog.vue'
import ExportWageDialog from '@/views/personnel/salary/grant/dialog/ExportWageDialog.vue'
import ChangePayeeBankDialog from '@/views/personnel/salary/grant/dialog/ChangePayeeBankDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  columnList,
  listState,
  setMaxHeight,
  initColumns,
  refresh,
  handleSearch,
  handleReset,
  requestColumnsChange,
  handleCurrentChange,
  handleSizeChange,
  handleSortChange,
  handleGrantSalary,
  handleCreateToken,
  handleWithdrawGrant,
} = useList(openDialog)

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    show-toolbar
    :total="listState.total"
    :current="listState.search.current"
    :size="listState.search.size"
    :columns="columnList"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
    @columnsChange="requestColumnsChange"
    @refreshColumn="initColumns"
  >
    <template #header>
      <QueryBox :has-add="false" @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="发放批次号">
            <el-input
              v-model.trim="listState.search.grantNumber"
              placeholder="请输入发放批次号"
            />
          </QueryItem>
          <QueryItem label="发放状态">
            <el-select
              v-model="listState.search.grantType"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageAwardGrantStateEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="员工姓名">
            <PeopleSearch
              has-format
              v-model="listState.search.shareUserIdList"
              placeholder="请选择员工"
              @format="(res) => (listState.search.shareUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="部门">
            <DeptSearch
              has-format
              v-model="listState.search.shareDeptIdList"
              placeholder="请选择部门"
              @format="(res) => (listState.search.shareDeptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="在职状态">
            <el-select
              v-model="listState.search.flagDimission"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option label="在职" :value="1" />
              <el-option label="离职" :value="0" />
            </el-select>
          </QueryItem>
          <QueryItem label="结算批次号">
            <el-input
              v-model.trim="listState.search.settleNumber"
              placeholder="请输入结算批次号"
            />
          </QueryItem>
          <QueryItem label="发放日期">
            <el-date-picker
              v-model="listState.search.grantSearchDate"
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
        </template>
      </QueryBox>
    </template>
    <template #toolbarRight>
      <!-- TODO:需求？？ -->
      <!-- v-auth="[`taobaoPond:taobaoMany`]" -->
      <el-button
        type="primary"
        plain
        round
        size="small"
        @click="handleCreateToken"
        >生成凭证</el-button
      >
      <el-button
        v-auth="[`wageGrantWage:receipt:upload`]"
        type="primary"
        plain
        round
        size="small"
        @click="openDialog('UploadExcelDialog')"
        >回执单上传</el-button
      >
      <el-button
        v-auth="[`wageGrantWage:export`]"
        type="primary"
        plain
        round
        size="small"
        @click="openDialog('ExportWageDialog')"
        >导出全部</el-button
      >
      <el-button
        v-auth="[`wageGrantWage:back`]"
        type="primary"
        plain
        round
        size="small"
        @click="handleWithdrawGrant"
        >退回发放</el-button
      >
      <el-button
        v-auth="[`wageGrantWage:grant`]"
        type="primary"
        plain
        round
        size="small"
        @click="handleGrantSalary"
        >开始发放</el-button
      >
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="listState.tableData"
      :max-height="listState.maxHeight"
      @sort-change="handleSortChange"
    >
      <el-table-column
        v-for="item in columnList.filter((v) => v.flagShow === 1)"
        :key="item.fieldName"
        :prop="item.fieldName"
        :label="item.fieldValue"
        :min-width="item.width || 100"
        :sortable="item.flagSort ? 'custom' : false"
        :fixed="item.fixed !== 'none' ? item.fixed : false"
        :align="item.position"
      >
        <!-- 在职状态 -->
        <template v-if="item.fieldName === 'flagDimission'" #default="{ row }">
          {{ row[item.fieldName] === 1 ? '在职' : '离职' }}
        </template>
        <template v-else #default="{ row }">
          {{ row[item.fieldName] || '-' }}
        </template>
      </el-table-column>

      <el-table-column
        label="操作"
        min-width="150"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.edit]"
            link
            type="primary"
            @click="openDialog('ChangePayeeBankDialog', row)"
            >变更付款银行</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 变更付款银行 -->
    <ChangePayeeBankDialog
      v-if="dialog[`ChangePayeeBankDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('ChangePayeeBankDialog')"
      @submit="closeDialog('ChangePayeeBankDialog'), refresh()"
    />

    <!-- 回执单上传 -->
    <UploadExcelDialog
      v-if="dialog[`UploadExcelDialog`]"
      title="回执单上传"
      excel-name="回执单上传模板"
      export-fn="grantWageTemplate"
      export-in-url="wageGrantWages/receipt/upload"
      :version="dialog.row.version"
      @close="closeDialog(`UploadExcelDialog`)"
      @submit="closeDialog(`UploadExcelDialog`), refresh()"
    />

    <!-- 工资导出 -->
    <ExportWageDialog
      v-if="dialog[`ExportWageDialog`]"
      @close="closeDialog('ExportWageDialog')"
      @submit="closeDialog('ExportWageDialog')"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>
