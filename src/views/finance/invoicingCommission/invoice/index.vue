<!--
 * @Description: 发票
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-17 08:27:07
-->

<script setup lang="ts">
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import {
  dealNewsInvoiceDiscard,
  dealNewsInvoicePage,
} from '@/api/finance/invoicingCommission'
import { successMessage } from '@/utils/message'
import InvoicingDialog from '../invoicing/components/InvoicingDialog.vue'
import { ElMessageBox } from 'element-plus'
import { jumpTradeDetail } from '@/utils/trade'
const { openDialog, closeDialog, dialog } = useDialog()
const dateOptions = [
  { code: 'sending_time', label: '寄件日期' },
  { code: 'invoice_time', label: '开票日期' },
]
const listQuery = reactive({
  // date
  sending_time: [],
  invoice_time: [],
  dateKey: '',

  searchDate: { searchKey: '', queryDate: [], min: '', max: '' },
  invoiceCode: '',
  configurationName: '',
  guestName: '',
  invoiceStatus: '',
  tungName: '',
  unitName: '',
  houseName: '',
  villageName: '',
})
watchEffect(() => {
  listQuery.searchDate.searchKey = listQuery.dateKey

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
} = useList(dealNewsInvoicePage, listQuery, 'deal_news_invoice')

function destroy(row) {
  ElMessageBox.confirm('确定作废？', {
    type: 'error',
  }).then(() => {
    dealNewsInvoiceDiscard(row).then(() => {
      successMessage('作废成功')
      onSearch()
    })
  })
}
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
            <QueryItem label="发票编号">
              <el-input
                v-model="listQuery.invoiceCode"
                class="w-0 flex-grow"
                placeholder="请填写发票编号"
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

            <QueryItem label="状态">
              <el-select
                class="w-full"
                v-model="listQuery.invoiceStatus"
                placeholder="请选择状态"
              >
                <el-option :value="1" label="正常" />
                <el-option :value="0" label="已作废" />
              </el-select>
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
                @click="openDialog('InvoicingDialog', row)"
                v-auth="[row.butPcPerm, PERM.edit]"
                >修改</el-button
              >
              <el-button
                link
                type="danger"
                @click="destroy(row)"
                v-auth="[row.butPcPerm, PERM.destroy]"
                >作废</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <InvoicingDialog
      type="edit"
      v-if="dialog['InvoicingDialog']"
      :row="dialog.row"
      @close="closeDialog('InvoicingDialog')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
