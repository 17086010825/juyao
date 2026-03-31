<!--
 * @Description: 奖励记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 20:14:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 15:43:00
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useHistory from '@/views/personnel/incentive/history/hook/useHistory'
import AddIncentiveDialog from '@/views/personnel/incentive/history/dialog/AddIncentiveDialog.vue'
import EditIncentiveDialog from '@/views/personnel/incentive/history/dialog/EditIncentiveDialog.vue'
import UploadExcelDialog from '@/dialog/UploadExcelDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  refresh,
  historyState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleRecall,
  handleDelete,
} = useHistory()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="historyState.total"
    :current="historyState.search.current"
    :size="historyState.search.size"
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
              v-model="historyState.search.awardCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="被奖励人">
            <PeopleSearch
              ref="peopleSearchRef"
              has-format
              v-model="historyState.search.userIdList"
              placeholder="请选择被奖励人"
              @format="(res) => (historyState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="被奖励人部门">
            <DeptSearch
              ref="deptSearchRef"
              has-format
              v-model="historyState.search.deptIdList"
              placeholder="请选择被奖励人部门"
              @format="(res) => (historyState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="发放状态">
            <el-select
              v-model="historyState.search.grantState"
              placeholder="请选择发放状态"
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
          <QueryItem label="审核状态">
            <el-select
              v-model="historyState.search.checkState"
              placeholder="请选择审核状态"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageAwardCheckStateEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="录入方式">
            <el-select
              v-model="historyState.search.makeWay"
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
              v-model="historyState.search.makeUserIdList"
              placeholder="请选择录入人"
              @format="(res) => (historyState.search.makeUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="录入日期">
            <el-date-picker
              v-model="historyState.search.makeDateList"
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
        v-auth="['brokerWageAward:importSave']"
        type="primary"
        plain
        round
        size="small"
        class="jy-margin-l10"
        @click="openDialog('UploadExcelDialog')"
        >导入奖励
      </el-button>
      <el-button
        v-auth="['brokerWageAward:batchSave']"
        type="primary"
        plain
        round
        size="small"
        class="jy-margin-l10"
        @click="openDialog('AddIncentiveDialog')"
        >新 增
      </el-button>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="historyState.tableData"
      :max-height="historyState.maxHeight"
    >
      <el-table-column label="奖励编号" prop="awardCode" min-width="120" />
      <el-table-column label="姓名" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="120" />
      <el-table-column label="身份证号" prop="idCard" min-width="170" />
      <el-table-column label="奖励原因" prop="awardItemName" min-width="120" />
      <el-table-column label="奖励金额" prop="awardSum" min-width="100" />
      <el-table-column label="审核状态" min-width="100">
        <template #default="{ row }">
          <PopoverPanel
            v-if="[2, 3].includes(row.checkState)"
            :list="[
              {
                statusName: row.checkStateName,
                userName: row.checkUserName,
                date: row.checkTime,
                deptName: row.deptName,
                remark: row.rejectReason,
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
      <el-table-column label="发放状态" prop="grantStateName" min-width="100" />
      <el-table-column label="录入人" prop="makeUserName" min-width="100" />
      <el-table-column label="录入时间" prop="makeTime" min-width="160" />
      <el-table-column label="录入方式" prop="makeWayName" min-width="100" />
      <el-table-column label="备注" prop="remark" min-width="140" />
      <el-table-column
        label="操作"
        min-width="150"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_revoke]"
            link
            type="primary"
            @click="handleRecall(row)"
            >撤回</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.edit]"
            link
            type="primary"
            @click="openDialog('EditIncentiveDialog', row)"
            >修改</el-button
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

    <!-- 新增奖励信息 -->
    <AddIncentiveDialog
      v-if="dialog[`AddIncentiveDialog`]"
      :list-id="dialog.row.id"
      :version="dialog.row.version"
      @close="closeDialog(`AddIncentiveDialog`)"
      @submit="closeDialog(`AddIncentiveDialog`), refresh()"
    />

    <!-- 更新奖励信息 -->
    <EditIncentiveDialog
      v-if="dialog[`EditIncentiveDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog(`EditIncentiveDialog`)"
      @submit="closeDialog(`EditIncentiveDialog`), refresh()"
    />

    <!-- 导入奖励信息 -->
    <UploadExcelDialog
      v-if="dialog[`UploadExcelDialog`]"
      title="导入奖励"
      excel-name="奖励模板"
      export-fn="incentiveTemplate"
      export-in-url="brokerWageAwards/importSave"
      :version="dialog.row.version"
      @close="closeDialog(`UploadExcelDialog`)"
      @submit="closeDialog(`UploadExcelDialog`), refresh()"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>
