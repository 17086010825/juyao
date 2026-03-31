<!--
 * @Description: 对账及付款-付款
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 18:49:20
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import Payment from '@/views/finance/reconciliationAndPayment/payment/components/payment/Payment.vue'
import Refund from '@/views/finance/reconciliationAndPayment/payment/components/payment/Refund.vue'
import DepositRefund from '@/views/finance/reconciliationAndPayment/payment/components/payment/DepositRefund.vue'
import * as XLSX from 'xlsx'
import {
  vouchersPaysPage,
  vouchersPaysTemplate,
} from '@/api/finance/reconciliationAndPayment'
import { jumpTradeDetail } from '@/utils/trade'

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
  voucherPayStatus: '',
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
provide('enumMap', enumMap)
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
} = useList(vouchersPaysPage, listQuery, 'voucher_pay')
const formData = reactive({
  fileList: [],
})
function successHandle(res: any) {
  console.log(res)
  exportExcel(res.data.records, '聚垚系统付款列表', 'data')
}
/*
    * @description:
    * @param {Object} json 服务端发过来的数据
    * @param {String} name 导出Excel文件名字

    * @param {String} titleArr 导出Excel表头

    * @param {String} sheetName 导出sheetName名字
    * @return:
    */
function exportExcel(json, name, sheetName) {
  /* convert state to workbook */
  const data = []
  const keyArray = []
  const getLength = function (obj: any) {
    let count = 0
    for (const i in obj) {
      if (obj.hasOwnProperty(i)) {
        count++
      }
    }
    return count
  }
  for (const key1 in json) {
    if (Object.prototype.hasOwnProperty.call(json, key1)) {
      const element = json[key1]
      const rowDataArray = []
      for (const key2 in element) {
        if (element.hasOwnProperty(key2)) {
          const element2 = element[key2]
          rowDataArray.push(element2)
          if (keyArray.length < getLength(element)) {
            keyArray.push(key2)
          }
        }
      }
      data.push(rowDataArray)
    }
  }
  // keyArray为英文字段表头
  const titleArr = keyArray.map((e) => {
    if (e === 'voucherStatusName') {
      return '付款状态'
    } else if (e === 'failReason') {
      return '失败原因'
    } else if (e === 'voucherWater') {
      return '流水号'
    } else if (e === 'bankInfo') {
      return '银行'
    } else if (e === 'payLicenseName') {
      return '执照全称'
    } else if (e === 'amount') {
      return '金额'
    } else if (e === 'remark') {
      return '备注'
    } else if (e === 'voucherCode') {
      return '单据编号'
    } else if (e === 'name') {
      return '名称'
    } else if (e === 'bankCardNum') {
      return '银行卡号'
    } else if (e === 'payBankInfo') {
      return '付款银行信息'
    }
    return e
  })
  data.splice(0, 0, keyArray, titleArr)
  console.log('data', data)
  const ws = XLSX.utils.aoa_to_sheet(data)
  const wb = XLSX.utils.book_new()
  // 此处隐藏英文字段表头
  const wsrows = [{ hidden: true }]
  ws['!rows'] = wsrows // ws - worksheet
  XLSX.utils.book_append_sheet(wb, ws, sheetName)
  /* generate file and send to client */
  XLSX.writeFile(wb, name + '.xlsx')
}
function onSee(row) {
  console.log(row)
}
function payClick(row: any) {
  if (row.voucherType === 2) {
    openDialog('DepositRefund', row)
  } else if (row.voucherType === 4) {
    openDialog('Refund', row)
  } else if (row.voucherType === 6) {
    openDialog('Payment', row)
  }
}
async function batchPayment() {
  await vouchersPaysTemplate().then(function (response: any) {
    const url = window.URL.createObjectURL(new Blob([response]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', '聚垚系统待付款列表.xlsx')
    document.body.appendChild(link)
    link.click()
    setTimeout(() => {
      window.URL.revokeObjectURL(url)
      document.body.removeChild(link)
    }, 0)
  })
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
      :showToolbar="true"
    >
      <template #toolbarLeft>
        <FileUpload
          title="上传回执"
          uploadName="file"
          file-type=""
          diySrc="vouchers/pays/batchPay"
          :fileList="formData.fileList"
          accept="application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel.sheet.macroEnabled.12"
          :multiple="false"
          :limit="1"
          tip=""
          class="h-32px"
          @success="successHandle"
        />
      </template>
      <template #header>
        <QueryBox
          :has-more="true"
          :has-add="true"
          :addPermName="'unlimited'"
          add-name="批量付款"
          @add="batchPayment"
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
          </template>
          <template #hide>
            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.villageName"
                placeholder="请填写小区名称"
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
          <el-table-column fixed="right" min-width="100" label="操作">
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
                @click="payClick(row)"
                v-auth="[row.butPcPerm, PERM.pay]"
                >付款</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <Refund
      v-if="dialog['Refund']"
      :row="dialog['row']"
      @close="closeDialog('Refund')"
      @complete="onSearch"
    />
    <Payment
      v-if="dialog['Payment']"
      :row="dialog['row']"
      @close="closeDialog('Payment')"
      @complete="onSearch"
    />
    <DepositRefund
      v-if="dialog['DepositRefund']"
      :row="dialog['row']"
      @close="closeDialog('DepositRefund')"
      @complete="onSearch"
    />
  </div>
</template>

<style lang="scss" scoped></style>
