<!--
 * @Description: 金融交易列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 15:35:36
-->

<script lang="ts" setup>
import { usePage } from '@/views/trade/financeTrade/list/hook/usePage'
import { financeTradePage } from '@/api/trade/finance'
import { useJump } from '@/hook'
import { useList } from '@/hook/useTable//useList'
import useDialog from '@/hook/useDialog'
import useEnum from '@/hook/useEnum'
import { PERM } from '@/directives/permission/Perm'
const { enumMap, initEnum } = useEnum()
const { jumpQuery } = useJump()
const listQuery = reactive({
  dealCode: '',
  dealStatus: '',
  userKey: '',
  userList: [],
  makerUserId: '',
  loanOfficer: '',
  makerDeptIdList: [],
  makerDates: [],
  makerDeptId: '',
  loanTerm: '',
  loanType: '',
  guestName: '',
})
watch(
  () => listQuery.userList,
  (val) => {
    listQuery[listQuery.userKey] = val[val.length - 1]
  },
)
watch(
  () => listQuery.makerDeptIdList,
  (val) => {
    listQuery.makerDeptId = val[val.length - 1]
  },
)

const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  onReady,
  maxHeight,
} = useList(financeTradePage, listQuery, 'deal_finance')

const { keyword, keywordEnum } = usePage()

function toEdit(row) {
  useJump().jumpQuery('tradeSecondHandHouseContractNew', {
    pageType: 'edit',
    contractId: row.id,
  })
}
function jumpTradeCreate() {
  useJump().jumpQuery('FinanceTradeCreate', {})
}
onSearch()
initEnum()
</script>

<template>
  <div>
    <TableBox
      :total="total"
      :columns="columnList"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @ready="onReady"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-name="新增"
          add-perm-name="unlimited"
          @add="jumpTradeCreate"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="listQuery.dealCode"
                placeholder="请填写交易编号"
              />
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                class="w-full"
                v-model="listQuery.dealStatus"
                placeholder="请选择状态"
              >
                <el-option
                  v-for="option in enumMap['DealFinanceStatusTypeEnum']"
                  :key="option['code']"
                  :label="option['label']"
                  :value="option['code']"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="人员筛选">
              <div class="flex w-full">
                <el-select
                  v-model="listQuery.userKey"
                  class="w-160px"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in [
                      { code: 'makerUserId', label: '创建人' },
                      { code: 'loanOfficer', label: '信贷专员' },
                    ]"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <PeopleSearch
                  v-model="listQuery.userList"
                  placeholder="请选择"
                />
              </div>
            </QueryItem>
            <QueryItem label="创建部门">
              <DeptSearch v-model="listQuery.makerDeptIdList" />
            </QueryItem>
            <QueryItem label="创建日期">
              <el-date-picker
                v-model="listQuery.makerDates"
                class="w-full"
                type="daterange"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="贷款期限">
              <el-select
                v-model="listQuery.loanTerm"
                placeholder="请选择贷款期限"
                class="w-full"
              >
                <el-option
                  v-for="option in enumMap['guest_loan_term']"
                  :key="option['code']"
                  :label="option['label']"
                  :value="option['code']"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="贷款类型">
              <el-select
                v-model="listQuery.loanType"
                placeholder="请选择贷款类型"
                class="w-full"
              >
                <el-option
                  v-for="option in enumMap['guest_loan_type']"
                  :key="option['code']"
                  :label="option['label']"
                  :value="option['code']"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="客户姓名">
              <el-input
                v-model="listQuery.guestName"
                placeholder="请填写客户姓名"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" :max-height="maxHeight">
          <el-table-column
            v-for="item in columnList.filter((e) => e.flagShow)"
            :key="item.fieldName"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width || 100"
          >
            <template #default="{ row }" v-if="item.fieldName === 'dealCode'">
              <el-button
                @click="jumpQuery('financeTradeDetail', { id: row?.id })"
                type="primary"
                link
              >
                {{ row[item.fieldName] ?? '-' }}</el-button
              >
            </template>
            <template #default="{ row }" v-else>
              <div>
                {{ row[item.fieldName] ?? '-' }}
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" fixed="right" width="80px">
            <template #default="{ row }">
              <el-link
                type="primary"
                @click="jumpQuery('financeTradeDetail', { id: row.id })"
                v-auth="[row.butPcPerm, PERM.list_detail]"
                >查看详情</el-link
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
