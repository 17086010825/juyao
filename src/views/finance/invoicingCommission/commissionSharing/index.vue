<!--
 * @Description: 分佣
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-17 08:32:37
-->

<script setup lang="ts">
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import useDialog from '@/hook/useDialog'
import CommissionSharingDialog from './components/CommissionSharingDialog.vue'
import { dealNewsCommissionsPage } from '@/api/finance/invoicingCommission'
import { jumpTradeDetail } from '@/utils/trade'
import { PERM } from '@/directives/permission/Perm'
const { openDialog, closeDialog, dialog } = useDialog()
const codeOptions = [
  { code: 'deal_code', label: '交易编码' },
  { code: 'business_code', label: '业务项目单编码' },
]
const listQuery = reactive({
  villageName: '',
  deal_code: '',
  business_code: '',
  configurationName: '',
  guestName: '',
  tungName: '',
  unitName: '',
  houseName: '',
  codeKey: '',
  searchCode: {
    searchKey: '',
    value: '',
  },
})

watchEffect(() => {
  listQuery.searchCode.searchKey = listQuery.codeKey
  listQuery.searchCode.value = listQuery[listQuery.codeKey]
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
} = useList(dealNewsCommissionsPage, listQuery, 'deal_news_commission')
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
                @click="openDialog('CommissionSharingDialog', row)"
                v-auth="[row.butPcPerm, PERM.see_info]"
                >分佣</el-button
              >
              <el-button
                link
                type="primary"
                @click="openDialog('CommissionSharingDialogSee', row)"
                v-auth="[row.butPcPerm, PERM.list_detail]"
                >查看</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <CommissionSharingDialog
      v-if="dialog['CommissionSharingDialog']"
      :row="dialog.row"
      @close="closeDialog('CommissionSharingDialog')"
    />
    <CommissionSharingDialog
      type="see"
      v-if="dialog['CommissionSharingDialogSee']"
      :row="dialog.row"
      @close="closeDialog('CommissionSharingDialogSee')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
