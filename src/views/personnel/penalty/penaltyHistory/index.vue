<!--
 * @Description: 罚款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-26 20:08:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 15:07:04
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import usePenaltyHistory from '@/views/personnel/penalty/penaltyHistory/hook/usePenaltyHistory'
import PenaltyDialog from '@/views/personnel/penalty/penaltyHistory/dialog/PenaltyDialog.vue'
import PenaltyPaymentDialog from '@/views/personnel/penalty/penaltyHistory/dialog/PenaltyPaymentDialog.vue'
import EditPenaltyDialog from '@/views/personnel/penalty/penaltyHistory/dialog/EditPenaltyDialog.vue'
import UploadExcelDialog from '@/dialog/UploadExcelDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  refresh,
  penaltyState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleRecall,
  handleDelete,
  uploadExcelData,
  handleSelect,
  handleSelectAll,
  handleBatchPayment,
} = usePenaltyHistory()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="penaltyState.total"
    :current="penaltyState.search.current"
    :size="penaltyState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="罚款编号">
            <el-input
              v-model="penaltyState.search.fineCode"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="被罚款人">
            <PeopleSearch
              has-format
              v-model="penaltyState.search.userIdList"
              placeholder="请选择被罚款人"
              @format="(res) => (penaltyState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="被罚款人部门">
            <DeptSearch
              has-format
              v-model="penaltyState.search.deptIdList"
              placeholder="请选择被罚款人部门"
              @format="(res) => (penaltyState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="交款状态">
            <el-select
              v-model="penaltyState.search.paymentType"
              placeholder="请选择交款状态"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageFinePaymentStateEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="交款方式">
            <el-select
              v-model="penaltyState.search.paymentWay"
              placeholder="请选择交款方式"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageFinePaymentWayEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="录入方式">
            <el-select
              v-model="penaltyState.search.makeWay"
              placeholder="请选择录入方式"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageMakeWayEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="录入人">
            <PeopleSearch
              has-format
              v-model="penaltyState.search.makeUserIdList"
              placeholder="请选择录入人"
              @format="(res) => (penaltyState.search.makeUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="录入日期">
            <el-date-picker
              v-model="penaltyState.search.makeDateList"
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
        v-auth="['brokerWageFine:record:batchPayment']"
        type="primary"
        plain
        round
        size="small"
        class="jy-margin-l10"
        @click="handleBatchPayment(openDialog)"
        >批量交款
      </el-button>
      <el-button
        v-auth="['brokerWageFine:importSave']"
        type="primary"
        plain
        round
        size="small"
        class="jy-margin-l10"
        @click="openDialog('UploadExcelDialog')"
        >导入罚款
      </el-button>
      <el-button
        v-auth="['brokerWageFine:batchSave']"
        type="primary"
        plain
        round
        size="small"
        class="jy-margin-l10"
        @click="openDialog('PenaltyDialog')"
        >新 增
      </el-button>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="penaltyState.tableData"
      :max-height="penaltyState.maxHeight"
      @select="handleSelect"
      @select-all="handleSelectAll"
    >
      <el-table-column type="selection" width="50" />
      <el-table-column label="罚款编号" prop="fineCode" min-width="130" />
      <el-table-column label="被罚款人" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="140" />
      <el-table-column label="身份证号" prop="idCard" min-width="170" />
      <el-table-column label="罚款原因" prop="fineItemName" min-width="100" />
      <el-table-column label="罚款金额" prop="fineSum" min-width="100" />
      <el-table-column label="审核状态" min-width="100">
        <template #default="{ row }">
          <PopoverPanel
            v-if="row.checkState === 3"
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
      <el-table-column
        label="交款状态"
        prop="paymentTypeName"
        min-width="100"
      />
      <el-table-column label="交款方式" prop="paymentWayName" min-width="100" />
      <el-table-column label="录入人" prop="makeUserName" min-width="100" />
      <el-table-column label="录入时间" prop="makeTime" min-width="160" />
      <el-table-column label="录入方式" prop="makeWayName" min-width="100" />
      <el-table-column label="备注" prop="remark" min-width="120" />
      <el-table-column
        label="操作"
        min-width="200"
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
            @click="openDialog('EditPenaltyDialog', row)"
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

    <!-- 新增罚款 -->
    <PenaltyDialog
      v-if="dialog[`PenaltyDialog`]"
      :list-id="dialog.row.id"
      :version="dialog.row.version"
      @close="closeDialog(`PenaltyDialog`)"
      @submit="closeDialog(`PenaltyDialog`), refresh()"
    />

    <!-- 编辑罚款 -->
    <EditPenaltyDialog
      v-if="dialog[`EditPenaltyDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog(`EditPenaltyDialog`)"
      @submit="closeDialog(`EditPenaltyDialog`), refresh()"
    />

    <!-- 批量交款 -->
    <PenaltyPaymentDialog
      v-if="dialog[`PenaltyPaymentDialog`]"
      :checked-list="penaltyState.checkedList"
      @close="closeDialog(`PenaltyPaymentDialog`)"
      @submit="closeDialog(`PenaltyPaymentDialog`), refresh()"
    />

    <!-- 导入罚款信息 -->
    <UploadExcelDialog
      v-if="dialog[`UploadExcelDialog`]"
      title="导入罚款"
      excel-name="罚款模板"
      export-fn="penaltyTemplate"
      export-in-url="brokerWageFines/importSave"
      :version="dialog.row.version"
      @close="closeDialog(`UploadExcelDialog`)"
      @submit="closeDialog(`UploadExcelDialog`), refresh()"
    />
  </TableBox>
</template>

<style scoped></style>
