<!--
 * @Description: 业绩工资
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 09:21:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 19:46:48
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useList from '@/views/personnel/salary/performance/hook/useList'
import PerformanceConvertDialog from '@/views/personnel/salary/performance/dialog/PerformanceConvertDialog.vue'
import PerformanceGrantDialog from '@/views/personnel/salary/performance/dialog/PerformanceGrantDialog.vue'
import PerformanceRejectDialog from '@/views/personnel/salary/performance/dialog/PerformanceRejectDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  columnList,
  listState,
  setMaxHeight,
  initColumns,
  initEnums,
  refresh,
  handleSearch,
  handleReset,
  requestColumnsChange,
  handleCurrentChange,
  handleSizeChange,
  handleSelect,
  handleSortChange,
  handleSelectAll,
  handleConvert,
  handleGrant,
  handleReject,
  handleShowCondition,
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
          <QueryItem label="分成人">
            <PeopleSearch
              has-format
              v-model="listState.search.shareUserIdList"
              placeholder="请选择分成人"
              @format="(res) => (listState.search.shareUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="交易编号">
            <el-input
              v-model.trim="listState.search.dealCode"
              placeholder="请输入交易编号"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="业务项目单">
            <el-input
              v-model.trim="listState.search.businessVoucherCode"
              placeholder="请输入业务项目单"
            />
          </QueryItem>
          <QueryItem label="业绩批次">
            <el-input
              v-model.trim="listState.search.periodPNumber"
              placeholder="请输入业绩批次号"
            />
          </QueryItem>
          <QueryItem label="状态">
            <el-select
              v-model="listState.search.performanceState"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WagePerformanceEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="交易类型">
            <el-select
              v-model="listState.search.dealType"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['DealTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="工资类型">
            <el-select
              v-model="listState.search.projectType"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageProjectTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="付款方式">
            <el-select
              v-model="listState.search.paymentMethod"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['PayTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="分成部门">
            <DeptSearch
              has-format
              v-model="listState.search.shareDeptIdList"
              placeholder="请选择分成分成部门"
              @format="(res) => (listState.search.shareDeptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="职务">
            <el-select
              v-model="listState.search.sharePostId"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['JobEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <!-- TODO:缺字段 -->
          <QueryItem label="符合发放日期">
            <el-date-picker
              v-model="listState.search.KKKKK"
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
          <!-- TODO:缺字段 -->
          <QueryItem label="发放日期">
            <el-date-picker
              v-model="listState.search.LLLLL"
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
          <!-- TODO:缺字段 -->
          <QueryItem label="业务项目单创建日期">
            <el-date-picker
              v-model="listState.search.MMMMM"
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
    <template #toolbarLeft>
      <el-button
        v-auth="[`brokerWagePerformanceInfo:transfer`]"
        type="primary"
        plain
        round
        size="small"
        @click="handleConvert"
        >工资互转</el-button
      >
      <el-button
        v-auth="[`brokerWagePerformanceInfo:permit`]"
        type="primary"
        plain
        round
        size="small"
        @click="handleGrant"
        >允许发放</el-button
      >
      <el-button
        v-auth="[`brokerWagePerformanceInfo:refuse`]"
        type="primary"
        plain
        round
        size="small"
        @click="handleReject"
        >不予发放</el-button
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
        <!-- 交易编号 TODO: 处理跳转 -->
        <template v-if="item.fieldName === 'dealCode'" #default="{ row }">
          <!-- <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
            <el-button
              link
              type="primary"
              @click="jumpQuery('customerDetail', { guestId: row.id })"
              >{{ row[item.fieldName] }}</el-button
            >
          </template>
          <template v-else>{{ row[item.fieldName] }}</template> -->
          {{ row[item.fieldName] }}
        </template>
        <!-- 发放条件符合情况 -->
        <template
          v-else-if="item.fieldName === 'conditionState'"
          #default="{ row }"
        >
          <el-popover
            placement="bottom"
            :width="200"
            trigger="click"
            @show="handleShowCondition(row)"
          >
            <template #reference>
              <div class="popover-panel-title">
                <span>{{ row.conditionState === 1 ? '符合' : '不符合' }}</span>
                <IconifyIconOffline
                  icon="question-filled"
                  :style="{ color: '#ff5722' }"
                />
              </div>
            </template>
            <div
              v-if="listState.grantList?.length > 0"
              class="popover-panel-box"
            >
              <div
                class="popover-panel-item"
                v-for="(item, index) in listState.grantList"
                :key="index"
              >
                <span>{{ item.ruleTypeName }}</span>
                <IconifyIconOffline
                  v-if="item.flagConclude === 1"
                  icon="select"
                />
                <IconifyIconOffline v-else icon="close-bold" />
              </div>
            </div>
          </el-popover>
        </template>
        <template v-else #default="{ row }">
          {{ row[item.fieldName] || '-' }}
        </template>
      </el-table-column>
    </el-table>

    <!-- 工资互转 -->
    <PerformanceConvertDialog
      v-if="dialog[`PerformanceConvertDialog`]"
      :list="listState.checkedList"
      @close="closeDialog(`PerformanceConvertDialog`)"
      @submit="closeDialog(`PerformanceConvertDialog`), refresh()"
    />

    <!-- 允许发放 -->
    <PerformanceGrantDialog
      v-if="dialog[`PerformanceGrantDialog`]"
      :list="listState.checkedList"
      @close="closeDialog(`PerformanceGrantDialog`)"
      @submit="closeDialog(`PerformanceGrantDialog`), refresh()"
    />

    <!-- 不予发放 -->
    <PerformanceRejectDialog
      v-if="dialog[`PerformanceRejectDialog`]"
      :list="listState.checkedList"
      @close="closeDialog(`PerformanceRejectDialog`)"
      @submit="closeDialog(`PerformanceRejectDialog`), refresh()"
    />
  </TableBox>
</template>

<style lang="scss" scoped></style>
