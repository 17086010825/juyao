<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 10:50:55
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 08:55:28
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\BillsConfig.vue
 * @Description: 房租兑费摊销
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import DotStatus from '@/components/DotStatus/index.vue'
import CloseAmortizationDialog from './dialog/CloseAmortizationDialog.vue'
import ProportionDialog from './dialog/ProportionDialog.vue'
import StartTime from './dialog/StartTime.vue'
import { rentExchangeStore } from './store/index'
const {
  exState,
  sizeChange,
  enumMap,
  handleCurrentChange,
  search,
  resetFun,
  columnList,
  getList,
  getInit,
  toDetail,
  changeStartTime,
  closeAmortization,
  checkHandler,
  deApprove,
  requestColumnsChange,
} = rentExchangeStore()

getInit()
</script>
<template>
  <div>
    <!-- @refreshColumn="initColumns" -->
    <TableBox
      :show-add="false"
      :loading="exState.loading"
      :columns="columnList"
      :show-toolbar="true"
      :show-export="true"
      :show-export-all="true"
      :all-btn-prop="{ fileName: '房租兑费摊销', search: exState.listQuery, type: 'storeAmortizationDocument' }"
      :single-btn-prop="{ tableName: '房租兑费摊销', len: 29 }"
      :current="exState.pageSize.current"
      :size="exState.pageSize.size"
      :total="exState.total"
      @currentChange="handleCurrentChange"
      @siz-change="sizeChange"
      @requestColumnsChange="requestColumnsChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="search" @reset="resetFun">
          <template #show>
            <QueryItem label="单据编号">
              <el-input v-model="exState.listQuery.documentNo" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="合同编号">
              <el-input v-model="exState.listQuery.contractCode" placeholder="请输入" />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="门店地址">
              <el-input v-model="exState.listQuery.houseAddress" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="摊销开始时间">
              <el-date-picker
                v-model="exState.listQuery.startDate"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="摊销结束时间">
              <el-date-picker
                v-model="exState.listQuery.endDate"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <el-button @click="exState.proportionDialog = true">房租摊销导出</el-button>
      </template>
      <template #toolbarLeft>
        <el-radio-group v-model="exState.listQuery.toExamineInter" @change="search">
          <el-radio-button v-for="item in enumMap['StoreCheckEnum']" :key="item.code" :label="item.code">{{
            item.label
          }}</el-radio-button>
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="exState.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column type="index" width="60" label="序号" />
          <el-table-column
            v-for="item in columnList"
            :key="item.fieldName"
            :show-overflow-tooltip="item.fieldName === 'houseAddress'"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width"
          >
            <template v-if="item.fieldName === 'toExamine'" #default="{ row }">
              <DotStatus :options="{ 0: 'wait', 1: 'complete' }" :status="row.toExamine">
                <span>{{ row.toExamine === 0 ? '待审核' : '' }}</span>
                <span>{{ row.toExamine === 1 ? '已审核' : '' }}</span>
              </DotStatus>
            </template>

            <template v-else-if="item.fieldName === 'contractCode'" #default="{ row }">
              <el-link v-if="row.toExamine === 1" type="primary" @click="toDetail(row)">{{ row.contractCode }}</el-link>
              <div v-else>{{ row.contractCode }}</div>
            </template>
            <template v-else-if="item.fieldName === 'documentType'" #default="{ row }">
              {{ row.documentType === 0 ? '付款摊销' : row.documentType === 1 ? '收款摊销' : '' }}
            </template>

            <template v-else-if="item.fileName === 'state'" #default="{ row }">
              {{ row.state === 0 ? '关闭' : row.state === 0 ? '正常' : '-' }}
            </template>

            <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
          </el-table-column>
          <el-table-column prop="test" min-width="160" label="操作" align="left" fixed="right">
            <template #default="{ row }">
              <el-button
                v-auth="[row.butPcPerm, PERM.close_amortization]"
                link
                type="primary"
                @click="closeAmortization(row)"
                >关闭摊销</el-button
              >
              <el-button v-auth="[row.butPcPerm, PERM.flow_adopt]" link type="warning" @click="checkHandler(row)"
                >审核</el-button
              >
              <el-button v-auth="[row.butPcPerm, PERM.flow_no_check]" link type="danger" @click="deApprove(row)"
                >反审核</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 关闭摊销 -->
    <CloseAmortizationDialog
      v-if="exState.closeAmor"
      :amortize-id="exState.amortizeId"
      type="1"
      @onCancel="exState.closeAmor = false"
      @getList="getList"
    />
    <!-- 修改摊销开始时间 -->
    <StartTime
      v-if="exState.startTime"
      :info="exState.startTimeInfo"
      @onCancel="exState.startTime = false"
      @getList="getList"
    />
    <!-- 摊销比例导出 -->
    <ProportionDialog v-if="exState.proportionDialog" @onCancel="exState.proportionDialog = false" />
  </div>
</template>
<style lang="scss" scoped>
.search-time {
  display: flex;
}
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
