<!--
 * @Description: 工资结算
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 14:16:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 08:54:27
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useList from '@/views/personnel/salary/settlement/hook/useList'
import SettlementAgainDialog from '@/views/personnel/salary/settlement/dialog/SettlementAgainDialog.vue'
import IntermediateDialog from '@/views/personnel/salary/settlement/dialog/IntermediateDialog.vue'
import FinancialDialog from '@/views/personnel/salary/settlement/dialog/FinancialDialog.vue'
import FlashDialog from '@/views/personnel/salary/settlement/dialog/FlashDialog.vue'
import ReturnDialog from '@/views/personnel/salary/settlement/dialog/ReturnDialog.vue'
import PenaltyDialog from '@/views/personnel/salary/settlement/dialog/PenaltyDialog.vue'
import BorrowDialog from '@/views/personnel/salary/settlement/dialog/BorrowDialog.vue'
import PayeeDialog from '@/views/personnel/salary/settlement/dialog/PayeeDialog.vue'
import PortDialog from '@/views/personnel/salary/settlement/dialog/PortDialog.vue'
import IncentiveDialog from '@/views/personnel/salary/settlement/dialog/IncentiveDialog.vue'
import DifferenceDialog from '@/views/personnel/salary/settlement/dialog/DifferenceDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  getEnumName,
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
  handleSelect,
  handleSortChange,
  handleSelectAll,
  handleSettleSalary,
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
          <QueryItem label="员工">
            <PeopleSearch
              has-format
              v-model="listState.search.shareUserIdList"
              placeholder="请选择员工"
              @format="(res) => (listState.search.shareUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="周期批次">
            <el-input
              v-model.trim="listState.search.settlePeriodNumbers"
              placeholder="请输入周期批次"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="状态">
            <el-select
              v-model="listState.search.settleType"
              placeholder="请选择"
              filterable
              class="jy-el-select"
              clearable
            >
              <el-option
                v-for="item in enumMap['WageSettlementStatusEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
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
              clearable
            >
              <el-option label="在职" :value="1" />
              <el-option label="离职" :value="2" />
            </el-select>
          </QueryItem>
          <QueryItem label="正负工资">
            <el-select
              v-model="listState.search.salaryState"
              placeholder="请选择"
              filterable
              class="jy-el-select"
              clearable
            >
              <el-option label="负工资" :value="0" />
              <el-option label="正工资" :value="1" />
            </el-select>
          </QueryItem>
          <QueryItem label="结算时间">
            <el-date-picker
              v-model="listState.search.settleTimes"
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
          <QueryItem label="发放时间">
            <el-date-picker
              v-model="listState.search.giveDates"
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
      <!-- TOOD: 权限v-auth="[`taobaoPond:taobaoMany`]" -->
      <!-- TODO:接口未出 -->
      <el-button
        type="primary"
        plain
        round
        size="small"
        @click="openDialog('SettlementAgainDialog')"
        >重新结算</el-button
      >
      <!-- TODO:接口未出（差查询批次号） -->
      <el-button
        type="primary"
        plain
        round
        size="small"
        @click="handleSettleSalary"
        >结算工资</el-button
      >
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="listState.tableData"
      :max-height="listState.maxHeight"
      @select="handleSelect"
      @sort-change="handleSortChange"
      @select-all="handleSelectAll"
    >
      <el-table-column type="selection" width="50" />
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
        <!-- 状态 -->
        <template v-if="item.fieldName === 'settleType'" #default="{ row }">
          {{ getEnumName('WageSettlementStatusEnum', row[item.fieldName]) }}
        </template>
        <!-- 中介类工资 -->
        <template v-else-if="item.fieldName === 'agentWage'" #default="{ row }">
          <el-button
            link
            type="primary"
            @click="openDialog(`IntermediateDialog`, row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 金融类类工资 -->
        <template
          v-else-if="item.fieldName === 'financeWage'"
          #default="{ row }"
        >
          <el-button
            link
            type="primary"
            @click="openDialog(`FinancialDialog`, row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 限时闪卖工资 -->
        <template
          v-else-if="item.fieldName === 'limitFlashWage'"
          #default="{ row }"
        >
          <el-button
            link
            type="primary"
            @click="openDialog(`FlashDialog`, row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 封盘费用返还 -->
        <template
          v-else-if="item.fieldName === 'sealerReturnWage'"
          #default="{ row }"
        >
          <el-button
            link
            type="primary"
            @click="openDialog('ReturnDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 罚款 -->
        <template v-else-if="item.fieldName === 'fineWage'" #default="{ row }">
          <el-button
            link
            type="primary"
            @click="openDialog('PenaltyDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 奖励 -->
        <template v-else-if="item.fieldName === 'awardWage'" #default="{ row }">
          <el-button
            link
            type="primary"
            @click="openDialog('IncentiveDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 借款 -->
        <template
          v-else-if="item.fieldName === 'capitalWage'"
          #default="{ row }"
        >
          <el-button
            link
            type="primary"
            @click="openDialog('BorrowDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 收款 -->
        <template
          v-else-if="item.fieldName === 'takeBackWage'"
          #default="{ row }"
        >
          <el-button
            link
            type="primary"
            @click="openDialog('PayeeDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 端口 -->
        <template v-else-if="item.fieldName === 'portWage'" #default="{ row }">
          <el-button
            link
            type="primary"
            @click="openDialog('PortDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>
        <!-- 有底薪差值 -->
        <template
          v-else-if="item.fieldName === 'basicSalaryWage'"
          #default="{ row }"
        >
          <el-button
            link
            type="primary"
            @click="openDialog('DifferenceDialog', row)"
            >{{ row[item.fieldName] || 0 }}</el-button
          >
        </template>

        <!-- 负工资转结余 -->
        <template
          v-else-if="item.fieldName === 'lastLoseWage'"
          #default="{ row }"
        >
          {{ row[item.fieldName] || 0 }}
        </template>

        <!-- 扣款合计 -->
        <template
          v-else-if="item.fieldName === 'deductWage'"
          #default="{ row }"
        >
          {{ row[item.fieldName] || 0 }}
        </template>
        <template v-else #default="{ row }">
          {{ row[item.fieldName] || '-' }}
        </template>
      </el-table-column>
    </el-table>

    <!-- 重新结算 -->
    <SettlementAgainDialog
      v-if="dialog[`SettlementAgainDialog`]"
      @close="closeDialog(`SettlementAgainDialog`)"
      @submit="closeDialog(`SettlementAgainDialog`), refresh()"
    />

    <!-- 中介类工资明细 -->
    <IntermediateDialog
      v-if="dialog[`IntermediateDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('IntermediateDialog')"
    />

    <!-- 金融类工资明细 -->
    <FinancialDialog
      v-if="dialog[`FinancialDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('FinancialDialog')"
    />

    <!-- 限时闪卖工资 -->
    <FlashDialog
      v-if="dialog[`FlashDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('FlashDialog')"
    />

    <!-- 封盘费用返还 -->
    <ReturnDialog
      v-if="dialog[`ReturnDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('ReturnDialog')"
    />

    <!-- 罚款金额明细 -->
    <PenaltyDialog
      v-if="dialog[`PenaltyDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('PenaltyDialog')"
    />

    <!-- 奖励金额明细 -->
    <IncentiveDialog
      v-if="dialog[`IncentiveDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('IncentiveDialog')"
    />

    <!-- 借款明细 -->
    <BorrowDialog
      v-if="dialog[`BorrowDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('BorrowDialog')"
    />

    <!-- 收款明细 -->
    <PayeeDialog
      v-if="dialog[`PayeeDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('PayeeDialog')"
    />

    <!-- 端口明细 -->
    <PortDialog
      v-if="dialog[`PortDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('PortDialog')"
    />

    <!-- 有底薪差值 -->
    <DifferenceDialog
      v-if="dialog[`DifferenceDialog`]"
      :list-id="dialog.row.id"
      @close="closeDialog('DifferenceDialog')"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>
