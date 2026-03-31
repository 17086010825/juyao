<!--
 * @Description: 业务项目单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 11:25:54
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import SeeDetail from '@/views/finance/list/businessItem/components/seeDetail/index.vue'
import useEnum from '@/hook/useEnum'
import { vouchersBooksBusinessPageData } from '@/api/finance/list'
import { jumpTradeDetail } from '@/utils/trade'

const { openDialog, closeDialog, dialog } = useDialog()

const { enumMap, initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'voucher_code', label: '单据编码' },
]
const dateOptions = [
  { code: 'deal_maker_date', label: '创建日期' },
  { code: 'maker_date', label: '制单日期' },
  { code: 'check_date', label: '审核日期' },
  { code: 'business_maker_date', label: '业务项目单创建日期' },
  { code: 'intermediary_share_date', label: '中介分成日期' },
  { code: 'finance_share_date', label: '金融分成日期' },
]
const listQuery = reactive({
  // code
  deal_code: '',
  voucher_code: '',
  deal_maker_date: [],
  // date
  maker_date: [],
  check_date: [],
  business_maker_date: [],
  intermediary_share_date: [],
  finance_share_date: [],

  dateKey: '',
  codeKey: '',
  // 以上数据不需要传给后端 前端用
  dealType: '',
  villageName: '',
  searchCode: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  makerUserId: '',
  makerUserIdList: [],
  makerDeptId: '',
  makerDeptIdList: [],
})

watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchDate.searchKey = listQuery.dateKey

  listQuery.searchCode.value = listQuery[listQuery.codeKey]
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
} = useList(vouchersBooksBusinessPageData, listQuery, 'business_voucher')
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
            <QueryItem label="制单人">
              <InputBox
                placeholder="请选择制单人"
                :formData="listQuery"
                type="peopleSearch"
                idKey="makerUserId"
              />
            </QueryItem>

            <QueryItem label="制单部门">
              <InputBox
                placeholder="请选择制单人部门"
                :formData="listQuery"
                type="deptSearch"
                idKey="makerDeptId"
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
      v-if="dialog['see']"
      :row="dialog.row"
      @close="closeDialog('see')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
