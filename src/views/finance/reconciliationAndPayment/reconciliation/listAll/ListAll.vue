<!--
 * @Description: 对账
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 17:33:20
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import ReconciliationSuccess from '@/views/finance/reconciliationAndPayment/reconciliation/components/reconciliationSuccess/ReconciliationSuccess.vue'
import ReconciliationFail from '@/views/finance/reconciliationAndPayment/reconciliation/components/reconciliationFail/ReconciliationFail.vue'
import BatchReconciliation from '@/views/finance/reconciliationAndPayment/reconciliation/components/batchReconciliation/BatchReconciliation.vue'
import { vouchersAccountsPage } from '@/api/finance/reconciliationAndPayment'
import { jumpTradeDetail } from '@/utils/trade'
import { PERM } from '@/directives/permission/Perm'
import useEnum from '@/hook/useEnum'
const { openDialog, closeDialog, dialog } = useDialog()
const { enumMap, initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'voucher_code', label: '单据编码' },
  { code: 'voucher_water', label: '流水号' },
]
const dateOptions = [
  { code: 'deal_maker_date', label: '区间标识' },
  { code: 'maker_date', label: '制单日期' },
  { code: 'pay_date', label: '对账日期' },
]
const peopleOptions = [
  { code: 'maker_user', label: '制单人' },
  { code: 'pay_user', label: '对账人' },
]
const deptOptions = [
  { code: 'maker_dept', label: '制单部门' },
  { code: 'deal_maker_dept', label: '交易创建部门' },
]
const listQuery = reactive({
  accountStatus: '',
  deal_code: '',
  voucher_code: '',
  voucher_water: '',
  deal_maker_date: [],
  maker_date: [],
  pay_date: [],
  maker_user: '',
  maker_userList: [],
  pay_user: '',
  pay_userList: [],
  maker_dept: '',
  maker_deptList: [],
  deal_maker_dept: '',
  deal_maker_deptList: [],
  dateKey: '',
  peopleKey: '',
  deptKey: '',
  codeKey: '',
  // 以上数据不需要传给后端 前端用
  dealType: '',
  villageName: '',
  collectPayMethod: '',
  accountMethod: '',
  searchCode: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  searchUser: { searchKey: '', value: '' },
  searchDept: { searchKey: '', value: '' },
})

watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchDate.searchKey = listQuery.dateKey
  listQuery.searchUser.searchKey = listQuery.peopleKey
  listQuery.searchDept.searchKey = listQuery.deptKey

  listQuery.searchCode.value = listQuery[listQuery.codeKey]
  listQuery.searchDate.queryDate = listQuery[listQuery.dateKey] || []
  listQuery.searchUser.value = listQuery[listQuery.peopleKey]
  listQuery.searchDept.value = listQuery[listQuery.deptKey]
})

const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  requestColumnsChange,
  initTableColumns,
} = useList(vouchersAccountsPage, listQuery, 'voucher_account')
function onSee(row) {
  console.log(row)
}
function onCheck(row) {
  openDialog('check', row)
}
function closeSuccessDialog() {
  closeDialog('ReconciliationSuccess')
  onSearch()
}
function closeFailDialog() {
  closeDialog('ReconciliationFail')
  onSearch()
}
function closeBatchReconciliationDialog() {
  closeDialog('BatchReconciliation')
  onSearch()
}
onSearch()
initEnum()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList.filter((e) => e.flagShow)"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @refresh-column="initTableColumns"
      @columns-change="requestColumnsChange"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="true"
          add-name="批量对账"
          addPermName="unlimited"
          @add="openDialog('BatchReconciliation')"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="交易类型">
              <el-select
                v-model="listQuery.dealType"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['DealTypeEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="编号">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                chooseKey="codeKey"
                :keyOptions="codeOptions"
              />
            </QueryItem>
            <QueryItem label="日期类型">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="daterange"
                chooseKey="dateKey"
                :keyOptions="dateOptions"
              />
            </QueryItem>
            <QueryItem label="人员筛选">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="peopleSearch"
                chooseKey="peopleKey"
                :keyOptions="peopleOptions"
              />
            </QueryItem>

            <QueryItem label="部门">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="deptSearch"
                chooseKey="deptKey"
                :keyOptions="deptOptions"
              />
            </QueryItem>
            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.villageName"
                placeholder="请填写小区名称"
              />
            </QueryItem>
            <QueryItem label="结算方式">
              <el-select
                v-model="listQuery.collectPayMethod"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['CollectPayMethodEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="对账方式">
              <el-select
                v-model="listQuery.accountMethod"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['AccountMethodEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" max-height="600px">
          <el-table-column
            v-for="item in columnList"
            :key="item.fieldName"
            :prop="item.fieldName"
            :min-width="item.width"
            :label="item.fieldValue"
          >
            <template v-if="item.fieldName === 'dealCode'" #default="{ row }">
              <el-link v-if="true" type="primary" @click="jumpTradeDetail(row)">
                {{ row.dealCode }}</el-link
              >
              <div v-else>{{ row.dealCode }}</div>
            </template>
            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column
            fixed="right"
            min-width="100"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="onSee(row)"
                v-auth="[row.butPcPerm, PERM.VOUCHER_ACCOUNT_SEE]"
                >查看</el-button
              >
              <el-button
                link
                type="primary"
                @click="openDialog('ReconciliationSuccess', row)"
                v-auth="[row.butPcPerm, PERM.VOUCHER_ACCOUNT_SUCCESS]"
                >对账成功</el-button
              >
              <el-button
                link
                type="primary"
                @click="openDialog('ReconciliationFail', row)"
                v-auth="[row.butPcPerm, PERM.VOUCHER_ACCOUNT_FAIL]"
                >对账失败</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <ReconciliationSuccess
      v-if="dialog['ReconciliationSuccess']"
      :row="dialog['row']"
      @close="closeSuccessDialog"
      @complete="onSearch"
    />
    <ReconciliationFail
      v-if="dialog['ReconciliationFail']"
      :row="dialog['row']"
      @close="closeFailDialog"
      @complete="onSearch"
    />
    <BatchReconciliation
      v-if="dialog['BatchReconciliation']"
      :row="dialog['row']"
      @close="closeBatchReconciliationDialog"
      @complete="onSearch"
    />
  </div>
</template>

<style lang="scss" scoped></style>
