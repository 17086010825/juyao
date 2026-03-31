<!--
 * @Description: 业务收款单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import useEnum from '@/hook/useEnum'
import SeeDetail from '@/views/finance/list/businessReceipt/components/seeDetail/SeeDetail.vue'
import {
  dealConfigProjectsList,
  vouchersBooksCollectionPageData,
} from '@/api/finance/list'
import { jumpTradeDetail } from '@/utils/trade'
const { openDialog, closeDialog, dialog } = useDialog()

const { enumMap, initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'voucher_code', label: '单据编码' },
  { code: 'business_voucher_code', label: '业务项目单编号' },
]
const dateOptions = [
  { code: 'maker_date', label: '制单日期' },
  { code: 'business_maker_date', label: '业务项目单制单日期' },
  { code: 'account_date', label: '对账日期' },
]
const peopleOptions = [
  { code: 'maker_user', label: '制单人' },
  { code: 'business_maker_user', label: '业务项目单制单人' },
  { code: 'account_user', label: '对账操作人' },
]
const noOptions = [
  { code: 'voucher_water', label: '流水号' },
  { code: 'deposit_no', label: '定金保管单编号' },
]
const listQuery = reactive({
  // code
  deal_code: '',
  voucher_code: '',
  business_voucher_code: '',
  // date
  maker_date: [],
  business_maker_date: [],
  account_date: [],
  // user
  maker_user: '',
  maker_userList: [],
  business_maker_user: '',
  business_maker_userList: [],
  account_user: '',
  account_userList: [],
  // no
  voucher_water: '',
  deposit_no: '',
  //
  dateKey: '',
  peopleKey: '',
  noKey: '',
  codeKey: '',
  // 以上数据不需要传给后端 前端用
  dealType: '',
  villageName: '',
  searchCode: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  searchUser: { searchKey: '', value: '' },
  searcNo: { searchKey: '', value: '' },
  projectType: '',
  voucherStatus: '',
  projectDetailId: '',
  collectPayMethod: '',
  makerDeptId: '',
  makerDeptIdList: [],
})
const projectDetailList = ref([])
watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchDate.searchKey = listQuery.dateKey
  listQuery.searchUser.searchKey = listQuery.peopleKey
  listQuery.searcNo.searchKey = listQuery.noKey

  listQuery.searchCode.value = listQuery[listQuery.codeKey]
  listQuery.searchDate.queryDate = listQuery[listQuery.dateKey] || []
  listQuery.searchUser.value = listQuery[listQuery.peopleKey]
  listQuery.searcNo.value = listQuery[listQuery.noKey]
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
} = useList(vouchersBooksCollectionPageData, listQuery, 'collection_voucher')
function onSee(row) {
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
        <QueryBox @reset="onReset" @search="onSearch">
          <template #show>
            <QueryItem label="项目类型">
              <InputBox
                type="select"
                :formData="listQuery"
                idKey="projectType"
                :options="enumMap['ProjectTypeEnum']"
              />
            </QueryItem>
            <QueryItem label="项目明细">
              <InputBox
                type="select"
                :isCompose="true"
                :formData="listQuery"
                idKey="projectDetailId"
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
            <QueryItem label="收款流水">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                chooseKey="noKey"
                :keyOptions="noOptions"
              />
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
            <QueryItem label="日期类型">
              <InputBox
                :isCompose="true"
                :formData="listQuery"
                type="daterange"
                chooseKey="dateKey"
                :keyOptions="dateOptions"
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
