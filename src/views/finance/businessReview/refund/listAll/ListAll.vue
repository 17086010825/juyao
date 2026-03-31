<!--
 * @Description: 退款单审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 16:24:14
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import CheckDialog from '../components/checkDialog/CheckDialog.vue'
import useEnum from '@/hook/useEnum'
import { PERM } from '@/directives/permission/Perm'
import { vouchersCheckRefundsPage } from '@/api/finance/businessCheck'
import { jumpTradeDetail } from '@/utils/trade'

const { openDialog, closeDialog, dialog } = useDialog()

const { enumMap, initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'voucher_code', label: '单据编码' },
  { code: 'business_voucher_code', label: '业务项目单编码' },
]
const dateOptions = [
  { code: 'deal_maker_date', label: '创建日期' },
  { code: 'maker_date', label: '制单日期' },
  { code: 'check_date', label: '审核日期' },
  { code: 'business_maker_date', label: '业务项目单审核日期' },
]
const peopleOptions = [
  { code: 'maker_user', label: '制单人' },
  { code: 'check_user', label: '审核人' },
  { code: 'deal_maker_user', label: '创建人' },
]
const deptOptions = [
  { code: 'maker_dept', label: '制单部门' },
  { code: 'check_dept', label: '审核人部门' },
  { code: 'deal_maker_dept', label: '交易创建部门 ' },
]
const nameOptions = [
  { code: 'owner_name', label: '业主' },
  { code: 'guest_name', label: '客户' },
  { code: 'owner_agent_name', label: '业主代理人' },
]
const listQuery = reactive({
  checkStatus: '',
  // code
  deal_code: '',
  voucher_code: '',
  business_voucher_code: '',
  // date
  deal_maker_date: [],
  maker_date: [],
  check_date: [],
  business_maker_date: [],
  // user
  maker_user: '',
  maker_userList: [],
  pay_user: '',
  pay_userList: [],
  deal_maker_user: '',
  deal_maker_userList: [],
  // dept
  maker_dept: '',
  maker_deptList: [],
  deal_maker_dept: '',
  deal_maker_deptList: [],
  check_dept: '',
  check_deptList: [],
  // name
  owner_name: '',
  guest_name: '',
  owner_agent_name: '',
  //
  dateKey: '',
  peopleKey: '',
  deptKey: '',
  codeKey: '',
  nameKey: '',
  // 以上数据不需要传给后端 前端用
  dealType: '',
  villageName: '',
  searchCode: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  searchUser: { searchKey: '', value: '' },
  searchDept: { searchKey: '', value: '' },
  searchName: { searchKey: '', value: '' },
})

watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchDate.searchKey = listQuery.dateKey
  listQuery.searchUser.searchKey = listQuery.peopleKey
  listQuery.searchDept.searchKey = listQuery.deptKey
  listQuery.searchName.searchKey = listQuery.nameKey

  listQuery.searchCode.value = listQuery[listQuery.codeKey]
  listQuery.searchName.value = listQuery[listQuery.nameKey]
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
} = useList(vouchersCheckRefundsPage, listQuery, 'refund_check')
function onSee(row) {
  openDialog('see', row)
  console.log(row)
}
function onCheck(row) {
  openDialog('check', row)
}
onSearch()
initEnum()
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
        <QueryBox @reset="onReset" @search="onSearch">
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
          </template>
          <template #hide>
            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.villageName"
                placeholder="请填写小区名称"
              />
            </QueryItem>
            <QueryItem label="姓名">
              <InputBox
                placeholder="请填写姓名"
                :isCompose="true"
                :formData="listQuery"
                chooseKey="nameKey"
                :keyOptions="nameOptions"
              />
            </QueryItem>
            <QueryItem label="图片">
              <InputBox
                placeholder="请选择图片"
                :formData="listQuery"
                chooseKey="nameKey"
                :keyOptions="nameOptions"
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
            min-width="120"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="onSee(row)"
                v-auth="[row.butPcPerm, PERM.list_detail]"
                >查看</el-button
              >
              <el-button
                link
                type="primary"
                @click="onCheck(row)"
                v-auth="[row.butPcPerm, PERM.flow_adopt]"
                >审核</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <CheckDialog
      v-if="dialog['check']"
      :row="dialog['row']"
      type="check"
      @close="closeDialog('check')"
    />
    <CheckDialog
      v-if="dialog['see']"
      type="see"
      :row="dialog['row']"
      @close="closeDialog('see')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
