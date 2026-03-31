<!--
 * @Description: 成本付款单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 13:16:06
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { jumpTradeDetail } from '@/utils/trade'
import SeeDetail from '@/views/finance/businessReview/costPayment/components/checkDialog/CheckDialog.vue'
import {
  dealConfigProjectsList,
  vouchersBooksCostPayPageData,
} from '@/api/finance/list'
import useEnum from '@/hook/useEnum'
const { openDialog, closeDialog, dialog } = useDialog()

const { enumMap, initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'voucher_code', label: '单据编码' },
  { code: 'business_voucher_code', label: '业务项目单编号' },
]
const nameOptions = [
  { code: 'owner_name', label: '业主' },
  { code: 'owner_agent_name', label: '业主代理人' },
  { code: 'guest_name', label: '客户姓名' },
]
const dateOptions = [
  { code: 'maker_date', label: '制单日期' },
  { code: 'business_maker_date', label: '业务项目单创建日期' },
  { code: 'check_date', label: '审核日期' },
  { code: 'pay_user', label: '付款日期' },
]
const peopleOptions = [
  { code: 'maker_user', label: '制单人' },
  { code: 'business_maker_user', label: '业务项目单制单人' },
  { code: 'check_user', label: '审核人' },
]
const projectDetailList = ref([])

const listQuery = reactive({
  // code
  deal_code: '',
  voucher_code: '',
  business_voucher_code: '',
  // date
  maker_date: [],
  check_date: [],
  business_maker_date: [],
  pay_user: [],

  //user
  maker_user: '',
  maker_userList: [],
  business_maker_user: '',
  business_maker_userList: [],
  check_user: '',
  check_userList: [],
  //name
  owner_name: '',
  owner_agent_name: '',
  guest_name: '',

  //
  peopleKey: '',
  dateKey: '',
  codeKey: '',
  nameKey: '',
  // 以上数据不需要传给后端 前端用
  dealType: '',
  villageName: '',
  searchCode: { searchKey: '', value: '' },
  searchName: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  searchUser: { searchKey: '', value: [] },
  makerUserId: '',
  makerUserIdList: [],
  makerDeptId: '',
  makerDeptIdList: [],
  projectType: '',
  voucherWater: '',
  voucherStatus: '',
  projectDetailId: '',
})

watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchDate.searchKey = listQuery.dateKey
  listQuery.searchUser.searchKey = listQuery.peopleKey
  listQuery.searchName.searchKey = listQuery.nameKey

  listQuery.searchCode.value = listQuery[listQuery.codeKey]
  listQuery.searchName.value = listQuery[listQuery.nameKey]
  listQuery.searchUser.value = listQuery[listQuery.peopleKey]
  listQuery.searchDate.queryDate = listQuery[listQuery.dateKey] || []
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
} = useList(vouchersBooksCostPayPageData, listQuery, 'voucher_cost_pay')
function onSee(row) {
  console.log(row)
  openDialog('see', row)
}
~(async () => {
  onSearch()
  initEnum()
  const res: any = await dealConfigProjectsList()
  projectDetailList.value = res.data ?? []
})()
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
        <QueryBox :has-more="false" @reset="onReset" @search="onSearch">
          <template #show>
            <QueryItem label="项目类型">
              <InputBox
                idKey="projectType"
                :formData="listQuery"
                type="select"
                :options="enumMap['ProjectTypeEnum']"
              />
            </QueryItem>
            <QueryItem label="项目明细">
              <InputBox
                idKey="projectDetailId"
                :formData="listQuery"
                type="select"
                :options="
                  projectDetailList.map((e) => ({
                    code: e.id,
                    label: e.projectDetailName,
                  }))
                "
              />
            </QueryItem>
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
              <InputBox
                placeholder="请输入流水号"
                :formData="listQuery"
                idKey="voucherWater"
              />
            </QueryItem>
            <QueryItem label="状态">
              <InputBox
                type="select"
                :formData="listQuery"
                idKey="voucherStatus"
                :options="enumMap['VoucherCheckStatusEnum']"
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
            <QueryItem label="日期类型">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="daterange"
                chooseKey="dateKey"
                :keyOptions="dateOptions"
              />
            </QueryItem>
            <QueryItem label="小区名称">
              <InputBox
                idKey="villageName"
                :formData="listQuery"
                placeholder="请填写小区名称"
              />
            </QueryItem>
            <QueryItem label="姓名">
              <InputBox
                :isCompose="true"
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
            min-width="100"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button link type="primary" @click="onSee(row)"
                >查看详情</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <SeeDetail
      type="see"
      :showDetail="false"
      v-if="dialog['see']"
      :row="dialog.row"
      @close="closeDialog('see')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
