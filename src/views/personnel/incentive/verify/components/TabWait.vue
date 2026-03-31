<!--
 * @Description:奖励审核 待审核Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-30 18:33:53
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 20:47:04
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useTabWait from '@/views/personnel/incentive/verify/hook/useTabWait'
import RejectDialog from '@/components/Reject/RejectDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  refresh,
  tabState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handlePass,
  handleBatchVerify,
  handleSelect,
  handleSelectAll,
} = useTabWait()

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
          <QueryItem label="奖励编号">
            <el-input
              v-model="tabState.search.awardCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="被奖励人">
            <PeopleSearch
              has-format
              v-model="tabState.search.userIdList"
              placeholder="请选择被奖励人"
              @format="(res) => (tabState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="被奖励人部门">
            <DeptSearch
              has-format
              v-model="tabState.search.deptIdList"
              placeholder="请选择被奖励人部门"
              @format="(res) => (tabState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="录入方式">
            <el-select
              v-model="tabState.search.makeWay"
              placeholder="请选择录入方式"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageEntryTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="录入人">
            <PeopleSearch
              has-format
              v-model="tabState.search.makeUserIdList"
              placeholder="请选择录入人"
              @format="(res) => (tabState.search.makeUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="录入日期">
            <el-date-picker
              v-model="tabState.search.makeDateList"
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
      <el-button
        v-auth="[`brokerWageAward:check:batchAdopt`]"
        type="primary"
        plain
        round
        size="small"
        class="jy-margin-l10"
        @click="handleBatchVerify"
        >批量通过
      </el-button>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="tabState.tableData"
      :max-height="tabState.maxHeight"
      @select="handleSelect"
      @select-all="handleSelectAll"
    >
      <el-table-column type="selection" width="50" />
      <el-table-column label="奖励编号" prop="awardCode" min-width="140" />
      <el-table-column label="被奖励人" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="120" />
      <el-table-column label="身份证号" prop="idCard" min-width="170" />
      <el-table-column label="奖励原因" prop="awardItemName" min-width="120" />
      <el-table-column label="奖励金额" prop="awardSum" min-width="100" />
      <el-table-column label="录入人" prop="makeUserName" min-width="100" />
      <el-table-column label="录入时间" prop="makeTime" min-width="160" />
      <el-table-column label="录入方式" prop="makeWayName" min-width="120" />
      <el-table-column label="备注" prop="remark" min-width="100" />
      <el-table-column
        label="操作"
        min-width="150"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_adopt]"
            link
            type="primary"
            @click="handlePass(row)"
            >通过</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_reject]"
            link
            type="primary"
            @click="openDialog('RejectDialog', row)"
            >驳回</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 奖励驳回 -->
    <RejectDialog
      v-if="dialog['RejectDialog']"
      fetch-fn="incentiveReject"
      field="rejectReason"
      :params="{
        id: dialog.row.id,
        rejectReason: '',
        version: dialog.row.version,
      }"
      :text-required="true"
      @close="closeDialog('RejectDialog')"
      @submit="closeDialog('RejectDialog'), refresh()"
    />
  </TableBox>
</template>

<style scoped></style>
