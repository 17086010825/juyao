<!--
 * @Description: 开发票结佣
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-17 08:36:32
-->

<script setup lang="ts">
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import InvoicingDialog from './components/InvoicingDialog.vue'
import CommisionDialog from './components/CommisionDialog.vue'
import { dealNewsInvoicesPage } from '@/api/finance/invoicingCommission'
import useEnum from '@/hook/useEnum'
import { PERM } from '@/directives/permission/Perm'
import { jumpTradeDetail } from '@/utils/trade'
const { openDialog, closeDialog, dialog } = useDialog()

const { initEnum } = useEnum()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'business_code', label: '业务项目单编码' },
]
const dateOptions = [
  { code: 'deal_maker_date', label: '创建日期' },
  { code: 'business_maker_date', label: '业务项目单创建时间' },
]

const listQuery = reactive({
  // code
  deal_code: '',
  business_code: '',
  // date
  deal_maker_date: [],
  business_maker_date: [],
  //
  dateKey: '',
  codeKey: '',
  // 以上数据不需要传给后端 前端用
  searchCode: { searchKey: '', value: '' },
  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  villageName: '',
  configurationName: '',
  guestName: '',
  tungName: '',
  unitName: '',
  houseName: '',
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
} = useList(dealNewsInvoicesPage, listQuery, 'deal_news_invoices')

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
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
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
            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.villageName"
                placeholder="请填写小区名称"
              />
            </QueryItem>
            <QueryItem label="创建人">
              <InputBox
                placeholder="请选择创建人"
                idKey="makerUserId"
                :formData="listQuery"
                type="peopleSearch"
              />
            </QueryItem>
            <QueryItem label="创建部门">
              <InputBox
                idKey="makerDeptId"
                :formData="listQuery"
                type="deptSearch"
                placeholder="请选择创建部门"
              />
            </QueryItem>
            <QueryItem label="平台信息">
              <el-input
                v-model="listQuery.configurationName"
                placeholder="请填写平台信息"
              />
            </QueryItem>
            <QueryItem label="客户姓名">
              <el-input
                v-model="listQuery.guestName"
                placeholder="请填写客户项目"
              />
            </QueryItem>
            <QueryItem label="座栋信息">
              <el-input v-model="listQuery.tungName" placeholder="栋" />
              <el-input v-model="listQuery.unitName" placeholder="单元" />
              <el-input v-model="listQuery.houseName" placeholder="房号" />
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
              <el-link
                v-if="true"
                type="primary"
                @click="jumpTradeDetail({ ...row, dealType: 1 })"
              >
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
                v-auth="[row.butPcPerm, PERM.kaifapiao]"
                @click="openDialog('InvoicingDialog', row)"
                >开发票</el-button
              >
              <el-button
                link
                type="primary"
                @click="openDialog('CommisionDialog', row)"
                v-auth="[row.butPcPerm, PERM.jieyong]"
                >结佣</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <InvoicingDialog
      v-if="dialog['InvoicingDialog']"
      :row="dialog.row"
      @close="closeDialog('InvoicingDialog')"
    />
    <CommisionDialog
      v-if="dialog['CommisionDialog']"
      :row="dialog.row"
      @close="closeDialog('CommisionDialog')"
    />
  </div>
</template>
