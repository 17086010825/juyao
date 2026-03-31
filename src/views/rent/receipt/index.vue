<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 14:11:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-06 18:24:46
 * @FilePath: \juyao-platform\src\views\rent\receipt\LimitTimeTradeCreate.vue
 * @Description: 收款单
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import DotStatus from '@/components/DotStatus/index.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import { useReceiptStore } from './store/index'
const {
  receiptState,
  requestColumnsChange,
  columnList,
  toDetail,
  initEnum,
  enumMap,
  search,
  resetFun,
  getList,
  handleCurrentChange,
  sizeChange,
  checkHandler,
  initColumns,
} = useReceiptStore()
getList()
initEnum()
initColumns()
</script>
<template>
  <div>
    <TableBox
      :show-toolbar="true"
      :show-export="true"
      :show-export-all="true"
      :columns="columnList"
      :all-btn-prop="{ fileName: '收款单', search: receiptState.listQuery, type: 'receiptExport' }"
      :single-btn-prop="{ tableName: '门店租赁合同', len: 29 }"
      :loading="receiptState.loading"
      :total="receiptState.total"
      :show-add="false"
      :current="receiptState.listQuery.current"
      :size="receiptState.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
      @columnsChange="requestColumnsChange"
    >
      <template #header>
        <QueryBox :has-more="true" :has-add="false" @search="search" @reset="resetFun">
          <template #hide>
            <QueryItem label="甲方门店">
              <DeptSearch ref="deptSearchRef" v-model="receiptState.listQuery.userIds" />
            </QueryItem>
            <QueryItem label="乙方姓名">
              <el-input v-model="receiptState.listQuery.drawee" placeholder="请输入乙方姓名" />
            </QueryItem>

            <QueryItem label="单据日期">
              <el-date-picker
                v-model="receiptState.listQuery.entryDates"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="审核日期">
              <el-date-picker
                v-model="receiptState.listQuery.examineDates"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="付款日期">
              <el-date-picker
                v-model="receiptState.listQuery.paymentDates"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
          <template #show>
            <QueryItem label="单据编号">
              <el-input v-model="receiptState.listQuery.documentNo" placeholder="请输入单据编号" />
            </QueryItem>
            <QueryItem label="合同编号">
              <el-input v-model="receiptState.listQuery.contractCode" placeholder="请输入合同编号" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <el-radio-group v-model="receiptState.listQuery.toExamineInter" @change="search">
          <el-radio-button v-for="item in enumMap['StoreCheckPaymentPageEnum']" :key="item.code" :label="item.code">{{
            item.label
          }}</el-radio-button>
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="receiptState.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column width="55" label="序号" type="index" />
          <el-table-column
            v-for="item in columnList.filter((v) => v.flagShow === 1)"
            :key="item.fieldName"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width"
          >
            <template v-if="item.fieldName === 'contractCode'" #default="{ row }"
              ><el-link type="primary" @click="toDetail(row)">{{ row.contractCode }}</el-link></template
            >
            <template v-else-if="item.fieldName === 'toExamine'" #default="{ row }">
              <DotStatus
                :options="{ 0: 'wait', 1: 'wait', 2: 'wait', 3: 'complete' }"
                :status="row.toExamine === 2 ? row.collection + 2 : row.toExamine"
                >{{
                  enumMap['StoreCheckPaymentPageEnum']?.find((ele) =>
                    row.toExamine === 2 ? ele.code === row.collection + 2 : ele.code === row.toExamine
                  ).label
                }}</DotStatus
              >
            </template>
            <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
          </el-table-column>
          <el-table-column min-width="200" label="操作" fixed="right" align="left">
            <template #default="{ row }">
              <div style="display: flex; grid-gap: 10px">
                <el-link
                  v-auth="[row.butPcPerm, PERM.again_check]"
                  type="primary"
                  @click="checkHandler(row.id, 1, '复核')"
                  >复核</el-link
                >
                <el-link
                  v-auth="[row.butPcPerm, PERM.again_no_check]"
                  type="primary"
                  @click="checkHandler(row.id, 2, '反复核')"
                  >反复核</el-link
                >
                <el-link
                  v-auth="[row.butPcPerm, PERM.flow_adopt]"
                  type="primary"
                  @click="checkHandler(row.id, 3, '审核')"
                  >审核</el-link
                >
                <el-link
                  v-auth="[row.butPcPerm, PERM.flow_no_check]"
                  type="primary"
                  @click="checkHandler(row.id, 4, '反审核')"
                  >反审核</el-link
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" scoped>
@import '@/style/table.scss';
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
