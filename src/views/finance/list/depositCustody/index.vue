<!--
 * @Description: 定金保管单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 13:16:30
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { jumpTradeDetail } from '@/utils/trade'
import SeeDetail from './components/seeDetail/SeeDetail.vue'
import { vouchersBooksDepositPageData } from '@/api/finance/list'
import useEnum from '@/hook/useEnum'
const { openDialog, closeDialog, dialog } = useDialog()

const { enumMap, initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'voucher_code', label: '单据编码' },
]
const dateOptions = [
  { code: 'maker_date', label: '制单日期' },
  { code: 'deal_maker_date', label: '交易创建日期' },
]
const peopleOptions = [
  { code: 'maker_user', label: '制单人' },
  { code: 'business_maker_user', label: '业务项目单制单人' },
  { code: 'account_user', label: '对账操作人' },
]
const listQuery = reactive({
  // code
  deal_code: '',
  voucher_code: '',
  // date
  maker_date: [],
  deal_maker_date: [],
  // user
  maker_user: '',
  maker_userList: [],
  business_maker_user: '',
  business_maker_userList: [],
  account_user: '',
  account_userList: [],
  //
  dateKey: '',
  peopleKey: '',
  codeKey: '',
  // 以上数据不需要传给后端 前端用
  dealType: '',
  villageName: '',
  searchCode: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  searchUser: { searchKey: '', value: '' },
  projectType: '',
  voucherStatus: '',
  voucherWater: '',
  projectDetailId: '',
  collectPayMethod: '',
  makerDeptId: '',
  makerDeptIdList: [],
})
watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchDate.searchKey = listQuery.dateKey
  listQuery.searchUser.searchKey = listQuery.peopleKey

  listQuery.searchCode.value = listQuery[listQuery.codeKey]
  listQuery.searchDate.queryDate = listQuery[listQuery.dateKey] || []
  listQuery.searchUser.value = listQuery[listQuery.peopleKey]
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
} = useList(vouchersBooksDepositPageData, listQuery, 'deposit_voucher')
function onSee(row) {
  console.log(row)
  openDialog('see', row)
}
initEnum()
onSearch()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @refresh-column="initTableColumns"
      @columns-change="requestColumnsChange"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @reset="onReset" :has-more="false" @search="onSearch">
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
            <QueryItem label="流水号">
              <InputBox :formData="listQuery" idKey="voucherWater" />
            </QueryItem>

            <QueryItem label="状态">
              <InputBox
                type="select"
                :formData="listQuery"
                idKey="voucherStatus"
                :options="enumMap['VoucherAccountStatusEnum']"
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

            <QueryItem label="制单部门">
              <InputBox
                :formData="listQuery"
                type="deptSearch"
                idKey="makerDeptId"
              />
            </QueryItem>
            <QueryItem label="结算方式">
              <InputBox
                placeholder="请选择结算方式"
                type="select"
                :formData="listQuery"
                idKey="collectPayMethod"
                :options="enumMap['CollectPayMethodSpecialEnum']"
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
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" max-height="600px">
          <el-table-column
            v-for="item in columnList.filter((e) => e.flagShow)"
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
            min-width="140"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button link type="primary" @click="onSee(row)"
                >查看详情
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <SeeDetail
      v-if="dialog['see']"
      :row="dialog.row"
      @close="closeDialog('see')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
